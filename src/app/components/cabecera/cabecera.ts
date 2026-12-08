import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth-service';
import { CarritoService } from '../../services/carrito-service';
import { Logo } from '../logo/logo';

/** Enlace del menú. */
interface EnlaceMenu {
  texto: string;
  ruta: string;
}

/**
 * Barra de navegación fija de la aplicación.
 * Cada grupo de opciones solo lo ve el rol que puede usarlo; la carta la ve todo el mundo.
 */
@Component({
  imports: [RouterLink, RouterLinkActive, Logo],
  selector: 'app-cabecera',
  styleUrl: './cabecera.scss',
  templateUrl: './cabecera.html',
})
export class Cabecera {
  /** Para mostrar cuántas unidades hay en el carrito junto al icono. */
  protected readonly carrito = inject(CarritoService);
  protected readonly auth = inject(AuthService);

  readonly cliente: EnlaceMenu[] = [{ texto: 'Mis pedidos', ruta: '/mis-pedidos' }];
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
