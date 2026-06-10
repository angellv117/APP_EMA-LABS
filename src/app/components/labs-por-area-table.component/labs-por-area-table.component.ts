// labs-por-area-table.component.ts

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  Query,
  signal
} from '@angular/core';
import { EmaEntidad, LabsPorEtiqueta } from 'src/app/interfaces/EMA.interface';
import { SkeletonTableComponent } from "src/app/shared/skeletons/skeleton-table.component/skeleton-table.component";
import { EMAService } from 'src/app/services/EMA.service';
import { ModalComponent } from "src/app/shared/modal.component/modal.component";
import { LabsAcreditacionesTableComponent } from "../labs-acreditaciones-table.component/labs-acreditaciones-table.component";

interface TableRow {
  area: string;
  nombre: string;
  rama?: string;
  norma?: string;
  estado: string;
}

@Component({
  selector: 'app-labs-por-area-table',
  imports: [SkeletonTableComponent, ModalComponent, LabsAcreditacionesTableComponent],
  templateUrl: './labs-por-area-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LabsPorAreaTableComponent {

  readonly emaService = inject(EMAService);

  readonly modalOpen = signal<boolean>(false);

  acreditaciones = signal<EmaEntidad[]>([]);
  
  readonly labsPorArea = input.required<LabsPorEtiqueta[]>();
  readonly cargandoLabsPorArea = input.required<boolean>();
  readonly showRama = input<boolean>(false);
  cargando = signal<boolean>(false);

  typeLab = input<string>('laboratorio');


  readonly search = signal('');
  readonly pageSize = 10;
  readonly currentPage = signal(1);

  /*
    TRANSFORMAR ESTRUCTURA
    DE:
    [
      {
        area,
        laboratorio: []
      }
    ]

    A:
    [
      {
        area,
        nombre,
        estado
      }
    ]
  */
  readonly tableRows = computed<TableRow[]>(() => {

    return this.labsPorArea()
      .flatMap(item =>{
        

        if(this.showRama()) {
          return item.laboratorio.map(lab => ({
            area: this.labsPorArea()[0].laboratorio[0].area,
            nombre: lab.nombre,
            rama: lab.rama,
            norma: lab.norma,
            estado: lab.estado
          }))
        }

        return item.laboratorio.map(lab => ({
          area: item.etiqueta,
          nombre: lab.nombre,
          rama: lab.rama,
          norma: lab.norma,
          estado: lab.estado
        }))
      }
    );
  });

  /*
    FILTRADO
  */
  readonly filteredRows = computed(() => {

    const term = this.search()
      .trim()
      .toLowerCase();

    if (!term) {
      return this.tableRows();
    }

    return this.tableRows()
      .filter(row =>

        row.area.toLowerCase().includes(term) ||
        row.nombre.toLowerCase().includes(term) ||
        row.estado.toLowerCase().includes(term) ||
        (this.showRama() && row.rama?.toLowerCase().includes(term)) ||
        (this.showRama() && row.norma?.toLowerCase().includes(term))

      );

  });

  /*
    TOTAL DE PÁGINAS
  */
  readonly totalPages = computed(() => {

    return Math.max(
      1,
      Math.ceil(
        this.filteredRows().length / this.pageSize
      )
    );

  });

  /*
    PAGINADO
  */
  readonly paginatedRows = computed(() => {

    const start =
      (this.currentPage() - 1) * this.pageSize;

    const end =
      start + this.pageSize;

    return this.filteredRows()
      .slice(start, end);

  });

  /*
    BUSCAR
  */
  onSearch(value: string): void {

    this.search.set(value);

    this.currentPage.set(1);

  }

  /*
    SIGUIENTE PÁGINA
  */
  nextPage(): void {

    if (
      this.currentPage() <
      this.totalPages()
    ) {

      this.currentPage.update(v => v + 1);

    }

  }

  /*
    PÁGINA ANTERIOR
  */
  prevPage(): void {

    if (
      this.currentPage() > 1
    ) {

      this.currentPage.update(v => v - 1);

    }

  }


  buscarCertificaciones (nombre: string, area: string, ramas: string, estado: string){
    this.modalOpen.set(true);
    this.cargando.set(true);
    this.emaService.searchAllByRazonSocial(nombre, this.typeLab(), area, ramas, estado).then((certificaciones) => {
      console.log(certificaciones);
      this.acreditaciones.set(certificaciones);
      this.cargando.set(false);
    });
  }

}