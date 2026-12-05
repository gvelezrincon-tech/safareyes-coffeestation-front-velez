import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Logo } from '../../components/logo/logo';
import { RegistroRequest } from '../../models/dto/auth-dto';
import { FOTOS, urlFoto } from '../../utils/fotos';

/** Registro de un cliente nuevo (POST /auth/registro). Se conecta con AuthService en la semana del login. */
@Component({
  imports: [FormsModule, RouterLink, Logo],
  selector: 'app-registro',
  styleUrl: './registro.scss',
  templateUrl: './registro.html',
})
export class Registro {
  /** Foto del lateral (Unsplash). */
  protected readonly fondo = `url(${urlFoto(FOTOS.jardin, 900)})`;

  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);
  readonly erroresCampos = signal<Record<string, string>>({});

  protected datos: RegistroRequest = { nombre: '', email: '', password: '', dni: '' };
  protected repetirPassword = '';

  registrarse(): void {
    // semana del login: comprobar que las contraseñas coinciden y AuthService.registro(datos)
  }
}
