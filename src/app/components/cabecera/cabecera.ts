import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Logo } from '../logo/logo';

/** Enlace del menú. */
interface EnlaceMenu {
  texto: string;
  ruta: string;
}

/**
 * Barra de navegación fija de la aplicación.
 * De momento muestra las opciones de todos los roles; en la semana del login cada grupo
 * se mostrará solo al rol que pueda usarlo (con @if y AuthService).
 */
@Component({
  imports: [RouterLink, RouterLinkActive, Logo],
  selector: 'app-cabecera',
  styleUrl: './cabecera.scss',
  templateUrl: './cabecera.html',
})
export class Cabecera {
  readonly cliente: EnlaceMenu[] = [
    { texto: 'Carta', ruta: '/carta' },
    { texto: 'Mis pedidos', ruta: '/mis-pedidos' },
  ];
  readonly personal: EnlaceMenu[] = [
    { texto: 'Tablero', ruta: '/barra' },
    { texto: 'Disponibilidad', ruta: '/barra/disponibilidad' },
  ];
  readonly admin: EnlaceMenu[] = [
    { texto: 'Panel', ruta: '/admin' },
    { texto: 'Productos', ruta: '/admin/productos' },
    { texto: 'Cupones', ruta: '/admin/cupones' },
    { texto: 'Informes', ruta: '/admin/informes' },
  ];
}
