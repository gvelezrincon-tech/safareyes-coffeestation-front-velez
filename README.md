# CoffeeStation · Front

Frontend en Angular del proyecto CoffeeStation (2º DAW · DWEC, SAFA Nuestra Señora de los Reyes).

Es la aplicación web de la cafetería: carta con filtros, carrito con cupones, seguimiento de pedidos,
tablero de barra para los baristas y zona de administración (carta, cupones e informes de ventas).
Consume la API REST de CoffeeStation hecha en Spring Boot en el módulo de DWES.

## Tecnologías

- Angular 22 (componentes standalone, signals, `@if` / `@for`, rutas con carga diferida).
- Bootstrap 5.3 y Bootstrap Icons como librería de componentes.
- Vitest para las pruebas unitarias.
- Fotos de Unsplash (uso gratuito) para las portadas y los productos: se cargan desde internet.

## Requisitos

- **Node.js** 22.22 o superior, 24.15 o superior, o 26 (recomendado: la versión LTS actual).
- **npm** (viene con Node).
- Para tener datos: la **API de CoffeeStation** funcionando (ver más abajo).

No hace falta instalar Angular CLI de forma global: el proyecto trae su propia versión y se usa con `npm` o `npx ng`.

## Levantar el front

```bash
# 1. Clonar el repositorio y entrar en la rama de trabajo
git clone https://github.com/gvelezrincon-tech/safareyes-coffeestation-front-velez.git
cd safareyes-coffeestation-front-velez
git checkout development

# 2. Instalar las dependencias (solo la primera vez o si cambia package.json)
npm install

# 3. Arrancar el servidor de desarrollo
npm start
```

La aplicación queda en **http://localhost:4200** y se recarga sola al guardar cambios.
Para pararla, `Ctrl + C` en la terminal.

En WebStorm también se puede arrancar desde el panel **npm** (script `start`) o creando una configuración
de ejecución de tipo _npm_ con el script `start`, que es la que lanza la flecha verde.

### Otros comandos

| Comando         | Qué hace                                                                        |
| --------------- | ------------------------------------------------------------------------------- |
| `npm start`     | Servidor de desarrollo en http://localhost:4200                                 |
| `npm test`      | Pruebas unitarias con Vitest (`npm test -- --watch=false` para una sola pasada) |
| `npm run build` | Compilación de producción en `dist/coffeestation-front`                         |
| `npm run watch` | Compilación de desarrollo que se repite al guardar                              |

## La API y los datos

El front **no usa datos simulados**: las vistas piden los datos a la API real. Si la API no está
levantada, las páginas muestran un aviso de error con un botón para reintentar, y las que aún no están
conectadas muestran su estado vacío ("Tu carrito está vacío"…), pero se puede navegar por todas.

En desarrollo el front pide la API a su misma dirección (`/api/v1`) y el servidor de Angular la reenvía
a `http://localhost:8081` gracias al proxy de `proxy.conf.json`. Así el navegador no bloquea las
peticiones por CORS aunque la API no lo tenga configurado.

```ts
// src/environments/environment.development.ts
export const environment = {
  production: false,
  apiUrl: '/api/v1',
};
```

Si la API corre en otra máquina o en otro puerto, se cambia el `target` de `proxy.conf.json`
(y `apiUrl` en `environment.ts` para la compilación de producción).

### Levantar la API (repositorio del back)

La API está en el repositorio
[safareyes-coffeestation-velez](https://github.com/gvelezrincon-tech/safareyes-coffeestation-velez)
(Spring Boot 4, Java 25, PostgreSQL).

1. **Base de datos PostgreSQL** con el esquema `coffestation`. Las tablas se crean con
   `src/main/resources/schema.sql` del repositorio del back (lanzado en DBeaver como script, `Alt + X`).
   Si la base ya existía de antes, aplicar también las migraciones `001_…`, `002_…` y `003_…` de la raíz.
2. **Datos de prueba**: el script de datos de la entrega 1 (productos, categorías, alérgenos, cupones,
   usuarios y pedidos en todos los estados). Se lanza igual, como script en DBeaver; ojo, empieza con un
   `truncate` que borra lo que haya en esas tablas.
3. **Conexión**: crear un fichero `.env` en la raíz del back (no se sube a Git) con estas variables:

   ```properties
   DB_URL=jdbc:postgresql://localhost:5432/postgres
   DB_USER=tu_usuario
   DB_PASSWORD=tu_contraseña
   JWT_SECRET=una_clave_de_al_menos_32_caracteres
   ```

   `JWT_SECRET` es la clave con la que se firman los tokens. Si no se pone, el back se inventa una al
   arrancar: funciona, pero cada vez que se reinicia hay que volver a entrar.

4. **Arrancar** la aplicación desde IntelliJ o con `./mvnw spring-boot:run` (en Windows `mvnw.cmd spring-boot:run`).
   La API queda en **http://localhost:8081/api/v1**. Se puede probar con la colección de Postman de `docs/postman`.

Con la API arrancada en el puerto 8081 y el front con `npm start` en el 4200, la carta ya sale con los datos de la base.

## Inicio de sesión

Se entra con `POST /api/v1/auth/login` y la API devuelve un token JWT que dura 60 minutos.
Los clientes entran con su email y el personal con su nombre de usuario. Usuarios de prueba
(todos con la contraseña `cambiar123`):

| Rol     | Usuario               |
| ------- | --------------------- |
| ADMIN   | `laura.mendez`        |
| BARISTA | `barista.pablo`       |
| CLIENTE | `ana.lopez@correo.es` |

- La sesión se guarda en `sessionStorage` (`AuthService`) y se cierra sola cuando caduca el token.
- `authInterceptor` añade la cabecera `Authorization: Bearer ...` a cada petición; si la API responde
  401, cierra la sesión y manda al login para volver después a la misma página.
- `authGuard` pide sesión iniciada y `rolGuard` mira los roles de `data.roles` de cada ruta.
- Al registrarse se crea una cuenta de CLIENTE y se entra directamente.

## Estructura

```
src/app/
├── models/        DTO de la API (models/dto) y clases del dominio (Producto, Pedido, Carrito, Cupon…)
├── utils/         funciones propias: precios e IVA, fechas, validaciones, textos, pedidos, fotos
├── components/    piezas reutilizables (tarjetas, filtros, paginador, cabeceras, estado de pedido…)
├── pages/         una carpeta por vista (carta, carrito, tablero de barra, administración…)
└── app.routes.ts  rutas de la aplicación y roles que pueden entrar en cada una
```

## Roles y vistas

| Rol     | Vistas                                                                    |
| ------- | ------------------------------------------------------------------------- |
| Público | Carta, detalle de producto, login y registro                              |
| CLIENTE | Carrito, mis pedidos y seguimiento de un pedido                           |
| BARISTA | Tablero de barra, disponibilidad de productos y carrito (pedido en barra) |
| ADMIN   | Panel, gestión de la carta, cupones e informes de ventas (y la barra)     |
