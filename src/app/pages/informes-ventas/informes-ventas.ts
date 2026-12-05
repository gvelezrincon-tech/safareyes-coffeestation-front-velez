import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { ProductoTop } from '../../models/producto-top';
import { VentasDia } from '../../models/ventas-dia';
import { fechaIso, primerDiaDelMes } from '../../utils/fechas';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/** Informes de ventas: ventas del día (endpoint 15) y ranking de productos (endpoint 16). */
@Component({
  imports: [FormsModule, CabeceraPagina, EstadoVacio],
  selector: 'app-informes-ventas',
  styleUrl: './informes-ventas.scss',
  templateUrl: './informes-ventas.html',
})
export class InformesVentas {
  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly ventas = signal<VentasDia | null>(null);
  readonly ranking = signal<ProductoTop[]>([]);
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  // filtros (por defecto: hoy y el mes en curso)
  protected fecha = fechaIso();
  protected desde = fechaIso(primerDiaDelMes());
  protected hasta = fechaIso();
  protected limite = 5;

  protected readonly formatearPrecio = formatearPrecio;

  consultarVentas(): void {
    // siguiente etapa: InformeService.ventasDia(fecha)
  }

  consultarRanking(): void {
    // siguiente etapa: InformeService.productosTop(desde, hasta, limite)
  }
}
