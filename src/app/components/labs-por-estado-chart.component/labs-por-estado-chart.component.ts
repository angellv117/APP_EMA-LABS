// labs-por-estado-geo-chart.component.ts

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal
} from '@angular/core';

import {
  GoogleChartsModule,
  ChartType
} from 'angular-google-charts';
import { SkeletonChartComponent } from "src/app/shared/skeletons/skeleton-chart.component/skeleton-chart.component";
import { TitleComponent } from "src/app/shared/title.component/title.component";
import { environment } from "src/environments/environment.development";
import { LabsPorEstado } from 'src/app/interfaces/EMA.interface';

@Component({
  selector: 'app-labs-por-estado-chart',
  standalone: true,
  imports: [GoogleChartsModule, SkeletonChartComponent],
  templateUrl: './labs-por-estado-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LabsPorEstadoGeoChartComponent {

  readonly datos = input<LabsPorEstado[]>([]);
  readonly cargandoLabsPorEstado = input<boolean>();

  showLabsPorEstado = output<boolean>();
  estadoSeleccionado = output<LabsPorEstado>();

  protected readonly chartType = ChartType.GeoChart;


  colors = environment.colors;

  /**
   * Google GeoChart necesita:
   * [ ['Estado', valor] ]
   */
  protected readonly chartData = computed(() => {

    return this.datos().map(item => [
      item.estado,
      item.totalLaboratorios
    ]);

  });

  protected readonly options = {

    region: 'MX',
    resolution: 'provinces',

    displayMode: 'regions',

    width: '100%',
    height: '100%',

    colorAxis: {
      colors: [
        '#dbeafe',
        '#93c5fd',
        '#2563eb',
        '#1e3a8a'
      ]
    },

    datalessRegionColor: '#f3f4f6',

    defaultColor: '#e5e7eb',

    backgroundColor: 'transparent',

    legend: {
      textStyle: {
        color: '#374151',
        fontSize: 12
      }
    },

    tooltip: {
      textStyle: {
        fontSize: 14
      }
    }

  };


  protected onChartSelect(event: any): void {

  const selection = event.selection;

  if (!selection?.length) {
    return;
  }

  const row = selection[0].row;

  if (row === undefined) {
    return;
  }

  const estado = this.datos()[row];

  this.showLabsPorEstado.emit(true);
  this.estadoSeleccionado.emit(estado);
  console.log('Estado seleccionado:', estado);
}
}