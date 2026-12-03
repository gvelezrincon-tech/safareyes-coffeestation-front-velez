import { redondear } from '../utils/precios';
import { ProductoTopDTO } from './dto/informe-dto';

/** Una posición del ranking de productos más vendidos. */
export class ProductoTop {
  constructor(
    readonly posicion: number,
    readonly productoId: number,
    readonly producto: string,
    readonly unidadesVendidas: number,
    readonly importe: number,
  ) {}

  /** Crea una fila del ranking a partir de los datos de la API. */
  static desdeDto(dto: ProductoTopDTO): ProductoTop {
    return new ProductoTop(
      dto.posicion,
      dto.productoId,
      dto.producto,
      dto.unidadesVendidas,
      dto.importe,
    );
  }

  /** Precio medio al que se ha vendido cada unidad, redondeado a 2 decimales. */
  get precioMedio(): number {
    return this.unidadesVendidas === 0 ? 0 : redondear(this.importe / this.unidadesVendidas);
  }

  /** true si está en el podio (primeras 3 posiciones). */
  get enPodio(): boolean {
    return this.posicion <= 3;
  }
}
