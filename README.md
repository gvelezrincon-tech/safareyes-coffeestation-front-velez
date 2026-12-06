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

El front **no usa datos simulados**: las vistas se conectan directamente a la API real. Mientras la API
no esté levantada (o mientras una vista aún no esté conectada), las páginas muestran su estado vacío
("Nada por aquí todavía", "Tu carrito está vacío"…), pero se puede navegar por todas.

La dirección de la API se configura en `src/environments/`:

```ts
// src/environments/environment.development.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8081/api/v1',
};
```

Si la API corre en otra máquina o en otro puerto, basta con cambiar `apiUrl` ahí
(y en `environment.ts` para la compilación de producción).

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
   ```

4. **Arrancar** la aplicación desde IntelliJ o con `./mvnw spring-boot:run` (en Windows `mvnw.cmd spring-boot:run`).
   La API queda en **http://localhost:8081/api/v1**. Se puede probar con la colección de Postman de `docs/postman`.

Con la API arrancada en el puerto 8081 y el front en el 4200, el front ya puede pedirle los datos.

> **Pendiente en el back:** para que el navegador deje al front (puerto 4200) llamar a la API (puerto 8081)
> la API tiene que permitir CORS para `http://localhost:4200`, y el inicio de sesión necesita el endpoint
> `POST /api/v1/auth/login` con JWT. Las dos cosas se añaden en la etapa de conexión con la API.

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
