import { Component, computed, input } from '@angular/core';
import { normalizarTexto } from '../../utils/texto';
import { Hoja } from '../hoja/hoja';

/** Tipo de dibujo según la categoría del producto. */
type Dibujo = 'taza' | 'te' | 'vaso' | 'bolleria' | 'bol';

/**
 * Ilustración de un producto (no hay fotos en la API): un dibujo según su categoría
 * sobre un resplandor del color de esa categoría.
 */
@Component({
  imports: [Hoja],
  selector: 'app-arte-producto',
  styleUrl: './arte-producto.scss',
  templateUrl: './arte-producto.html',
})
export class ArteProducto {
  readonly id = input.required<number>();
  readonly categoria = input.required<string>();

  /** Dibujo y color que tocan a la categoría (se busca por palabras, sin tildes). */
  private readonly estilo = computed<{ dibujo: Dibujo; color: string }>(() => {
    const c = normalizarTexto(this.categoria());
    if (c.includes('cafe')) return { dibujo: 'taza', color: '#f2a541' };
    if (c.includes('te') || c.includes('infusion')) return { dibujo: 'te', color: '#6bd68a' };
    if (c.includes('zumo') || c.includes('frio') || c.includes('bebida'))
      return { dibujo: 'vaso', color: '#3fc1c9' };
    if (c.includes('bolleria') || c.includes('dulce'))
      return { dibujo: 'bolleria', color: '#c9824a' };
    return { dibujo: 'bol', color: '#d9b36a' };
  });

  readonly dibujo = computed(() => this.estilo().dibujo);
  readonly color = computed(() => this.estilo().color);
  /** id único del degradado (si dos tarjetas usan el mismo id, el SVG se lía). */
  readonly gradiente = computed(() => 'arte-' + this.id());
  /** Pequeño giro distinto para cada producto, para que no parezcan todos iguales. */
  readonly giro = computed(() => `rotate(${(this.id() % 3) * 4 - 4} 100 80)`);
  readonly fondo = computed(
    () => `radial-gradient(circle at 50% 60%, ${this.color()}30, #0a130e 70%)`,
  );
}
