import { formatearPrecio } from '../utils/precios';
import { ProductoDTO } from './dto/producto-dto';

/** Producto de la carta de CoffeeStation, con su comportamiento. */
export class Producto {
  constructor(
    readonly id: number,
    public nombre: string,
    public descripcion: string,
    public precio: number, // con IVA incluido
    public disponible: boolean,
    public categoria: string,
    public alergenos: string[],
  ) {}

  /** Crea un Producto a partir de los datos recibidos de la API. */
  static desdeDto(dto: ProductoDTO): Producto {
    return new Producto(
      dto.id,
      dto.nombre,
      dto.descripcion ?? '',
      dto.precio,
      dto.disponible,
      dto.categoria,
      dto.alergenos ?? [],
    );
  }

  /** Precio para mostrar: "1,35 €". */
  get precioFormateado(): string {
    return formatearPrecio(this.precio);
  }

  /** true si ahora mismo está agotado. */
  get agotado(): boolean {
    return !this.disponible;
  }

  /** true si no lleva ningún alérgeno. */
  get sinAlergenos(): boolean {
    return this.alergenos.length === 0;
  }

  /** Comprueba si el producto contiene un alérgeno (sin distinguir mayúsculas). */
  contieneAlergeno(alergeno: string): boolean {
    return this.alergenos.some((a) => a.toLowerCase() === alergeno.toLowerCase());
  }

  /** Comprueba si el producto pertenece a una categoría (sin distinguir mayúsculas). */
  esDeCategoria(categoria: string): boolean {
    return this.categoria.toLowerCase() === categoria.toLowerCase();
  }
}
