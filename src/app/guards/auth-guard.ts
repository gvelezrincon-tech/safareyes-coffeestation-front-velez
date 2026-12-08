import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Rol } from '../models/dto/auth-dto';
import { AuthService } from '../services/auth-service';

/** Solo deja pasar con sesión iniciada; si no, al login recordando la página (returnUrl). */
export const authGuard: CanActivateFn = (_ruta, estado) => {
  const auth = inject(AuthService);
  if (auth.estaAutenticado()) {
    return true;
  }
  return inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: estado.url } });
};

/** Comprueba que el rol del usuario está en data.roles de la ruta; si no, a acceso denegado. */
export const rolGuard: CanActivateFn = (ruta) => {
  const roles = (ruta.data['roles'] as Rol[] | undefined) ?? [];
  if (roles.length === 0 || inject(AuthService).tieneRol(...roles)) {
    return true;
  }
  return inject(Router).createUrlTree(['/acceso-denegado']);
};
