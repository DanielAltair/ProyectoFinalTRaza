
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Alergeno } from '../models/alergeno';

/**
 * Servicio para consultar los alérgenos oficiales.
 */
@Injectable({
  providedIn: 'root'
})
export class AlergenoService {

  private readonly apiUrl = 'http://localhost:8080/api/alergenos';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene todos los alérgenos.
   */
  obtenerTodos(): Observable<Alergeno[]> {
    return this.http.get<Alergeno[]>(this.apiUrl);
  }
}
