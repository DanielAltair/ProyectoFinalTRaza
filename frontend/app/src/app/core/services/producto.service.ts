
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Producto } from '../models/producto';

/**
 * Servicio para gestionar los productos de un establecimiento.
 */
@Injectable({
  providedIn: 'root'
})
export class ProductoService {

  private readonly apiUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene los productos de un establecimiento.
   */
  obtenerPorEstablecimiento(idEstablecimiento: number): Observable<Producto[]> {
    return this.http.get<Producto[]>(
      `${this.apiUrl}/establecimientos/${idEstablecimiento}/productos`
    );
  }

  /**
   * Crea un producto en un establecimiento.
   */
  crear(idEstablecimiento: number, producto: Omit<Producto, 'id'>): Observable<Producto> {
    return this.http.post<Producto>(
      `${this.apiUrl}/establecimientos/${idEstablecimiento}/productos`,
      producto
    );
  }

  /**
   * Actualiza un producto.
   */
  actualizar(idProducto: number, producto: Producto): Observable<Producto> {
    return this.http.put<Producto>(
      `${this.apiUrl}/productos/${idProducto}`,
      producto
    );
  }

  /**
   * Elimina un producto.
   */
  eliminar(idProducto: number): Observable<void> {
    return this.http.delete<void>(
      `${this.apiUrl}/productos/${idProducto}`
    );
  }
}
