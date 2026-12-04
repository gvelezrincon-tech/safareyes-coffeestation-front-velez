import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecera } from './components/cabecera/cabecera';

/** Componente raíz: la cabecera con el menú y, debajo, la página de la ruta actual. */
@Component({
  imports: [RouterOutlet, Cabecera],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
