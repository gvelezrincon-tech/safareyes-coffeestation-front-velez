import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Página a la que manda el rolGuard cuando el usuario no tiene el rol necesario. */
@Component({
  imports: [RouterLink],
  selector: 'app-acceso-denegado',
  styleUrl: './acceso-denegado.scss',
  templateUrl: './acceso-denegado.html',
})
export class AccesoDenegado {}
