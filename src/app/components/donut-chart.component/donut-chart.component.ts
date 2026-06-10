// donut-chart.component.ts

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output
} from '@angular/core';

import {
  ApexChart,
  ApexDataLabels,
  ApexLegend,
  ApexNonAxisChartSeries,
  ApexPlotOptions,
  ApexResponsive,
  ApexStates,
  ApexStroke,
  ApexTooltip,
  NgApexchartsModule
} from 'ng-apexcharts';
import { environment } from 'src/environments/environment.development';
import { LabsPorEtiqueta } from 'src/app/interfaces/EMA.interface';

/*
  Modelo de datos
*/


@Component({
  selector: 'app-donut-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  templateUrl: './donut-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class DonutChartComponent {

  /*
    Input principal del componente
  */
  data = input<LabsPorEtiqueta[]>([]);
  protected readonly colors = environment.colors;

  onClick = output<LabsPorEtiqueta>();


  /*
    Labels del gráfico

    Ejemplo:
    ['Temperatura', 'Masa', 'Volumen']
  */
  labels = computed(() =>
    this.data().map(item => item.etiqueta + ' (' + item.totalLaboratorios + ' labs)')
  );

  /*
    Valores numéricos

    Ejemplo:
    [10, 20, 5]
  */
  series = computed<ApexNonAxisChartSeries>(() =>
    this.data().map(item => item.totalLaboratorios)
  );

  /*
    Total de laboratorios
  */
  total = computed(() =>
    this.data().reduce(
      (acc, item) => acc + item.totalLaboratorios,
      0
    )
  );

  /*
    Configuración principal del chart
  */
  chart = computed<ApexChart>(() => ({

    type: 'donut',

    /*
      Altura grande
    */
    height: 650,

    /*
      Fondo blanco
    */
    background: '#ffffff',

    /*
      Click en la gráfica
    */
    events: {
      click: (event, chartContext, config) => {
        const selected = this.data()[config.dataPointIndex];
        if (selected) {
          this.onClick.emit(selected);
        }
      }
    },

    /*
      Toolbar de ApexCharts
    */
    toolbar: {

      show: true,

      /*
        Solo mostrar descarga
      */
      tools: {

        download: true,

        selection: false,
        zoom: false,
        zoomin: false,
        zoomout: false,
        pan: false,
        reset: false
      }
    },

    /*
      Configuración exportación
    */
    export: {

      png: {

        /*
          Nombre archivo
        */
        filename: 'laboratorios-por-area',

        /*
          Calidad HD
        */
        scale: 2
      },

      svg: {
        filename: 'laboratorios-por-area'
      },

      csv: {
        filename: 'laboratorios-por-area'
      }
    },

    /*
      Animaciones suaves
    */
    animations: {
      enabled: true,
      speed: 800
    }

  }));

  /*
    Configuración del donut
  */
  plotOptions = computed<ApexPlotOptions>(() => ({

    pie: {

      /*
        Labels internos
      */
      dataLabels: {

        /*
          Empujar labels hacia adentro
        */
        offset: -22,

        minAngleToShowLabel: 12

      },

      expandOnClick: true,

      donut: {

        /*
          Hacer donut más grueso
          para que entren labels
        */
        size: '58%',

        labels: {

          show: true,

          

          value: {

            fontSize: '30px',

            fontWeight: '800'

          },

          name: {

            fontSize: '16px'

          }

        }

      }

    }

  }));

  /*
    Bordes entre secciones
  */
  stroke = computed<ApexStroke>(() => ({
    width: 2
  }));

  /*
    Efectos hover
  */
  states = computed<ApexStates>(() => ({

    hover: {

      filter: {

        type: 'lighten',

        value: 0.08
      }
    }

  }));

  /*
    Leyenda
  */
  legend = computed<ApexLegend>(() => ({

    /*
      Mejor abajo
    */
    position: 'bottom',

    horizontalAlign: 'center',

    fontSize: '14px',

    itemMargin: {

      horizontal: 12,

      vertical: 8
    }

  }));

  /*
    Tooltip
  */
  tooltip = computed<ApexTooltip>(() => ({

    y: {

      formatter: (value) =>
        `${value} laboratorios`
    }

  }));

  /*
    Labels de porcentaje
  */
  dataLabels = computed<ApexDataLabels>(() => ({

    enabled: true,

    formatter: (val: number) => {

      /*
        Ocultar porcentajes pequeños
        para evitar amontonamiento
      */
      if (val < 4) {
        return '';
      }

      return `${val.toFixed(1)}%`;
    },

    style: {

      fontSize: '13px',

      fontWeight: '600'
    },

    dropShadow: {
      enabled: false
    }

  }));

  /*
    Responsive
  */
  responsive = computed<ApexResponsive[]>(() => [

    {
      breakpoint: 1024,

      options: {

        chart: {
          height: 520
        }
      }
    },

    {
      breakpoint: 768,

      options: {

        chart: {
          height: 420
        },

        legend: {
          position: 'bottom'
        }
      }
    },

    {
      breakpoint: 480,

      options: {

        chart: {
          height: 360
        },

        /*
          Ocultar labels en móvil
        */
        dataLabels: {
          enabled: false
        }
      }
    }

  ]);

}