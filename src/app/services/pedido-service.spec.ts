import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { PedidoService } from './pedido-service';

describe('PedidoService', () => {
  let servicio: PedidoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    servicio = TestBed.inject(PedidoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('pide los pedidos más recientes primero y solo con los filtros indicados', () => {
    let total = -1;
    servicio.listar({ fecha: '2026-12-06' }).subscribe((pagina) => (total = pagina.totalElementos));

    const peticion = http.expectOne((req) => req.url.endsWith('/pedidos'));
    expect(peticion.request.params.get('fecha')).toBe('2026-12-06');
    expect(peticion.request.params.has('estado')).toBe(false);
    expect(peticion.request.params.get('sort')).toBe('fechaHora,desc');
    peticion.flush({ content: [], page: { size: 10, number: 0, totalElements: 0, totalPages: 0 } });

    expect(total).toBe(0);
  });
});
