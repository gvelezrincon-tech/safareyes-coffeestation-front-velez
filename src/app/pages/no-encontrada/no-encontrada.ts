import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOTOS, urlFoto } from '../../utils/fotos';

/** Página para cualquier URL que no exista (ruta comodín **). */
@Component({
  imports: [RouterLink],
  selector: 'app-no-encontrada',
  styleUrl: './no-encontrada.scss',
  templateUrl: './no-encontrada.html',
})
export class NoEncontrada {
  protected readonly foto = urlFoto(FOTOS.taza, 400);
}
