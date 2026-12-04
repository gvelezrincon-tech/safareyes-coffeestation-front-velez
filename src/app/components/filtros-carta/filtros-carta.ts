import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categoria } from '../../models/categoria';
import { FiltrosCarta as Filtros, OpcionAlergeno } from '../../models/filtros-carta';
import { formatearPrecio } from '../../utils/precios';

/**
 * Barra de filtros de la carta: texto, categoría, precio máximo, sin un alérgeno y solo disponibles.
 * No pide nada a la API: avisa a la página cada vez que cambia un filtro.
 */
@Component({
  imports: [FormsModule],
  selector: 'app-filtros-carta',
  styleUrl: './filtros-carta.scss',
  templateUrl: './filtros-carta.html',
})
export class FiltrosCarta {
  readonly categorias = input<Categoria[]>([]);
  readonly alergenos = input<OpcionAlergeno[]>([]);

  /** Emite los filtros cada vez que el usuario cambia alguno. */
  readonly cambiar = output<Filtros>();

  /** Tope del deslizador de precio: en el tope se considera "sin límite". */
  protected readonly precioTope = 10;

  // valores de los filtros
  protected texto = '';
  protected readonly categoriaId = signal<number | null>(null);
  protected readonly sinAlergenoId = signal<number | null>(null);
  protected precioMax = this.precioTope;
  protected soloDisponibles = false;
  /** En móvil los filtros avanzados se esconden detrás de un botón. */
  protected readonly abiertos = signal(false);

  protected readonly formatearPrecio = formatearPrecio;

  elegirCategoria(id: number | null): void {
    this.categoriaId.set(id);
    this.filtrar();
  }

  /** Pulsar el alérgeno ya elegido lo desmarca (la API solo admite excluir uno). */
  elegirAlergeno(id: number): void {
    this.sinAlergenoId.update((actual) => (actual === id ? null : id));
    this.filtrar();
  }

  /** Junta los valores rellenados (los vacíos no se envían) y los emite. */
  filtrar(): void {
    const filtros: Filtros = {};
    if (this.categoriaId() !== null) filtros.categoriaId = this.categoriaId()!;
    if (this.texto.trim()) filtros.texto = this.texto.trim();
    if (this.precioMax < this.precioTope) filtros.precioMax = this.precioMax;
    if (this.soloDisponibles) filtros.disponible = true;
    if (this.sinAlergenoId() !== null) filtros.sinAlergenoId = this.sinAlergenoId()!;
    this.cambiar.emit(filtros);
  }

  /** Deja todos los filtros vacíos y avisa. */
  limpiar(): void {
    this.texto = '';
    this.categoriaId.set(null);
    this.sinAlergenoId.set(null);
    this.precioMax = this.precioTope;
    this.soloDisponibles = false;
    this.cambiar.emit({});
  }
}
