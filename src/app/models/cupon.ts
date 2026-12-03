import { formatearPrecio, redondear } from '../utils/precios';
import { CuponDTO, TipoCupon } from './dto/cupon-dto';

/**
 * Cupón de descuento. Es una clase abstracta: cada tipo de cupón calcula el descuento a su manera
 * (herencia y polimorfismo). Las subclases son CuponPorcentaje y CuponImporteFijo.
 */
export abstract class Cupon {
  constructor(
    readonly id: number,
    readonly codigo: string,
    readonly valor: number,
    readonly fechaInicio: Date,
    readonly fechaFin: Date,
    readonly maxUsos: number,
    readonly importeMinimo: number | null,
    readonly activo: boolean,
    readonly emailCliente: string | null,
  ) {}

  /** Tipo de cupón, tal como lo espera la API. */
  abstract get tipo(): TipoCupon;

  /** Descuento "en bruto" que aplica este tipo de cupón a un subtotal. Lo implementa cada subclase. */
  protected abstract calcular(subtotal: number): number;

  /** Texto para mostrar el cupón al usuario, p. ej. "10 %" o "1,00 €". */
  abstract get descripcion(): string;

  /**
   * Crea el cupón del tipo adecuado a partir de los datos de la API.
   * Devuelve un CuponPorcentaje o un CuponImporteFijo, pero quien lo usa solo ve un Cupon.
   */
  static desdeDto(dto: CuponDTO): Cupon {
    const datos = [
      dto.id,
      dto.codigo,
      dto.valor,
      new Date(dto.fechaInicio),
      new Date(dto.fechaFin),
      dto.maxUsos,
      dto.importeMinimo,
      dto.activo,
      dto.emailCliente,
    ] as const;
    return dto.tipo === 'PORCENTAJE'
      ? new CuponPorcentaje(...datos)
      : new CuponImporteFijo(...datos);
  }

  /** true si el cupón solo lo puede usar un cliente concreto. */
  get personal(): boolean {
    return this.emailCliente !== null;
  }

  /** Comprueba si la fecha indicada está dentro de la vigencia del cupón. */
  estaVigente(fecha: Date = new Date()): boolean {
    return this.activo && fecha >= this.fechaInicio && fecha <= this.fechaFin;
  }

  /** Comprueba si el subtotal llega al importe mínimo del cupón (si lo tiene). */
  cumpleMinimo(subtotal: number): boolean {
    return this.importeMinimo === null || subtotal >= this.importeMinimo;
  }

  /**
   * Descuento final para un subtotal: el que calcula cada tipo de cupón,
   * sin pasar nunca del subtotal (el total no puede ser negativo, RN-07) y redondeado a 2 decimales.
   * Es solo orientativo: quien decide si el cupón vale es la API (POST /cupones/validar).
   */
  descuentoPara(subtotal: number): number {
    if (!this.cumpleMinimo(subtotal)) {
      return 0;
    }
    const descuento = Math.min(this.calcular(subtotal), subtotal);
    return redondear(descuento);
  }
}

/** Cupón de porcentaje: valor 10 = un 10 % del subtotal. */
export class CuponPorcentaje extends Cupon {
  get tipo(): TipoCupon {
    return 'PORCENTAJE';
  }

  get descripcion(): string {
    return `${this.valor} %`;
  }

  protected calcular(subtotal: number): number {
    return (subtotal * this.valor) / 100;
  }
}

/** Cupón de importe fijo: valor 1 = 1 € de descuento. */
export class CuponImporteFijo extends Cupon {
  get tipo(): TipoCupon {
    return 'IMPORTE_FIJO';
  }

  get descripcion(): string {
    return formatearPrecio(this.valor);
  }

  protected calcular(): number {
    return this.valor;
  }
}
