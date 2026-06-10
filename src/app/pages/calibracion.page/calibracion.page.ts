import { ChangeDetectionStrategy, Component, effect, inject, input, OnInit, signal } from '@angular/core';
import { AreasEma, LabsPorEstado, LabsPorEstadoYArea, LabsPorEstadoYRama, LabsPorEtiqueta } from 'src/app/interfaces/EMA.interface';
import { EMAService } from 'src/app/services/EMA.service';
import { AreaSelectComponent } from 'src/app/components/area-select.component/area-select.component';
import { CargandoComponent } from "src/app/shared/cargando/cargando.component";
import { TodasAreasChartComponent } from "src/app/components/todasAreasChart.component/todasAreasChart.component";
import { TodasAreasMapComponent } from "src/app/components/todasAreasMap.component/todasAreasMap.component";
import { LabsPorAreaTableComponent } from "src/app/components/labs-por-area-table.component/labs-por-area-table.component";
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { TitleComponent } from "src/app/shared/title.component/title.component";
import { StatCardComponent } from "src/app/components/stat-card.component/stat-card.component";

@Component({
  selector: 'app-calibracion',
  imports: [AreaSelectComponent, CargandoComponent, TodasAreasMapComponent, TodasAreasChartComponent, LabsPorAreaTableComponent, NgxSkeletonLoaderModule, TitleComponent, StatCardComponent],
  templateUrl: './calibracion.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class CalibracionPage {


  private emaService = inject(EMAService);
  labSeleccionado = input<string>('calibracion');

  //banderas de carga
  cargandoAreas = signal(false);
  cargandoLabsPorEstadoYArea = signal(false);
  cargandoRamas = signal(false)
  cargandoTotales = signal(false)
  descargandoReporte = signal(false);




  //señales de datos
  areasEma = signal<AreasEma[]>([{ area: 'Todos' }]);
  areaSeleccionada = signal('Todos');
  labsPorEstadoYRama = signal<LabsPorEstadoYRama>({} as LabsPorEstadoYRama)
  labsPorEstadoYArea = signal<LabsPorEstadoYArea>({} as LabsPorEstadoYArea)


  

  totalLabs = signal(0);
  totalAcreditaciones = signal(0);
  totalAreas = signal(0);


  ngOnInit(): void {
    this.loadAllAreas();
    //this.labosratoriosPorEstadoYArea();
  }



  //se usa efet para monitorear el cambio de la variable
  private readonly areaEffect = effect(() => {
    const area = this.areaSeleccionada();
    this.cargandoRamas.set(true)
    if (area !== 'Todos') {
      this.ramaYEstado();
      return;
    }
    this.labosratoriosPorEstadoYArea();
  });

  loadAllAreas() {
    this.cargandoAreas.set(true);

    this.emaService.searchAllAreasEma(this.labSeleccionado())
      .then((data) => {
        this.areasEma.update(areas => [
          ...(areas.length > 0 ? [areas[0]] : []),
          ...data
        ]);

        this.cargandoAreas.set(false);
      })
      .catch(() => {
        this.cargandoAreas.set(false);
      });
  }

  labosratoriosPorEstadoYArea() {
    this.labsPorEstadoYRama.set({} as LabsPorEstadoYRama);
    this.cargandoLabsPorEstadoYArea.set(true);
    this.cargandoTotales.set(true);
    this.emaService.contarLaboratoriosPorEstadoYArea(this.labSeleccionado())
      .then((data) => {
        this.labsPorEstadoYArea.set(data);
        this.cargandoLabsPorEstadoYArea.set(false);
        this.cargarTotales(data);
      });
  }

  ramaYEstado() {
    this.labsPorEstadoYArea.set({} as LabsPorEstadoYArea);
    this.cargandoRamas.set(true);
    this.cargandoTotales.set(true);
    this.emaService.searchRamaYEstado(this.areaSeleccionada(), this.labSeleccionado())
      .then(data => {
        this.labsPorEstadoYRama.set(data);
        this.cargandoRamas.set(false);
        this.cargarTotales(data);
      });
  }


  cargarTotales(data: LabsPorEstadoYArea|LabsPorEstadoYRama) {
    if (!data) {
      return;
    }
    this.totalLabs.set(data.totalLaboratorios);
    this.totalAcreditaciones.set(data.totalAcreditaciones);
    this.totalAreas.set(data.totalAreas);
    this.cargandoTotales.set(false);
  }

  descargarReporte(): void {

    this.descargandoReporte.set(true);


    this.emaService
      .generarWord({
        labsPorEstadoYArea: this.labsPorEstadoYArea(),
        labsPorEstadoYRama: this.labsPorEstadoYRama(),
        typeLab: this.labSeleccionado(),
        rama: this.areaSeleccionada()
      })
      .subscribe({
        next: (blob) => {

          const url = window.URL.createObjectURL(blob);

          const a = document.createElement('a');
          a.href = url;
          a.download = `Reporte_Laboratorios_${new Date().getTime()}.docx`;

          document.body.appendChild(a);
          a.click();

          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);

          this.descargandoReporte.set(false);
        },
        error: (error: any) => {
          console.error(error);
          this.descargandoReporte.set(false);
        }
      });
  }



}
