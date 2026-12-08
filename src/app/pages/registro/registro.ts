import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Logo } from '../../components/logo/logo';
import { RegistroRequest } from '../../models/dto/auth-dto';
import { AuthService } from '../../services/auth-service';
import { erroresDeCampos, mensajeDeError } from '../../utils/errores';
import { FOTOS, urlFoto } from '../../utils/fotos';
import { normalizarDni, validarDni } from '../../utils/validaciones';

/** Registro de un cliente nuevo (POST /auth/registro). Al terminar ya queda con la sesión iniciada. */
@Component({
  imports: [FormsModule, RouterLink, Logo],
  selector: 'app-registro',
  styleUrl: './registro.scss',
  templateUrl: './registro.html',
})
export class Registro {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Foto del lateral (Unsplash). */
  protected readonly fondo = `url(${urlFoto(FOTOS.jardin, 900)})`;

  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);
  readonly erroresCampos = signal<Record<string, string>>({});

  protected datos: RegistroRequest = { nombre: '', email: '', dni: '', password: '' };
  protected repetirPassword = '';

  /** Solo avisa cuando ya se ha escrito algo en "repite la contraseña". */
  noCoinciden(): boolean {
    return this.repetirPassword !== '' && this.repetirPassword !== this.datos.password;
  }

  dniIncorrecto(): boolean {
    return this.datos.dni.trim() !== '' && !validarDni(this.datos.dni);
  }

  registrarse(): void {
    if (this.noCoinciden() || this.dniIncorrecto()) {
      return;
    }
    this.enviando.set(true);
    this.error.set(null);
    this.erroresCampos.set({});

    const datos: RegistroRequest = {
      nombre: this.datos.nombre.trim(),
      email: this.datos.email.trim().toLowerCase(),
      dni: normalizarDni(this.datos.dni),
      password: this.datos.password,
    };
    this.auth.registrar(datos).subscribe({
      next: () => this.router.navigateByUrl('/carta'),
      error: (err: HttpErrorResponse) => {
        this.enviando.set(false);
        this.erroresCampos.set(erroresDeCampos(err));
        this.error.set(mensajeDeError(err));
      },
    });
  }
}
