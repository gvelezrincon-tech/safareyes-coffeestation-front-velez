import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { CabeceraPagina } from '../../components/cabecera-pagina/cabecera-pagina';
import { Cupon } from '../../models/cupon';
import { CuponRequest, ValidarCuponResponse } from '../../models/dto/cupon-dto';
import { CuponService } from '../../services/cupon-service';
import { erroresDeCampos, mensajeDeError } from '../../utils/errores';
import { FOTOS } from '../../utils/fotos';
import { formatearPrecio } from '../../utils/precios';
import { normalizarCodigoCupon, validarCodigoCupon } from '../../utils/validaciones';

/**
 * Cupones: formulario de alta (endpoint 13) y comprobador de códigos (endpoint 14).
 * La API no tiene un listado de cupones, así que solo se muestran los creados en esta sesión.
 */
@Component({
  imports: [FormsModule, CabeceraPagina],
  selector: 'app-gestion-cupones',
  styleUrl: './gestion-cupones.scss',
  templateUrl: './gestion-cupones.html',
})
export class GestionCupones {
  private readonly cuponService = inject(CuponService);

  /** Fotos de Unsplash para la portada. */
  protected readonly fotos = FOTOS;

  readonly creados = signal<Cupon[]>([]);
  readonly guardando = signal(false);
  readonly error = signal<string | null>(null);
  readonly erroresCampos = signal<Record<string, string>>({});
  /** Cupón que se acaba de crear (para el mensaje de éxito). */
  readonly creado = signal<Cupon | null>(null);

  // comprobador de códigos
  readonly resultado = signal<ValidarCuponResponse | null>(null);
  readonly comprobando = signal(false);
  readonly errorComprobar = signal<string | null>(null);

  /** Datos del formulario de alta, con la misma forma que CuponRequest. */
  protected datos: CuponRequest = GestionCupones.vacio();

  protected codigoPrueba = '';
  protected subtotalPrueba = 5;

  protected readonly formatearPrecio = formatearPrecio;

  /** Datos de un cupón nuevo: 10 % durante un mes desde hoy y 100 usos. */
  private static vacio(): CuponRequest {
    const hoy = new Date();
    const enUnMes = new Date(hoy.getFullYear(), hoy.getMonth() + 1, hoy.getDate());
    return {
      codigo: '',
      tipo: 'PORCENTAJE',
      valor: 10,
      fechaInicio: GestionCupones.paraInput(hoy),
      fechaFin: GestionCupones.paraInput(enUnMes),
      maxUsos: 100,
    };
  }

  /** Fecha en el formato de un input datetime-local: "2026-12-06T00:00". */
  private static paraInput(fecha: Date): string {
    const d = (n: number) => String(n).padStart(2, '0');
    return `${fecha.getFullYear()}-${d(fecha.getMonth() + 1)}-${d(fecha.getDate())}T00:00`;
  }

  /** true si el código tiene el formato que acepta la API (CAFE-10). */
  codigoValido(): boolean {
    return validarCodigoCupon(this.datos.codigo);
  }

  /** true si el valor tiene sentido: mayor que 0 y, si es porcentaje, como mucho 100. */
  valorValido(): boolean {
    const valor = Number(this.datos.valor);
    return valor > 0 && (this.datos.tipo !== 'PORCENTAJE' || valor <= 100);
  }

  /** true si la fecha de fin es posterior a la de inicio. */
  fechasValidas(): boolean {
    return (
      !!this.datos.fechaInicio &&
      !!this.datos.fechaFin &&
      new Date(this.datos.fechaFin) > new Date(this.datos.fechaInicio)
    );
  }

  /** Valida en el cliente y, si todo está bien, da de alta el cupón en la API. */
  crear(formulario: NgForm): void {
    this.creado.set(null);
    if (
      formulario.invalid ||
      !this.codigoValido() ||
      !this.valorValido() ||
      !this.fechasValidas()
    ) {
      formulario.form.markAllAsTouched();
      return;
    }
    // los campos opcionales vacíos no se envían
    const datos: CuponRequest = {
      ...this.datos,
      codigo: normalizarCodigoCupon(this.datos.codigo),
      valor: Number(this.datos.valor),
      maxUsos: Number(this.datos.maxUsos),
      importeMinimo: this.datos.importeMinimo ? Number(this.datos.importeMinimo) : undefined,
      clienteId: this.datos.clienteId ? Number(this.datos.clienteId) : undefined,
    };

    this.guardando.set(true);
    this.error.set(null);
    this.erroresCampos.set({});
    this.cuponService.crear(datos).subscribe({
      next: (cupon) => {
        // el más reciente arriba
        this.creados.update((lista) => [cupon, ...lista]);
        this.creado.set(cupon);
        this.guardando.set(false);
        this.datos = GestionCupones.vacio();
        formulario.resetForm(this.datos);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(mensajeDeError(err));
        this.erroresCampos.set(erroresDeCampos(err));
        this.guardando.set(false);
      },
    });
  }

  /** Pregunta a la API si un código vale para el subtotal indicado. */
  comprobar(): void {
    const codigo = normalizarCodigoCupon(this.codigoPrueba);
    if (!codigo) {
      return;
    }
    this.comprobando.set(true);
    this.resultado.set(null);
    this.errorComprobar.set(null);
    this.cuponService.validar({ codigo, subtotal: Number(this.subtotalPrueba) || 0 }).subscribe({
      next: (resultado) => {
        this.resultado.set(resultado);
        this.comprobando.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errorComprobar.set(mensajeDeError(err));
        this.comprobando.set(false);
      },
    });
  }
}
