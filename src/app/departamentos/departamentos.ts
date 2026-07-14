import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { DepartamentoService, Departamento } from '../services/departamento.service';
import { Sidebar } from '../sidebar/sidebar';

@Component({
  selector: 'app-departamentos',
  imports: [FormsModule, Sidebar],
  templateUrl: './departamentos.html',
  styleUrl: './departamentos.css',
})
export class Departamentos implements OnInit {
  get usuario() { return this.auth.usuarioActual; }

  lista = signal<Departamento[]>([]);
  form: Departamento = { nombre: '', descripcion: '', responsable: '' };
  editando = signal(false);
  mensaje = signal('');
  error = signal('');

  constructor(
    private auth: AuthService,
    private dao: DepartamentoService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    if (!this.auth.usuarioActual()) {
      this.router.navigate(['/']);
      return;
    }
    this.cargar();
  }

  cargar(): void {
    this.dao.listar().subscribe((d) => this.lista.set(d));
  }

  guardar(): void {
    this.error.set('');
    if (this.editando() && this.form.idDepartamento) {
      this.dao.actualizar(this.form.idDepartamento, this.form).subscribe(() => {
        this.mensaje.set('Departamento actualizado');
        this.limpiar();
        this.cargar();
      });
    } else {
      this.dao.crear(this.form).subscribe(() => {
        this.mensaje.set('Departamento creado');
        this.limpiar();
        this.cargar();
      });
    }
  }

  editar(d: Departamento): void {
    this.form = { ...d };
    this.editando.set(true);
    this.mensaje.set('');
    this.error.set('');
  }

  eliminar(d: Departamento): void {
    if (!d.idDepartamento) return;
    if (!confirm(`¿Eliminar el departamento "${d.nombre}"?`)) return;
    this.error.set('');
    this.dao.eliminar(d.idDepartamento).subscribe({
      next: () => { this.mensaje.set('Departamento eliminado'); this.cargar(); },
      error: (e) => this.error.set(e.error || 'No se pudo eliminar el departamento.'),
    });
  }

  limpiar(): void {
    this.form = { nombre: '', descripcion: '', responsable: '' };
    this.editando.set(false);
  }

  salir(): void {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
