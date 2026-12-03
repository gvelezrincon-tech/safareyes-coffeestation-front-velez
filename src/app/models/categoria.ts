import { CategoriaDTO } from './dto/categoria-dto';

/** Categoría de la carta (cafés, bollería, bocadillos…). */
export class Categoria {
  constructor(
    readonly id: number,
    public nombre: string,
    public disponible: boolean,
    public productosActivos: number,
  ) {}

  /** Crea una Categoria a partir de los datos recibidos de la API. */
  static desdeDto(dto: CategoriaDTO): Categoria {
    return new Categoria(dto.id, dto.nombre, dto.disponible, dto.productosActivos);
  }

  /** true si la categoría entera está marcada como agotada. */
  get agotada(): boolean {
    return !this.disponible;
  }

  /** true si no tiene ningún producto activo en la carta. */
  get vacia(): boolean {
    return this.productosActivos === 0;
  }
}
