import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Logo } from '../../components/logo/logo';
import { LoginRequest } from '../../models/dto/auth-dto';
import { FOTOS, urlFoto } from '../../utils/fotos';

/** Inicio de sesión (POST /auth/login). Se conecta con AuthService en la semana del login. */
@Component({
  imports: [FormsModule, RouterLink, Logo],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  /** Foto del lateral (Unsplash). */
  protected readonly fondo = `url(${urlFoto(FOTOS.vertido, 900)})`;

  readonly enviando = signal(false);
  readonly error = signal<string | null>(null);

  protected datos: LoginRequest = { email: '', password: '' };

  entrar(): void {
    // semana del login: AuthService.login(datos) y volver a la página que se intentaba abrir (returnUrl)
  }
}
