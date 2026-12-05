import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { FOTOS, urlFoto } from '../../utils/fotos';

/** Opción del panel de administración. */
interface OpcionPanel {
  titulo: string;
  descripcion: string;
  icono: string;
  /** Color de acento de la tarjeta (de la paleta de la web). */
  color: string;
  /** Foto de Unsplash de la tarjeta (ver FOTOS). */
  foto: string;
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
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;
  protected readonly urlFoto = urlFoto;

  readonly opciones: OpcionPanel[] = [
    {
      titulo: 'Gestión de la carta',
      descripcion: 'Alta, edición y baja de productos.',
      icono: 'book',
      color: '#e0901f',
      foto: FOTOS.leche,
      ruta: '/admin/productos',
    },
    {
      titulo: 'Cupones',
      descripcion: 'Crear cupones y comprobar códigos.',
      icono: 'ticket-perforated',
      color: '#1f8f96',
      foto: FOTOS.taza,
      ruta: '/admin/cupones',
    },
    {
      titulo: 'Informes de ventas',
      descripcion: 'Ventas del día y productos más vendidos.',
      icono: 'graph-up',
      color: '#2f9e55',
      foto: FOTOS.granos,
      ruta: '/admin/informes',
    },
    {
      titulo: 'Tablero de barra',
      descripcion: 'Pedidos en curso por estado.',
      icono: 'kanban',
      color: '#a07c34',
      foto: FOTOS.barra,
      ruta: '/barra',
    },
  ];
}
