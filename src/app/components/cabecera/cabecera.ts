import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/**
 * Barra de navegación de la aplicación.
 * De momento muestra todas las opciones; en la semana del login cada opción
 * se mostrará solo al rol que pueda usarla (con @if y AuthService).
 */
@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-cabecera',
  styleUrl: './cabecera.scss',
  templateUrl: './cabecera.html',
})
export class Cabecera {}
