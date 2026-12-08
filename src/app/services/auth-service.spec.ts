import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { authInterceptor } from '../interceptors/auth-interceptor';
import { AuthResponse } from '../models/dto/auth-dto';
import { AuthService } from './auth-service';

const respuesta: AuthResponse = {
  token: 'token-de-prueba',
  tipo: 'Bearer',
  expiraEn: 3600,
  usuario: { id: 2, nombre: 'barista.pablo', rol: 'BARISTA', email: null, clienteId: null },
};

describe('AuthService', () => {
  let servicio: AuthService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: '**', children: [] }]),
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    servicio = TestBed.inject(AuthService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
    servicio.logout();
  });

  it('guarda la sesión al hacer login y conoce el rol', () => {
    servicio.login({ usuario: 'barista.pablo', password: 'cambiar123' }).subscribe();
    const peticion = http.expectOne((r) => r.url.endsWith('/auth/login'));
    expect(peticion.request.body).toEqual({ usuario: 'barista.pablo', password: 'cambiar123' });
    peticion.flush(respuesta);

    expect(servicio.estaAutenticado()).toBe(true);
    expect(servicio.tieneRol('BARISTA', 'ADMIN')).toBe(true);
    expect(servicio.tieneRol('ADMIN')).toBe(false);
    expect(servicio.inicio()).toBe('/barra');
  });

  it('el interceptor añade el token y cierra la sesión con un 401', () => {
    servicio.login({ usuario: 'barista.pablo', password: 'cambiar123' }).subscribe();
    http.expectOne((r) => r.url.endsWith('/auth/login')).flush(respuesta);

    TestBed.inject(HttpClient)
      .get('/api/v1/pedidos')
      .subscribe({ error: () => undefined });
    const peticion = http.expectOne('/api/v1/pedidos');
    expect(peticion.request.headers.get('Authorization')).toBe('Bearer token-de-prueba');
    peticion.flush(null, { status: 401, statusText: 'Unauthorized' });

    expect(servicio.estaAutenticado()).toBe(false);
  });
});
