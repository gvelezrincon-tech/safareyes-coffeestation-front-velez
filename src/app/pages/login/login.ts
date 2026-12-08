import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Logo } from '../../components/logo/logo';
import { LoginRequest } from '../../models/dto/auth-dto';
import { AuthService } from '../../services/auth-service';
import { mensajeDeError } from '../../utils/errores';
import { FOTOS, urlFoto } from '../../utils/fotos';

/** Inicio de sesión (POST /auth/login). */
@Component({
  imports: [FormsModule, RouterLink, Logo],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly ruta = inject(ActivatedRoute);

  /** Foto del lateral (Unsplash). */
  protected readonly fondo = `url(${urlFoto(FOTOS.vertido, 900)})`;

  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);

  protected datos: LoginRequest = { usuario: '', password: '' };

  entrar(): void {
    this.enviando.set(true);
    this.error.set(null);
    this.auth.login({ ...this.datos, usuario: this.datos.usuario.trim() }).subscribe({
      next: () => {
        // vuelve a la página que se intentaba abrir, o a la de inicio de su rol
        const volverA = this.ruta.snapshot.queryParamMap.get('returnUrl');
        this.router.navigateByUrl(volverA ?? this.auth.inicio());
      },
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.error.set(
          err.status === 401 ? 'Usuario o contraseña incorrectos' : mensajeDeError(err),
        );
      },
    });
  }
}
