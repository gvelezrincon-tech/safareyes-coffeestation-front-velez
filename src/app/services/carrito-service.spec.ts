import { TestBed } from '@angular/core/testing';
import { Producto } from '../models/producto';
import { CarritoService } from './carrito-service';

describe('CarritoService', () => {
  const cafe = new Producto(1, 'Café solo', '', 1.2, true, 'Cafés', []);
  const agotado = new Producto(2, 'Café bombón', '', 1.8, false, 'Cafés', ['Lácteos']);

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
  });

  it('suma unidades a la misma línea y guarda el carrito en localStorage', () => {
    const servicio = TestBed.inject(CarritoService);
    servicio.agregar(cafe);
    servicio.agregar(cafe, 2);

    expect(servicio.lineas().length).toBe(1);
    expect(servicio.totalUnidades()).toBe(3);
    expect(servicio.subtotal()).toBe(3.6);
    expect(JSON.parse(localStorage.getItem('coffeestation.carrito')!)[0].cantidad).toBe(3);
  });

  it('no deja añadir un producto agotado y devuelve el motivo', () => {
    const servicio = TestBed.inject(CarritoService);
    expect(servicio.agregar(agotado)).toContain('agotado');
    expect(servicio.lineas().length).toBe(0);
  });
});
