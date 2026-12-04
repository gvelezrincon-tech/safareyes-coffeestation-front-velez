import { Component, input } from '@angular/core';

/** Muestra los alérgenos de un producto como etiquetas. */
@Component({
  selector: 'app-lista-alergenos',
  styleUrl: './lista-alergenos.scss',
  templateUrl: './lista-alergenos.html',
})
export class ListaAlergenos {
  readonly alergenos = input.required<string[]>();
}
