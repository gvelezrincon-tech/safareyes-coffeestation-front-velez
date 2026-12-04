import { Component } from '@angular/core';

/** Rama con hojas decorativa (verde translúcido). El tamaño lo pone quien la usa con una clase o un style. */
@Component({
  selector: 'app-hoja',
  styleUrl: './hoja.scss',
  templateUrl: './hoja.html',
  host: { 'aria-hidden': 'true' },
})
export class Hoja {
  /** Alturas de las hojas a lo largo del tallo. */
  protected readonly hojas = [30, 60, 90, 120, 150, 180];

  /** Dibuja una hoja: las pares salen a la izquierda y las impares a la derecha. */
  protected camino(y: number, i: number): string {
    const derecha = i % 2 === 1;
    return (
      `M60 ${y + 6}C${derecha ? 90 : 30} ${y - 10} ${derecha ? 100 : 20} ${y - 30} ${derecha ? 98 : 22} ${y - 42}` +
      `C${derecha ? 70 : 50} ${y - 38} ${derecha ? 62 : 58} ${y - 14} 60 ${y + 6}Z`
    );
  }
}
