import { Component, computed, input } from '@angular/core';
import { urlFoto } from '../../utils/fotos';
import { Separador } from '../separador/separador';

/**
 * Cabecera de cada página: antetítulo pequeño, título grande con la letra serif,
 * subtítulo opcional y el separador dorado. Si se le pasa una foto, se pinta como
 * una portada con la foto de fondo. Lo que se ponga dentro (botones) sale a la derecha.
 */
@Component({
  imports: [Separador],
  selector: 'app-cabecera-pagina',
  styleUrl: './cabecera-pagina.scss',
  templateUrl: './cabecera-pagina.html',
})
export class CabeceraPagina {
  readonly titulo = input.required<string>();
  readonly antetitulo = input<string>();
  readonly subtitulo = input<string>();
  /** id de una foto de Unsplash (ver FOTOS en utils/fotos.ts). */
  readonly foto = input<string>();

  readonly fondo = computed(() => {
    const foto = this.foto();
    return foto ? `url(${urlFoto(foto, 1600)})` : null;
  });
}
