import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import {
  DashboardService,
  DashboardAdmin,
  DashboardEmpleado,
  PermisoDTO,
} from '../services/dashboard.service';
import { Sidebar } from '../sidebar/sidebar';
import { Grafico } from '../grafico/grafico';

@Component({
  selector: 'app-dashboard',
  imports: [Sidebar, Grafico],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  get usuario() { return this.auth.usuarioActual; }
  esEmpleado = signal(false);
  admin = signal<DashboardAdmin | null>(null);
  empleado = signal<DashboardEmpleado | null>(null);

  // ── Datos para los gráficos ──
  asistenciaLabels = ['Presentes', 'Tardanzas', 'Faltas'];
  asistenciaColores = ['#16a34a', '#d97706', '#dc2626'];
  permisosTipo = { labels: [] as string[], data: [] as number[], colores: [] as string[] };

  constructor(
    private auth: AuthService,
    private dash: DashboardService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const u = this.auth.usuarioActual();
    if (!u) {
      this.router.navigate(['/']);
      return;
    }
    if (u.rol === 'Empleado') {
      this.esEmpleado.set(true);
      this.dash.getEmpleado(u.idUsuario).subscribe((d) => this.empleado.set(d));
    } else {
      this.dash.getAdmin().subscribe((d) => {
        this.admin.set(d);
        this.calcularPermisosPorTipo(d.permisosPendientes);
      });
    }
  }

  // Datos del gráfico de asistencia (admin)
  get asistenciaData(): number[] {
    const a = this.admin();
    return a ? [a.presentes, a.tardanzas, a.faltas] : [];
  }

  // Datos del gráfico de asistencia (empleado)
  get miAsistenciaData(): number[] {
    const e = this.empleado();
    return e ? [e.misPresentes, e.misTardanzas, e.misFaltas] : [];
  }

  // Agrupa los permisos pendientes por tipo para el gráfico
  private calcularPermisosPorTipo(permisos: PermisoDTO[]): void {
    const conteo: Record<string, number> = {};
    for (const p of permisos) {
      conteo[p.tipoPermiso] = (conteo[p.tipoPermiso] ?? 0) + 1;
    }
    const mapaColor: Record<string, string> = {
      VACACIONES: '#2563eb',
      MEDICO: '#9333ea',
      PERSONAL: '#db2777',
      OTRO: '#64748b',
    };
    const labels = Object.keys(conteo);
    this.permisosTipo = {
      labels,
      data: labels.map((l) => conteo[l]),
      colores: labels.map((l) => mapaColor[l] ?? '#94a3b8'),
    };
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
