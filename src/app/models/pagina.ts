import { Page } from './dto/page';

/**
 * Página de resultados ya convertida a objetos del dominio (Producto, Pedido…).
 * Es genérica: Pagina<Producto>, Pagina<Pedido>…
 */
export class Pagina<T> {
  constructor(
    readonly elementos: T[],
    readonly numero: number, // página actual (empieza en 0)
    readonly tamano: number, // elementos por página
    readonly totalElementos: number,
    readonly totalPaginas: number,
  ) {}

  /**
   * Crea una Pagina a partir de la respuesta de la API, convirtiendo cada elemento
   * con la función que se le pase, p. ej.:
   * Pagina.desdeDto(respuesta, Producto.desdeDto)
   */
  static desdeDto<D, T>(dto: Page<D>, convertir: (elemento: D) => T): Pagina<T> {
    return new Pagina(
      dto.content.map(convertir),
      dto.page.number,
      dto.page.size,
      dto.page.totalElements,
      dto.page.totalPages,
    );
  }

  /** true si no ha llegado ningún resultado. */
  get vacia(): boolean {
    return this.elementos.length === 0;
  }

  /** true si es la primera página (no se puede ir hacia atrás). */
  get esPrimera(): boolean {
    return this.numero === 0;
  }

  /** true si es la última página (no se puede ir hacia delante). */
  get esUltima(): boolean {
    return this.numero >= this.totalPaginas - 1;
  }

  /** Número de página para mostrar al usuario (empezando en 1). */
  get numeroVisible(): number {
    return this.numero + 1;
  }
}
