
import { Categoria } from './categoria';
import { Alergeno } from './alergeno';

/**
 * Representa un producto de la carta de un establecimiento.
 */
export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  foto: string;
  disponible: boolean;
  categoria: Categoria;
  alergenos: Alergeno[];
}
