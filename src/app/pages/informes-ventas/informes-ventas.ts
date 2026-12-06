import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AvisoError } from '../../components/aviso-error/aviso-error';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Cargando } from '../../components/cargando/cargando';
import { EstadoVacio } from '../../components/estado-vacio/estado-vacio';
import { ProductoTop } from '../../models/producto-top';
import { VentasDia } from '../../models/ventas-dia';
import { InformeService } from '../../services/informe-service';
import { mensajeDeError } from '../../utils/errores';
import { fechaIso, primerDiaDelMes } from '../../utils/fechas';
import { formatearPrecio } from '../../utils/precios';
import { FOTOS } from '../../utils/fotos';

/** Informes de ventas: ventas del día (endpoint 15) y ranking de productos (endpoint 16). */
@Component({
  imports: [FormsModule, AvisoError, CabeceraPagina, Cargando, EstadoVacio],
  selector: 'app-informes-ventas',
  styleUrl: './informes-ventas.scss',
  templateUrl: './informes-ventas.html',
})
export class InformesVentas implements OnInit {
  private readonly informeService = inject(InformeService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  // cada bloque carga por su cuenta: si falla uno, el otro se sigue viendo
  readonly ventas = signal<VentasDia | null>(null);
  readonly cargandoVentas = signal(false);
  readonly errorVentas = signal<string | null>(null);

  readonly ranking = signal<ProductoTop[] | null>(null);
  readonly cargandoRanking = signal(false);
  readonly errorRanking = signal<string | null>(null);

  // filtros (por defecto: hoy y el mes en curso)
  protected fecha = fechaIso();
  protected desde = fechaIso(primerDiaDelMes());
  protected hasta = fechaIso();
  protected limite = 5;

  protected readonly formatearPrecio = formatearPrecio;

  ngOnInit(): void {
    this.consultarVentas();
    this.consultarRanking();
  }

  /** Ventas del día elegido. */
  consultarVentas(): void {
    this.cargandoVentas.set(true);
    this.errorVentas.set(null);
    this.informeService.ventasDia(this.fecha).subscribe({
      next: (ventas) => {
        this.ventas.set(ventas);
        this.cargandoVentas.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.ventas.set(null);
        this.errorVentas.set(mensajeDeError(err));
        this.cargandoVentas.set(false);
      },
    });
  }

  /** Ranking de los más vendidos en el periodo elegido. */
  consultarRanking(): void {
    this.cargandoRanking.set(true);
    this.errorRanking.set(null);
    this.informeService.productosTop(this.desde, this.hasta, this.limite).subscribe({
      next: (ranking) => {
        this.ranking.set(ranking);
        this.cargandoRanking.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.ranking.set(null);
        this.errorRanking.set(mensajeDeError(err));
        this.cargandoRanking.set(false);
      },
    });
  }
}
