import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  private auth = inject(AuthService);
  private router = inject(Router);

  usuario = this.auth.usuarioActual;

  esAdmin(): boolean { return this.usuario()?.rol === 'Administrador'; }
  esSupervisor(): boolean { return this.usuario()?.rol === 'Supervisor'; }
  esEmpleado(): boolean { return this.usuario()?.rol === 'Empleado'; }

  inicial(): string {
    const n = this.usuario()?.nombreCompleto ?? '';
    return n ? n.charAt(0).toUpperCase() : '?';
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
