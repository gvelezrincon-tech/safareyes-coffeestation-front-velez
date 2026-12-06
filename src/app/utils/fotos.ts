import { normalizarTexto } from './texto';

/**
 * Fotos de la web. La API no guarda imágenes de los productos, así que se usan fotos
 * libres de Unsplash (licencia de Unsplash: uso gratuito) elegidas según la categoría.
 */
const UNSPLASH = 'https://images.unsplash.com/photo-';

/** Devuelve la URL de una foto de Unsplash recortada al ancho pedido. */
export function urlFoto(id: string, ancho = 800): string {
  return `${UNSPLASH}${id}?auto=format&fit=crop&w=${ancho}&q=70`;
}

/** Fotos de las portadas de las páginas y de las tarjetas del panel. */
export const FOTOS = {
  local: '1554118811-1e0d58224f24',
  brindis: '1495474472287-4d71bcdd2085',
  latte: '1534778101976-62847782c213',
  barra: '1442512595331-e89e73853f31',
  vitrina: '1517433670267-08bbd4be890f',
  letrero: '1501339847302-ac426a4a7cbb',
  tazas: '1509042239860-f550ce710b93',
  cafetera: '1511920170033-f8396924c348',
  terraza: '1445116572660-236099ec97a0',
  granos: '1497935586351-b67a49e012bf',
  vertido: '1514066558159-fc8c737ef259',
  jardin: '1600093463592-8e36ae95ef56',
  leche: '1541167760496-1628856ab772',
  taza: '1572442388796-11668a67e53d',
} as const;

/** Varias fotos por tipo de producto, para que no se repitan todas iguales. */
const FOTOS_POR_TIPO: Record<string, string[]> = {
  cafe: [
    '1514432324607-a09d9b4aefdd',
    '1572442388796-11668a67e53d',
    '1541167760496-1628856ab772',
    '1534778101976-62847782c213',
    '1495474472287-4d71bcdd2085',
  ],
  te: ['1544787219-7f47ccb76574', '1556679343-c7306c1976bc'],
  frio: ['1461023058943-07fcbe16d735', '1556679343-c7306c1976bc'],
  bolleria: ['1555507036-ab1f4038808a', '1517433670267-08bbd4be890f', '1519676867240-f03562e64548'],
  bocadillo: [
    '1528735602780-2552fd46c7af',
    '1553909489-cd47e0907980',
    '1481070414801-51fd732d7184',
    '1539252554453-80ab65ce3586',
  ],
  saludable: [
    '1546069901-ba9599a7e63c',
    '1512621776951-a57141f2eefd',
    '1490645935967-10de6ba17061',
    '1525351484163-7529414344d8',
  ],
  zumo: ['1600271886742-f049cd451bba', '1613478223719-2ab802602423'],
  otro: ['1511920170033-f8396924c348', '1497935586351-b67a49e012bf'],
};

/** Tipo de producto según el nombre de su categoría (sin tildes ni mayúsculas). */
export function tipoDeCategoria(categoria: string): string {
  const c = normalizarTexto(categoria);
  if (c.includes('cafe')) return 'cafe';
  if (c.includes('bocadillo') || c.includes('sandwich')) return 'bocadillo';
  if (c.includes('saludable') || c.includes('ensalada') || c.includes('bowl')) return 'saludable';
  if (c.includes('zumo')) return 'zumo';
  if (c.includes('te') || c.includes('infusion')) return 'te';
  if (c.includes('frio') || c.includes('bebida')) return 'frio';
  if (c.includes('bolleria') || c.includes('dulce') || c.includes('tarta')) return 'bolleria';
  return 'otro';
}

/** Foto de un producto: la de su categoría, variando con su id. */
export function fotoProducto(id: number, categoria: string, ancho = 600): string {
  const fotos = FOTOS_POR_TIPO[tipoDeCategoria(categoria)];
  return urlFoto(fotos[Math.abs(id) % fotos.length], ancho);
}
