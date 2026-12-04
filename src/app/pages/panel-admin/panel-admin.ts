import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Opción del panel de administración. */
interface OpcionPanel {
  titulo: string;
  descripcion: string;
  icono: string;
  ruta: string;
}

/** Portada de la zona de administración: accesos a cada gestión. */
@Component({
  imports: [RouterLink],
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
      ruta: '/admin/productos',
    },
    {
      titulo: 'Cupones',
      descripcion: 'Crear cupones y comprobar códigos.',
      icono: 'ticket-perforated',
      ruta: '/admin/cupones',
    },
    {
      titulo: 'Informes de ventas',
      descripcion: 'Ventas del día y productos más vendidos.',
      icono: 'graph-up',
      ruta: '/admin/informes',
    },
    {
      titulo: 'Tablero de barra',
      descripcion: 'Pedidos en curso por estado.',
      icono: 'kanban',
      ruta: '/barra',
    },
  ];
}
