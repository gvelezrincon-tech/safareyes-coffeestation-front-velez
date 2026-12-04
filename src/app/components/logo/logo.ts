import { Component, input } from '@angular/core';

/** Logotipo de CoffeeStation: taza con vapor dentro de un círculo y el nombre. */
@Component({
  selector: 'app-logo',
  styleUrl: './logo.scss',
  templateUrl: './logo.html',
})
export class Logo {
  /** Tamaño del icono en píxeles. */
  readonly tamano = input(30);
}
