import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interfaces que reflejan el JSON que envía el backend
export interface AsistenciaDTO {
  nombreEmpleado: string;
  fecha: string;
  estado: string;
  horaEntrada: string | null;
}

export interface PermisoDTO {
  nombreEmpleado: string;
  tipoPermiso: string;
  fechaInicio: string;
  fechaFin: string;
  estado: string;
}

export interface DashboardAdmin {
  totalEmpleados: number;
  presentes: number;
  tardanzas: number;
  faltas: number;
  asistenciaHoy: AsistenciaDTO[];
  permisosPendientes: PermisoDTO[];
}

export interface DashboardEmpleado {
  misPresentes: number;
  misTardanzas: number;
  misFaltas: number;
  misAsistencias: AsistenciaDTO[];
  misPermisos: PermisoDTO[];
}

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private apiUrl = 'http://localhost:8081/api/dashboard';

  constructor(private http: HttpClient) {}

  getAdmin(): Observable<DashboardAdmin> {
    return this.http.get<DashboardAdmin>(`${this.apiUrl}/admin`);
  }

  getEmpleado(idUsuario: number): Observable<DashboardEmpleado> {
    return this.http.get<DashboardEmpleado>(`${this.apiUrl}/empleado/${idUsuario}`);
  }
}
