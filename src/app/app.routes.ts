import { Routes } from '@angular/router';
import DashboardPageComponent from './dashboard-layout/pages/dashboard-page/dashboard-page.component';
import CalibracionPage from './pages/calibracion.page/calibracion.page';
import LaboratoriosEMAPage from './pages/laboratoriosEMA.page/laboratoriosEMA.page';

export const routes: Routes = [
  {
    path: 'dashboard',
    loadComponent: () => DashboardPageComponent,
    //se ocupa children por que el componente padre tiene un router-outlet
    children: [
      {
        path: 'laboratoriosDeCalibracion',
        loadComponent: () => LaboratoriosEMAPage,
      },
      {
        path: 'laboratoriosDeEnsayo',
        loadComponent: () => LaboratoriosEMAPage,
      },
      {
        path: 'UnidadesDeInspeccion',
        loadComponent: () => LaboratoriosEMAPage,
      },
      {
        path: '**',
        redirectTo: 'laboratoriosDeCalibracion',
      },
    ],

  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
