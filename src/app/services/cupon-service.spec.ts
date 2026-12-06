import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { CuponImporteFijo } from '../models/cupon';
import { CuponService } from './cupon-service';

describe('CuponService', () => {
  let servicio: CuponService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    servicio = TestBed.inject(CuponService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('crea el cupón y devuelve la subclase que corresponde a su tipo', () => {
    let creado: unknown = null;
    servicio
      .crear({
        codigo: 'CAFE-1',
        tipo: 'IMPORTE_FIJO',
        valor: 1,
        fechaInicio: '2026-12-01T00:00',
        fechaFin: '2026-12-31T00:00',
        maxUsos: 10,
      })
      .subscribe((cupon) => (creado = cupon));

    const peticion = http.expectOne((req) => req.url.endsWith('/cupones'));
    expect(peticion.request.method).toBe('POST');
    expect(peticion.request.body.codigo).toBe('CAFE-1');
    peticion.flush({
      id: 1,
      codigo: 'CAFE-1',
      tipo: 'IMPORTE_FIJO',
      valor: 1,
      fechaInicio: '2026-12-01T00:00:00',
      fechaFin: '2026-12-31T00:00:00',
      maxUsos: 10,
      importeMinimo: null,
      activo: true,
      emailCliente: null,
    });

    expect(creado).toBeInstanceOf(CuponImporteFijo);
  });
});
