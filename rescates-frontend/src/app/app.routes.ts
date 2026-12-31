import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { PrestamoForm } from './components/prestamo-form/prestamo-form';
import { PrestamoList } from './components/prestamo-list/prestamo-list';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    title: 'Inicio | Sistema de Rescate Animal',
  },
  {
    path: 'rescates',
    component: PrestamoList,
    title: 'Rescates | Sistema de Rescate Animal',
  },
  {
    path: 'reportar',
    component: PrestamoForm,
    title: 'Reportar Rescate | Sistema de Rescate Animal',
  },
  {
    path: 'editar/:id',
    component: PrestamoForm,
    title: 'Editar Rescate | Sistema de Rescate Animal',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
