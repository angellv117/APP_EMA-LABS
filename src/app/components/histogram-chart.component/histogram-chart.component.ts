import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output
} from '@angular/core';

import { environment } from '@environments/environment.development';

import {
  ApexAxisChartSeries,
  ApexChart,
  ApexDataLabels,
  ApexGrid,
  ApexPlotOptions,
  ApexTooltip,
  ApexXAxis,
  ApexYAxis,
  NgApexchartsModule
} from 'ng-apexcharts';

import { LabsPorEtiqueta } from 'src/app/interfaces/EMA.interface';

@Component({
  selector: 'app-histogram-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './histogram-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HistogramChartComponent {

  /*
    Número máximo de barras por histograma
  */
  private readonly ITEMS_PER_CHART = 15;

  /*
    Input
  */
  readonly data = input<LabsPorEtiqueta[]>([]);

  /*
    Output
  */
  readonly onClick = output<LabsPorEtiqueta>();

  /*
    Colores globales
  */
  protected readonly colors = environment.colors;

  /*
    Divide los datos en grupos
  */
  protected readonly chartGroups = computed(() => {

    const data = this.data();

    const groups: LabsPorEtiqueta[][] = [];

    for (
      let i = 0;
      i < data.length;
      i += this.ITEMS_PER_CHART
    ) {

      groups.push(
        data.slice(
          i,
          i + this.ITEMS_PER_CHART
        )
      );

    }

    return groups;

  });

  /*
    Series para un grupo
  */
  protected getSeries(
    group: LabsPorEtiqueta[]
  ): ApexAxisChartSeries {

    return [
      {
        name: 'Laboratorios',

        data: group.map(item => ({
          x: item.etiqueta,
          y: item.totalLaboratorios
        }))
      }
    ];

  }

  /*
    Click en barra
  */
  protected onBarClick(
    group: LabsPorEtiqueta[],
    index: number
  ): void {

    if (index < 0) {
      return;
    }

    const selectedItem = group[index];

    if (!selectedItem) {
      return;
    }

    this.onClick.emit(selectedItem);

  }

  /*
    Configuración chart
  */
  protected getChart(
    group: LabsPorEtiqueta[]
  ): ApexChart {

    return {

      type: 'bar',

      height: 420,

      events: {

        dataPointSelection: (
          event,
          chartContext,
          config
        ) => {

          this.onBarClick(
            group,
            config.dataPointIndex
          );

        }

      },

      toolbar: {

        show: true,

        tools: {

          download: true,
          zoom: false,
          zoomin: false,
          zoomout: false,
          pan: false,
          reset: false,
          selection: false

        }

      },

      animations: {

        enabled: true,

        speed: 700

      }

    };

  }

  /*
    Barras
  */
  protected readonly plotOptions = computed<ApexPlotOptions>(() => ({

    bar: {

      borderRadius: 10,

      columnWidth: '55%',

      distributed: true,

      dataLabels: {

        position: 'top'

      }

    }

  }));

  /*
    Labels
  */
  protected readonly dataLabels = computed<ApexDataLabels>(() => ({

    enabled: true,

    offsetY: -18,

    formatter: (value: number) => `${value}`,

    style: {

      fontSize: '12px',

      fontWeight: '600',

      colors: ['#374151']

    }

  }));

  /*
    Eje X
  */
  protected readonly xaxis = computed<ApexXAxis>(() => ({

    labels: {

      rotate: -45,

      style: {

        fontSize: '12px'

      }

    }

  }));

  /*
    Eje Y
  */
  protected readonly yaxis = computed<ApexYAxis>(() => ({

    labels: {

      style: {

        fontSize: '12px'

      }

    }

  }));

  /*
    Grid
  */
  protected readonly grid = computed<ApexGrid>(() => ({

    borderColor: '#e5e7eb',

    strokeDashArray: 4

  }));

  /*
    Tooltip
  */
  protected readonly tooltip = computed<ApexTooltip>(() => ({

    y: {

      formatter: (value: number) =>
        `${value} laboratorios`

    }

  }));

}