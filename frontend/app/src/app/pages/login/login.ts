
import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  private formBuilder = inject(FormBuilder);
  private router = inject(Router);

  mensajeError = '';

  formulario = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  iniciarSesion(): void {
    this.mensajeError = '';

    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched();

      if (this.formulario.controls.email.invalid) {
        this.mensajeError =
          'Introduce un correo electrónico válido (ej. dueno@traza.es).';
        return;
      }

      if (this.formulario.controls.password.invalid) {
        this.mensajeError =
          'La contraseña debe tener al menos 4 caracteres.';
        return;
      }
    }

    const correo = this.formulario.controls.email.value?.trim() ?? '';
    const password = this.formulario.controls.password.value?.trim() ?? '';

    if (!correo || !password) {
      return;
    }

    // Guardar correo como hacía el JavaScript antiguo.
    sessionStorage.setItem('traza_usuario', correo);

    // Navegar a establecimientos mediante Angular.
    this.router.navigate(['/dueno/establecimientos']);
  }
}
