import { ChangeDetectionStrategy, Component, computed, input, OnInit, signal } from '@angular/core';
import { LabsPorEstadoGeoChartComponent } from "../labs-por-estado-chart.component/labs-por-estado-chart.component";
import { LabsPorEstado } from 'src/app/interfaces/EMA.interface';
import { SkeletonMapComponenet } from "src/app/shared/skeletons/skeleton-map.componenet/skeleton-map.componenet";
import { TitleComponent } from "src/app/shared/title.component/title.component";
import { LabsPorEstadoTableComponent } from "../labs-por-estado-table.component/labs-por-estado-table.component";
import { TableEstadoLasbComponent } from "./components/table-estadoLasb.component/table-estadoLasb.component";

@Component({
  selector: 'app-todas-areas-map',
  imports: [LabsPorEstadoGeoChartComponent, SkeletonMapComponenet, TitleComponent, LabsPorEstadoTableComponent, TableEstadoLasbComponent],
  templateUrl: './todasAreasMap.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodasAreasMapComponent{
  cargandoLabsPorEstado = input<boolean>(false);
  labsPorEstado = input<LabsPorEstado[]>([]);
  showLabsPorEstado = signal<boolean>(false);
  estadoSeleccionado = signal<LabsPorEstado | null>(null);

  showRama = input<boolean>(false);


  total = computed<number>(() => {
    return this.labsPorEstado().reduce((acc, curr) => acc + curr.totalLaboratorios, 0);
  });

  labsPorEstadoDF = computed<LabsPorEstado[]>(() => {
    if (this.labsPorEstado()) {
      const labsDFMap = this.labsPorEstado().map(lab => lab.estado === "Ciudad de México" ? { estado: "Distrito Federal", totalLaboratorios: lab.totalLaboratorios, laboratorio: lab.laboratorio } : lab);
      return labsDFMap;
    }
    return [];
  });


}
