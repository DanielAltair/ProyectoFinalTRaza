
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Categoria } from '../../../core/models/categoria';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class Categorias {

  @Input() categorias: Categoria[] = [];

  @Input() categoriaSeleccionada: number | null = null;

  @Output() categoriaCambiada = new EventEmitter<number | null>();

  /**
   * Selecciona una categoría o muestra todas.
   */
  seleccionarCategoria(id: number | null): void {
    this.categoriaCambiada.emit(id);
  }
}
