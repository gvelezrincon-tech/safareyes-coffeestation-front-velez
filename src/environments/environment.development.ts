/**
 * Configuración de desarrollo. La API se pide a la misma dirección del front (/api/v1) y el
 * servidor de desarrollo de Angular la reenvía a http://localhost:8081 (ver proxy.conf.json).
 * Así el navegador no bloquea las peticiones por CORS mientras la API no lo tenga configurado.
 */
export const environment = {
  production: false,
  apiUrl: '/api/v1',
};
