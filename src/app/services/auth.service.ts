import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

// Datos del usuario que devuelve el backend tras el login
export interface UsuarioDTO {
  idUsuario: number;
  nombreCompleto: string;
  rol: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = 'http://localhost:8081/api/auth';

  // Guarda el usuario logueado en memoria (signal). null = nadie ha entrado.
  usuarioActual = signal<UsuarioDTO | null>(null);

  constructor(private http: HttpClient) {}

  login(usuario: string, password: string): Observable<UsuarioDTO> {
    return this.http
      .post<UsuarioDTO>(`${this.apiUrl}/login`, { usuario, password })
      .pipe(tap((u) => this.usuarioActual.set(u)));
  }

  logout(): void {
    this.usuarioActual.set(null);
  }
}
