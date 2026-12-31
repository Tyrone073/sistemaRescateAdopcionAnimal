import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { RescatesForm } from './components/rescates-form/rescates-form';
import { RescatesList } from './components/rescates-list/rescates-list';

export const routes: Routes = [
  {
    path: '',
    component: Dashboard,
    title: 'Inicio | Sistema de Rescate Animal',
  },
  {
    path: 'rescates',
    component: RescatesList,
    title: 'Rescates | Sistema de Rescate Animal',
  },
  {
    path: 'reportar',
    component: RescatesForm,
    title: 'Reportar Rescate | Sistema de Rescate Animal',
  },
  {
    path: 'editar/:id',
    component: RescatesForm,
    title: 'Editar Rescate | Sistema de Rescate Animal',
  },
  {
    path: '**',
    redirectTo: '',
  },
];
