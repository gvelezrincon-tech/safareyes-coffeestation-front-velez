import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ProductoService } from './producto-service';

describe('ProductoService', () => {
  let servicio: ProductoService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    servicio = TestBed.inject(ProductoService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('envía solo los filtros con valor y convierte la página', () => {
    let total = -1;
    let nombre = '';
    servicio.listar({ categoriaId: 1, texto: '' }, 2).subscribe((pagina) => {
      total = pagina.totalElementos;
      nombre = pagina.elementos[0].nombre;
    });

    const peticion = http.expectOne((req) => req.url.endsWith('/productos'));
    expect(peticion.request.params.get('categoriaId')).toBe('1');
    expect(peticion.request.params.has('texto')).toBe(false);
    expect(peticion.request.params.get('page')).toBe('2');
    peticion.flush({
      content: [
        {
          id: 1,
          nombre: 'Café solo',
          descripcion: null,
          precio: 1.2,
          disponible: true,
          categoria: 'Cafés',
          alergenos: [],
        },
      ],
      page: { size: 9, number: 2, totalElements: 19, totalPages: 3 },
    });

    expect(total).toBe(19);
    expect(nombre).toBe('Café solo');
  });
});
