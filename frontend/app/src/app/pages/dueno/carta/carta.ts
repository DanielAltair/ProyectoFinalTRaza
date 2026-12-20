
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { Categorias } from '../../../shared/components/categorias/categorias';

interface Formato {
  nombre: string;
  precio: number;
  gramos: number;
}

interface Plato {
  id: number;
  nombre: string;
  categoria: string;
  disponible: boolean;
  alergenos: string[];
  formatos: Formato[];
  imagenUrl: string;
}

interface FormatoFormulario {
  gramos: number | null;
  precio: number | null;
}

interface FormularioPlato {
  nombre: string;
  categoria: string;
  disponible: boolean;
  alergenos: string[];
  imagenUrl: string;
  formatos: {
    tapa: FormatoFormulario;
    media: FormatoFormulario;
    racion: FormatoFormulario;
  };
}

@Component({
  selector: 'app-carta',
  standalone: true,
  imports: [
    FormsModule,
    DecimalPipe,
    RouterLink,
    Categorias
  ],
  templateUrl: './carta.html',
  styleUrl: './carta.css'
})
export class Carta implements OnInit {

  private router = inject(Router);

  nombreLocal = 'Mi establecimiento';

  categorias = [
    { id: 1, nombre: 'Entrantes' },
    { id: 2, nombre: 'Carnes' },
    { id: 3, nombre: 'Pescados' },
    { id: 4, nombre: 'Postres' },
    { id: 5, nombre: 'Bebidas' }
  ];

  categoriaActiva: number | null = null;

  tiposFormato = [
    { id: 'tapa' as const, etiqueta: 'Tapa' },
    { id: 'media' as const, etiqueta: 'Media' },
    { id: 'racion' as const, etiqueta: 'Ración' }
  ];

  listaAlergenos = [
    { valor: 'gluten', nombre: 'Gluten' },
    { valor: 'lacteos', nombre: 'Lácteos' },
    { valor: 'huevo', nombre: 'Huevo' },
    { valor: 'pescado', nombre: 'Pescado' },
    { valor: 'frutos-secos', nombre: 'Frutos secos' },
    { valor: 'sulfitos', nombre: 'Sulfitos' }
  ];

  platos: Plato[] = [
    {
      id: 1,
      nombre: 'Solomillo al Pedro Ximénez',
      categoria: 'Carnes',
      disponible: true,
      alergenos: ['Gluten', 'Lácteos', 'Sulfitos'],
      imagenUrl: '',
      formatos: [
        { nombre: 'Tapa', precio: 4.50, gramos: 120 },
        { nombre: 'Media', precio: 8.00, gramos: 200 },
        { nombre: 'Ración', precio: 12.50, gramos: 280 }
      ]
    },
    {
      id: 2,
      nombre: 'Carrillada al Vino Tinto',
      categoria: 'Carnes',
      disponible: false,
      alergenos: ['Gluten', 'Sulfitos'],
      imagenUrl: '',
      formatos: [
        { nombre: 'Tapa', precio: 4.50, gramos: 130 },
        { nombre: 'Media', precio: 8.50, gramos: 220 },
        { nombre: 'Ración', precio: 13.00, gramos: 300 }
      ]
    }
  ];

  formulario: FormularioPlato = this.formularioVacio();

  editando = false;
  idEditando: number | null = null;
  mensaje = '';
  esExito = false;

  private siguienteId = 3;

  ngOnInit(): void {
    const localGuardado = sessionStorage.getItem('traza_local_actual');

    if (!localGuardado) {
      this.router.navigate(['/dueno/establecimientos']);
      return;
    }

    this.nombreLocal = localGuardado;
  }

  /**
   * Devuelve un formulario vacío.
   */
  private formularioVacio(): FormularioPlato {
    return {
      nombre: '',
      categoria: '',
      disponible: true,
      alergenos: [],
      imagenUrl: '',
      formatos: {
        tapa: { gramos: null, precio: null },
        media: { gramos: null, precio: null },
        racion: { gramos: null, precio: null }
      }
    };
  }

  /**
   * Devuelve los platos correspondientes al filtro seleccionado.
   */
  get platosFiltrados(): Plato[] {
    if (this.categoriaActiva === null) {
      return this.platos;
    }

    const categoria = this.categorias.find(
      c => c.id === this.categoriaActiva
    );

    return this.platos.filter(
      plato => plato.categoria === categoria?.nombre
    );
  }

  /**
   * Aplica el filtro por categoría.
   */
  aplicarFiltro(categoriaId: number | null): void {
    this.categoriaActiva = categoriaId;
  }

  /**
   * Cambia la disponibilidad de un plato.
   */
  alternarDisponibilidad(plato: Plato): void {
    plato.disponible = !plato.disponible;
  }

  /**
   * Añade o elimina un alérgeno del formulario.
   */
  alternarAlergeno(nombre: string, evento: Event): void {
    const marcado = (evento.target as HTMLInputElement).checked;

    if (marcado && !this.formulario.alergenos.includes(nombre)) {
      this.formulario.alergenos.push(nombre);
    } else if (!marcado) {
      this.formulario.alergenos =
        this.formulario.alergenos.filter(a => a !== nombre);
    }
  }

  /**
   * Carga un plato en el formulario para editarlo.
   */
  editarPlato(plato: Plato): void {
    this.editando = true;
    this.idEditando = plato.id;
    this.mensaje = '';

    this.formulario = {
      nombre: plato.nombre,
      categoria: plato.categoria,
      disponible: plato.disponible,
      alergenos: [...plato.alergenos],
      imagenUrl: plato.imagenUrl,
      formatos: {
        tapa: this.copiarFormato(plato, 'Tapa'),
        media: this.copiarFormato(plato, 'Media'),
        racion: this.copiarFormato(plato, 'Ración')
      }
    };

    document.getElementById('nuevo-plato')?.scrollIntoView({
      behavior: 'smooth'
    });
  }

  /**
   * Copia los datos de un formato del plato al formulario.
   */
  private copiarFormato(
    plato: Plato,
    nombre: string
  ): FormatoFormulario {
    const formato = plato.formatos.find(f => f.nombre === nombre);

    return {
      gramos: formato?.gramos ?? null,
      precio: formato?.precio ?? null
    };
  }

  /**
   * Valida y guarda un plato nuevo o editado.
   */
  guardarPlato(): void {
    this.mensaje = '';

    const nombre = this.formulario.nombre.trim();

    if (!nombre) {
      this.mostrarAviso('Escribe el nombre del plato.');
      return;
    }

    if (!this.formulario.categoria) {
      this.mostrarAviso('Selecciona una categoría para el plato.');
      return;
    }

    const formatosActivos: Formato[] = [];

    for (const tipo of this.tiposFormato) {
      const datos = this.formulario.formatos[tipo.id];

      const gramos = Number(datos.gramos ?? 0);
      const precio = Number(datos.precio ?? 0);

      if (gramos < 0 || precio < 0) {
        this.mostrarAviso(
          `Los gramos y el precio de ${tipo.etiqueta} no pueden ser negativos.`
        );
        return;
      }

      if (precio > 0) {
        formatosActivos.push({
          nombre: tipo.etiqueta,
          precio,
          gramos
        });
      }
    }

    if (formatosActivos.length === 0) {
      this.mostrarAviso(
        'Introduce al menos un formato con un precio mayor que 0.'
      );
      return;
    }

    const platoGuardado: Plato = {
      id: this.idEditando ?? this.siguienteId++,
      nombre,
      categoria: this.formulario.categoria,
      disponible: this.formulario.disponible,
      alergenos: [...this.formulario.alergenos],
      imagenUrl: this.formulario.imagenUrl.trim(),
      formatos: formatosActivos
    };

    if (this.editando && this.idEditando !== null) {
      this.platos = this.platos.map(plato =>
        plato.id === this.idEditando ? platoGuardado : plato
      );

      this.mensaje = `«${nombre}» actualizado en la carta.`;
    } else {
      this.platos = [platoGuardado, ...this.platos];

      this.mensaje = `«${nombre}» añadido a la carta.`;
    }

    this.esExito = true;
    this.cancelarEdicion(false);
  }

  /**
   * Muestra un mensaje de validación.
   */
  private mostrarAviso(mensaje: string): void {
    this.mensaje = mensaje;
    this.esExito = false;
  }

  /**
   * Limpia el formulario y cancela la edición.
   */
  cancelarEdicion(limpiarMensaje = true): void {
    this.formulario = this.formularioVacio();
    this.editando = false;
    this.idEditando = null;

    if (limpiarMensaje) {
      this.mensaje = '';
    }
  }
}
