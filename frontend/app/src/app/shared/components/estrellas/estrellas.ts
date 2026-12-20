
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-estrellas',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './estrellas.html',
  styleUrl: './estrellas.css'
})
export class Estrellas {

  /** Puntuación que se quiere mostrar o modificar. */
  @Input() puntuacion = 0;

  /** Indica si se pueden seleccionar estrellas. */
  @Input() editable = false;

  /** Emite la nueva puntuación seleccionada. */
  @Output() puntuacionCambiada = new EventEmitter<number>();

  /**
   * Devuelve si una estrella debe aparecer rellena.
   */
  estaRellena(numero: number): boolean {
    return numero <= this.puntuacion;
  }

  /**
   * Selecciona una puntuación entre 1 y 5.
   */
  seleccionar(numero: number): void {
    if (!this.editable) {
      return;
    }

    this.puntuacion = numero;
    this.puntuacionCambiada.emit(numero);
  }
}
