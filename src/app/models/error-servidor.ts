import { ErrorApi } from './dto/error-api';

/**
 * Error devuelto por la API, preparado para mostrarlo al usuario.
 * Se llama ErrorServidor para no chocar con la interfaz ErrorApi (el JSON que llega).
 */
export class ErrorServidor {
  constructor(
    readonly estado: number, // código HTTP: 400, 404, 422…
    readonly titulo: string,
    readonly mensaje: string,
    readonly errores: Record<string, string> = {},
  ) {}

  /** Crea un ErrorServidor a partir del JSON de error (ProblemDetail) de la API. */
  static desdeDto(dto: ErrorApi): ErrorServidor {
    return new ErrorServidor(dto.status, dto.title, dto.detail, dto.errores ?? {});
  }

  /** true si es un error de validación con mensajes por campo (400 con "errores"). */
  get esDeValidacion(): boolean {
    return Object.keys(this.errores).length > 0;
  }

  /** true si lo ha provocado una regla de negocio (422), p. ej. un producto agotado o un cambio de estado no permitido. */
  get esReglaDeNegocio(): boolean {
    return this.estado === 422;
  }

  /** Mensaje de error de un campo del formulario, o null si ese campo está bien. */
  errorDe(campo: string): string | null {
    return this.errores[campo] ?? null;
  }

  /** Todos los mensajes de los campos en una lista, para mostrarlos juntos. */
  get listaErrores(): string[] {
    return Object.values(this.errores);
  }
}
