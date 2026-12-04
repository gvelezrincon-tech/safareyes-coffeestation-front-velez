import { Routes } from '@angular/router';
// import { authGuard, rolGuard } from './guards/auth-guard';   // ← semana del login

import { Carta } from './pages/carta/carta';
import { DetalleProducto } from './pages/detalle-producto/detalle-producto';
import { Login } from './pages/login/login';
import { Registro } from './pages/registro/registro';
import { Carrito } from './pages/carrito/carrito';
import { MisPedidos } from './pages/mis-pedidos/mis-pedidos';
import { SeguimientoPedido } from './pages/seguimiento-pedido/seguimiento-pedido';
import { TableroBarra } from './pages/tablero-barra/tablero-barra';
import { Disponibilidad } from './pages/disponibilidad/disponibilidad';
import { AccesoDenegado } from './pages/acceso-denegado/acceso-denegado';
import { NoEncontrada } from './pages/no-encontrada/no-encontrada';

/**
 * Rutas de CoffeeStation.
 * Roles de la API: ADMIN | BARISTA | CLIENTE.
 * Los roles permitidos se indican en data.roles para que un único rolGuard sirva para todas.
 */
export const routes: Routes = [
  // ── Público ─────────────────────────────────────────────
  { path: '', redirectTo: 'carta', pathMatch: 'full' },
  { path: 'carta', component: Carta, title: 'Carta · CoffeeStation' },
  { path: 'carta/:id', component: DetalleProducto, title: 'Producto · CoffeeStation' },
  { path: 'login', component: Login, title: 'Entrar · CoffeeStation' },
  { path: 'registro', component: Registro, title: 'Registro · CoffeeStation' },
  { path: 'acceso-denegado', component: AccesoDenegado },

  // ── Cliente (y barista, que también toma pedidos en barra) ──
  {
    path: 'carrito',
    component: Carrito,
    title: 'Carrito · CoffeeStation',
    // canActivate: [authGuard, rolGuard],
    data: { roles: ['CLIENTE', 'BARISTA'] },
  },
  {
    path: 'mis-pedidos',
    component: MisPedidos,
    title: 'Mis pedidos · CoffeeStation',
    // canActivate: [authGuard, rolGuard],
    data: { roles: ['CLIENTE'] },
  },
  {
    path: 'mis-pedidos/:id',
    component: SeguimientoPedido,
    title: 'Mi turno · CoffeeStation',
    // canActivate: [authGuard, rolGuard],
    data: { roles: ['CLIENTE'] },
  },

  // ── Personal de barra (y gerencia) ──────────────────────
  {
    path: 'barra',
    component: TableroBarra, // pantalla destacada: se actualiza sola
    title: 'Barra · CoffeeStation',
    // canActivate: [authGuard, rolGuard],
    data: { roles: ['BARISTA', 'ADMIN'] },
  },
  {
    path: 'barra/disponibilidad',
    component: Disponibilidad,
    title: 'Disponibilidad · CoffeeStation',
    // canActivate: [authGuard, rolGuard],
    data: { roles: ['BARISTA', 'ADMIN'] },
  },

  // ── Administración (carga diferida: solo se descarga si entra un ADMIN) ──
  {
    path: 'admin',
    // canActivate: [authGuard, rolGuard],
    data: { roles: ['ADMIN'] },
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/panel-admin/panel-admin').then((m) => m.PanelAdmin),
        title: 'Administración · CoffeeStation',
      },
      {
        path: 'productos',
        loadComponent: () =>
          import('./pages/gestion-carta/gestion-carta').then((m) => m.GestionCarta),
        title: 'Gestión de la carta · CoffeeStation',
      },
      {
        path: 'productos/nuevo',
        loadComponent: () =>
          import('./pages/formulario-producto/formulario-producto').then(
            (m) => m.FormularioProducto,
          ),
        title: 'Nuevo producto · CoffeeStation',
      },
      {
        path: 'productos/:id/editar',
        loadComponent: () =>
          import('./pages/formulario-producto/formulario-producto').then(
            (m) => m.FormularioProducto,
          ),
        title: 'Editar producto · CoffeeStation',
      },
      {
        path: 'cupones',
        loadComponent: () =>
          import('./pages/gestion-cupones/gestion-cupones').then((m) => m.GestionCupones),
        title: 'Cupones · CoffeeStation',
      },
      {
        path: 'informes',
        loadComponent: () =>
          import('./pages/informes-ventas/informes-ventas').then((m) => m.InformesVentas),
        title: 'Informes de ventas · CoffeeStation',
      },
    ],
  },

  // ── Cualquier otra URL ──────────────────────────────────
  { path: '**', component: NoEncontrada },
];
