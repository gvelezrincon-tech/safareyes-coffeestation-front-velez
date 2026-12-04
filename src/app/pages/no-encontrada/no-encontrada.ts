import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Hoja } from '../../components/hoja/hoja';

/** Página para cualquier URL que no exista (ruta comodín **). */
@Component({
  imports: [RouterLink, Hoja],
  selector: 'app-no-encontrada',
  styleUrl: './no-encontrada.scss',
  templateUrl: './no-encontrada.html',
})
export class NoEncontrada {}
