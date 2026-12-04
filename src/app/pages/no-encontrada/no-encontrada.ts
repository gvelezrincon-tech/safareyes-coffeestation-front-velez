import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página para cualquier URL que no exista (ruta comodín **). */
@Component({
  imports: [RouterLink],
  selector: 'app-no-encontrada',
  styleUrl: './no-encontrada.scss',
  templateUrl: './no-encontrada.html',
})
export class NoEncontrada {}
