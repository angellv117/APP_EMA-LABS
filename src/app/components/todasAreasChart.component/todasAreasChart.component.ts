import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { DonutChartComponent } from "../donut-chart.component/donut-chart.component";
import { SkeletonChartComponent } from "src/app/shared/skeletons/skeleton-chart.component/skeleton-chart.component";
import { TitleComponent } from "src/app/shared/title.component/title.component";
import { ChartSwitchComponent } from "src/app/shared/chart-switch.component/chart-switch.component";
import { HistogramChartComponent } from "../histogram-chart.component/histogram-chart.component";
import { LabsPorEtiqueta } from "src/app/interfaces/EMA.interface";
import { ModalComponent } from "src/app/shared/modal.component/modal.component";
import { LabsPorAreaTableComponent } from '../labs-por-area-table.component/labs-por-area-table.component';

@Component({
  selector: 'app-todas-areas-chart',
  imports: [DonutChartComponent, SkeletonChartComponent, TitleComponent, ChartSwitchComponent, HistogramChartComponent, ModalComponent, LabsPorAreaTableComponent],
  templateUrl: './todasAreasChart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodasAreasChartComponent {
  cargandoLabsPorArea = input<boolean>(false);
  labsPorArea = input<any[]>([]);
  showRama = input<boolean>(false);

  tipoGrafico = signal<string>('histogram');

  labSeleccionado = signal<LabsPorEtiqueta | null>(null);
  modalOpen = signal<boolean>(false);
  
  onLabSeleccionado(lab: LabsPorEtiqueta) {
    this.labSeleccionado.set(lab);
    this.modalOpen.set(true);
  }
}
