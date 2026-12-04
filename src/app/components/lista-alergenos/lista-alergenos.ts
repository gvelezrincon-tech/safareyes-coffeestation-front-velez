import { Component, input } from '@angular/core';
import { normalizarTexto } from '../../utils/texto';

/** Color e icono de Bootstrap Icons de un alérgeno. */
interface EstiloAlergeno {
  color: string;
  icono: string;
}

/** Muestra los alérgenos de un producto como iconos de colores (con su nombre si se pide). */
@Component({
  selector: 'app-lista-alergenos',
  styleUrl: './lista-alergenos.scss',
  templateUrl: './lista-alergenos.html',
})
export class ListaAlergenos {
  readonly alergenos = input.required<string[]>();
  /** true para mostrar el nombre al lado de cada icono (en el detalle del producto). */
  readonly conNombre = input(false);

  /** Color e icono según el alérgeno; los que no se reconocen salen en dorado con un aviso. */
  estilo(alergeno: string): EstiloAlergeno {
    const a = normalizarTexto(alergeno);
    if (a.includes('gluten') || a.includes('trigo'))
      return { color: '#f2a541', icono: 'bi-flower1' };
    if (a.includes('leche') || a.includes('lactosa'))
      return { color: '#3fc1c9', icono: 'bi-droplet' };
    if (a.includes('frutos') || a.includes('cacahuete'))
      return { color: '#c9824a', icono: 'bi-tree' };
    if (a.includes('soja')) return { color: '#6bd68a', icono: 'bi-flower2' };
    if (a.includes('huevo')) return { color: '#f1ead8', icono: 'bi-egg' };
    if (
      a.includes('pescado') ||
      a.includes('marisco') ||
      a.includes('crustaceo') ||
      a.includes('molusco')
    )
      return { color: '#3fc1c9', icono: 'bi-water' };
    return { color: '#d9b36a', icono: 'bi-exclamation-triangle' };
  }
}
