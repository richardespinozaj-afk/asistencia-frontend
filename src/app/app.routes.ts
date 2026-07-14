import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboard } from './dashboard/dashboard';
import { Departamentos } from './departamentos/departamentos';

export const routes: Routes = [
  { path: '', component: Login },
  { path: 'dashboard', component: Dashboard },
  { path: 'departamentos', component: Departamentos },
  { path: '**', redirectTo: '' },
];
