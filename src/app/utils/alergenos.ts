import { OpcionAlergeno } from '../models/filtros-carta';

/**
 * Los 14 alérgenos de declaración obligatoria en la UE, con el id que tienen en la base de datos.
 * La API no tiene un endpoint para listarlos (los productos solo traen el nombre), así que el
 * filtro "sin alérgeno" y el formulario de producto usan esta lista fija.
 */
export const ALERGENOS: OpcionAlergeno[] = [
  { id: 1, nombre: 'Gluten' },
  { id: 2, nombre: 'Crustáceos' },
  { id: 3, nombre: 'Huevo' },
  { id: 4, nombre: 'Pescado' },
  { id: 5, nombre: 'Cacahuetes' },
  { id: 6, nombre: 'Soja' },
  { id: 7, nombre: 'Lácteos' },
  { id: 8, nombre: 'Frutos de cáscara' },
  { id: 9, nombre: 'Apio' },
  { id: 10, nombre: 'Mostaza' },
  { id: 11, nombre: 'Sésamo' },
  { id: 12, nombre: 'Sulfitos' },
  { id: 13, nombre: 'Altramuces' },
  { id: 14, nombre: 'Moluscos' },
];
