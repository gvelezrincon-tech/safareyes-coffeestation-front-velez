import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AuthResponse,
  LoginRequest,
  RegistroRequest,
  Rol,
  UsuarioSesion,
} from '../models/dto/auth-dto';

/** Lo que se guarda de la sesión: el token, el usuario y cuándo caduca (milisegundos). */
interface Sesion {
  token: string;
  usuario: UsuarioSesion;
  caduca: number;
}

const CLAVE = 'coffeestation.sesion';

/**
 * Sesión del usuario (endpoints de /auth).
 * Se guarda en sessionStorage: al cerrar la pestaña hay que volver a entrar.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly url = `${environment.apiUrl}/auth`;

  private readonly sesion = signal<Sesion | null>(this.leer());
  private temporizador?: ReturnType<typeof setTimeout>;

  readonly usuario = computed(() => this.sesion()?.usuario ?? null);
  readonly estaAutenticado = computed(() => this.sesion() !== null);
  readonly rol = computed<Rol | null>(() => this.usuario()?.rol ?? null);

  constructor() {
    this.programarCaducidad();
  }

  /** El token para la cabecera Authorization, o null si no hay sesión. */
  token(): string | null {
    return this.sesion()?.token ?? null;
  }

  /** true si el usuario tiene alguno de los roles indicados. */
  tieneRol(...roles: Rol[]): boolean {
    const rol = this.rol();
    return rol !== null && roles.includes(rol);
  }

  login(datos: LoginRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.url}/login`, datos)
      .pipe(tap((res) => this.guardar(res)));
  }

  registrar(datos: RegistroRequest): Observable<AuthResponse> {
    return this.http
      .post<AuthResponse>(`${this.url}/registro`, datos)
      .pipe(tap((res) => this.guardar(res)));
  }

  /** Cierra la sesión. Con volverA se manda al login recordando a dónde quería ir. */
  logout(volverA?: string): void {
    clearTimeout(this.temporizador);
    sessionStorage.removeItem(CLAVE);
    this.sesion.set(null);
    this.router.navigate(['/login'], volverA ? { queryParams: { returnUrl: volverA } } : {});
  }

  /** Página de inicio de cada rol, a donde se va después de entrar. */
  inicio(): string {
    switch (this.rol()) {
      case 'ADMIN':
        return '/admin';
      case 'BARISTA':
        return '/barra';
      default:
        return '/carta';
    }
  }

  private guardar(res: AuthResponse): void {
    const sesion: Sesion = {
      token: res.token,
      usuario: res.usuario,
      caduca: Date.now() + res.expiraEn * 1000,
    };
    sessionStorage.setItem(CLAVE, JSON.stringify(sesion));
    this.sesion.set(sesion);
    this.programarCaducidad();
  }

  /** Lee la sesión guardada; si ya ha caducado o está corrupta, no hay sesión. */
  private leer(): Sesion | null {
    try {
      const guardada = sessionStorage.getItem(CLAVE);
      const sesion = guardada ? (JSON.parse(guardada) as Sesion) : null;
      if (sesion && sesion.caduca > Date.now()) {
        return sesion;
      }
    } catch {
      // si no se puede leer, se empieza sin sesión
    }
    sessionStorage.removeItem(CLAVE);
    return null;
  }

  /** Cuando caduca el token se cierra la sesión sola, sin esperar a un 401. */
  private programarCaducidad(): void {
    clearTimeout(this.temporizador);
    const sesion = this.sesion();
    if (sesion) {
      const quedan = sesion.caduca - Date.now();
      this.temporizador = setTimeout(() => this.logout(this.router.url), Math.max(quedan, 0));
    }
  }
}
