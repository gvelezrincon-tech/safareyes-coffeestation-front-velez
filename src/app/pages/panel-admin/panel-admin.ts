import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';

/** Opción del panel de administración. */
interface OpcionPanel {
  titulo: string;
  descripcion: string;
  icono: string;
  /** Color de acento de la tarjeta (de la paleta de la web). */
  color: string;
  ruta: string;
}

/** Portada de la zona de administración: accesos a cada gestión. */
@Component({
  imports: [RouterLink, CabeceraPagina],
  selector: 'app-panel-admin',
  styleUrl: './panel-admin.scss',
  templateUrl: './panel-admin.html',
})
export class PanelAdmin {
  readonly opciones: OpcionPanel[] = [
    {
      titulo: 'Gestión de la carta',
      descripcion: 'Alta, edición y baja de productos.',
      icono: 'book',
      color: '#f2a541',
      ruta: '/admin/productos',
    },
    {
      titulo: 'Cupones',
      descripcion: 'Crear cupones y comprobar códigos.',
      icono: 'ticket-perforated',
      color: '#3fc1c9',
      ruta: '/admin/cupones',
    },
    {
      titulo: 'Informes de ventas',
      descripcion: 'Ventas del día y productos más vendidos.',
      icono: 'graph-up',
      color: '#6bd68a',
      ruta: '/admin/informes',
    },
    {
      titulo: 'Tablero de barra',
      descripcion: 'Pedidos en curso por estado.',
      icono: 'kanban',
      color: '#d9b36a',
      ruta: '/barra',
    },
  ];
}
