
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { RouterLink } from '@angular/router';

/**
 * Representa un establecimiento del dueño.
 */
interface Establecimiento {
  id: number;
  nombre: string;
  direccion: string;
  categoria: string;
  horaApertura: string;
  horaCierre: string;
  promocion: string;
  imagenUrl: string;
}

@Component({
  selector: 'app-establecimientos',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink
  ],
  templateUrl: './establecimientos.html',
  styleUrl: './establecimientos.css'
})
export class Establecimientos {

  private formBuilder = inject(FormBuilder);

  // Control del formulario
  formulario = this.formBuilder.group({
    nombre: ['', Validators.required],
    direccion: ['', Validators.required],
    categoria: ['', Validators.required],
    horaApertura: ['', Validators.required],
    horaCierre: ['', Validators.required],
    promocion: [''],
    imagenUrl: ['']
  });

  // Establecimientos ficticios iniciales
  establecimientos: Establecimiento[] = [
    {
      id: 1,
      nombre: 'La Esquina de T-Raza',
      direccion: 'Calle de la Feria, Sevilla',
      categoria: 'Tapas',
      horaApertura: '12:30',
      horaCierre: '00:00',
      promocion: '2x1 en tapas',
      imagenUrl: ''
    },
    {
      id: 2,
      nombre: 'Bodega El Toldo',
      direccion: 'Alameda de Hércules 14, Sevilla',
      categoria: 'Cocina Tradicional',
      horaApertura: '13:00',
      horaCierre: '23:30',
      promocion: '20% de descuento',
      imagenUrl: ''
    }
  ];

  // Control de la interfaz
  mostrarFormulario = false;
  editando = false;
  mensaje = '';
  esExito = false;

  // Identificador del establecimiento que se está editando
  private idEditando: number | null = null;

  // Identificador para los nuevos establecimientos
  private siguienteId = 3;

  /**
   * Abre el formulario para crear un establecimiento.
   */
  abrirFormulario(): void {
    this.cancelarEdicion();
    this.mostrarFormulario = true;
    this.mensaje = '';
  }

  /**
   * Guarda un establecimiento nuevo o actualiza uno existente.
   */
  guardarEstablecimiento(): void {
    this.mensaje = '';

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();
      this.mensaje = 'Completa todos los campos obligatorios.';
      this.esExito = false;
      return;
    }

    const datos = this.formulario.getRawValue();

    // Comprobar que las horas sean diferentes
    if (datos.horaApertura === datos.horaCierre) {
      this.mensaje = 'La hora de apertura y cierre no pueden ser iguales.';
      this.esExito = false;
      return;
    }

    const establecimiento: Omit<Establecimiento, 'id'> = {
      nombre: datos.nombre?.trim() ?? '',
      direccion: datos.direccion?.trim() ?? '',
      categoria: datos.categoria ?? '',
      horaApertura: datos.horaApertura ?? '',
      horaCierre: datos.horaCierre ?? '',
      promocion: datos.promocion?.trim() ?? '',
      imagenUrl: datos.imagenUrl?.trim() ?? ''
    };

    if (this.editando && this.idEditando !== null) {

      // Actualizar establecimiento existente
      this.establecimientos = this.establecimientos.map(local =>
        local.id === this.idEditando
          ? { id: local.id, ...establecimiento }
          : local
      );

      this.mensaje = 'Establecimiento actualizado correctamente.';

    } else {

      // Crear establecimiento nuevo
      const nuevoEstablecimiento: Establecimiento = {
        id: this.siguienteId++,
        ...establecimiento
      };

      this.establecimientos.push(nuevoEstablecimiento);

      this.mensaje = 'Establecimiento creado correctamente.';
    }

    this.esExito = true;
    this.formulario.reset();
    this.editando = false;
    this.idEditando = null;
    this.mostrarFormulario = false;
  }

  /**
   * Carga los datos de un establecimiento en el formulario.
   */
  editarEstablecimiento(local: Establecimiento): void {
    this.editando = true;
    this.idEditando = local.id;
    this.mostrarFormulario = true;
    this.mensaje = '';

    this.formulario.patchValue({
      nombre: local.nombre,
      direccion: local.direccion,
      categoria: local.categoria,
      horaApertura: local.horaApertura,
      horaCierre: local.horaCierre,
      promocion: local.promocion,
      imagenUrl: local.imagenUrl
    });
  }

  /**
   * Cancela la edición o creación y limpia el formulario.
   */
  cancelarEdicion(): void {
    this.formulario.reset();
    this.editando = false;
    this.idEditando = null;
    this.mostrarFormulario = false;
    this.mensaje = '';
  }

  /**
   * Guarda el establecimiento seleccionado para gestionar su carta.
   */
  seleccionarEstablecimiento(local: Establecimiento): void {
    sessionStorage.setItem('traza_local_actual', local.nombre);
    sessionStorage.setItem('traza_local_id', String(local.id));
  }
}
