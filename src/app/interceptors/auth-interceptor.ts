import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../services/auth-service';

/**
 * Añade el token a cada petición (Authorization: Bearer ...).
 * Si la API responde 401 a una petición que llevaba token, la sesión ya no vale:
 * se cierra y se manda al login para volver luego a la misma página.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const token = auth.token();

  const peticion = token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(peticion).pipe(
    catchError((err: HttpErrorResponse) => {
      if (token && err.status === 401) {
        auth.logout(router.url);
      }
      return throwError(() => err);
    }),
  );
};
