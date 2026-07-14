import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Departamento {
  idDepartamento?: number;
  nombre: string;
  descripcion: string;
  responsable: string;
}

@Injectable({ providedIn: 'root' })
export class DepartamentoService {
  private apiUrl = 'http://localhost:8081/api/departamentos';

  constructor(private http: HttpClient) {}

  listar(): Observable<Departamento[]> {
    return this.http.get<Departamento[]>(this.apiUrl);
  }

  crear(d: Departamento): Observable<Departamento> {
    return this.http.post<Departamento>(this.apiUrl, d);
  }

  actualizar(id: number, d: Departamento): Observable<Departamento> {
    return this.http.put<Departamento>(`${this.apiUrl}/${id}`, d);
  }

  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }
}
