import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categoria } from '../../models/categoria';
import { FiltrosCarta as Filtros, OpcionAlergeno } from '../../models/filtros-carta';

/**
 * Barra de filtros de la carta: categoría, texto, precio máximo, solo disponibles y sin un alérgeno.
 * No pide nada a la API: solo avisa a la página de los filtros elegidos.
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

  /** Emite los filtros cada vez que el usuario pulsa "Filtrar" o "Limpiar". */
  readonly cambiar = output<Filtros>();

  // valores del formulario (enlazados con [(ngModel)])
  protected categoriaId: number | null = null;
  protected texto = '';
  protected precioMax: number | null = null;
  protected soloDisponibles = false;
  protected sinAlergenoId: number | null = null;

  /** Junta los valores rellenados (los vacíos no se envían) y los emite. */
  filtrar(): void {
    const filtros: Filtros = {};
    if (this.categoriaId !== null) filtros.categoriaId = this.categoriaId;
    if (this.texto.trim()) filtros.texto = this.texto.trim();
    if (this.precioMax !== null && this.precioMax > 0) filtros.precioMax = this.precioMax;
    if (this.soloDisponibles) filtros.disponible = true;
    if (this.sinAlergenoId !== null) filtros.sinAlergenoId = this.sinAlergenoId;
    this.cambiar.emit(filtros);
  }

  /** Deja todos los filtros vacíos y avisa. */
  limpiar(): void {
    this.categoriaId = null;
    this.texto = '';
    this.precioMax = null;
    this.soloDisponibles = false;
    this.sinAlergenoId = null;
    this.cambiar.emit({});
  }
}
