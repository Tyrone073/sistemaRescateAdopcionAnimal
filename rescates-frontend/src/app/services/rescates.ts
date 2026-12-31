import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Rescate } from '../models/rescate.model';

@Service()
export class Rescates {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  listarTodos(): Observable<Rescate[]> {
    return this.http.get<Rescate[]>(this.apiUrl);
  }

  obtenerPorId(id: number): Observable<Rescate> {
    return this.http.get<Rescate>(`${this.apiUrl}/${id}`);
  }

  crear(rescate: Rescate): Observable<Rescate> {
    return this.http.post<Rescate>(this.apiUrl, rescate);
  }

  actualizar(id: number, rescate: Rescate): Observable<Rescate> {
    return this.http.put<Rescate>(`${this.apiUrl}/${id}`, rescate);
  }

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
