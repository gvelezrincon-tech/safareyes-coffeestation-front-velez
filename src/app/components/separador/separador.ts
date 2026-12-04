import { Component } from '@angular/core';

/** Línea separadora dorada con un adorno en el centro. */
@Component({
  selector: 'app-separador',
  styleUrl: './separador.scss',
  templateUrl: './separador.html',
  host: { 'aria-hidden': 'true' },
})
export class Separador {}
