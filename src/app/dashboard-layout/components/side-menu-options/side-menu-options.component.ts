import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SideMenuOption } from './side-menu-interface';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { UiToggleTsService } from '../../services/ui.toggle.ts.service';

@Component({
  selector: 'side-menu-options',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-menu-options.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SideMenuOptionsComponent {

  ui = inject(UiToggleTsService);


  menuOption: SideMenuOption[] = [
    {
      label: 'Labs De Calibracion',
      route: '/dashboard/laboratoriosDeCalibracion',
      icon: 'fa-solid fa-chart-line',
      subLabel: 'Busca en la EMA labs de calibracion',
    },
    {
      label: 'Labs De Ensayos',
      route: '/dashboard/laboratoriosDeEnsayo',
      icon: 'fa-solid fa-chart-line',
      subLabel: 'Busca en la EMA labs de ensayos',
    },
    {
      label: 'Unidades de inspección',
      route: '/dashboard/UnidadesDeInspeccion',
      icon: 'fa-solid fa-chart-line',
      subLabel: 'Busca en la EMA unidades de inspección',
    }
  ];
}
