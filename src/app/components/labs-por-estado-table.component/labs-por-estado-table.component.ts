import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal
} from '@angular/core';

import {
  EmaEntidad,
  LabsPorEstado,
  LabsPorEtiqueta
} from 'src/app/interfaces/EMA.interface';

import { EMAService } from 'src/app/services/EMA.service';

import { SkeletonTableComponent } from 'src/app/shared/skeletons/skeleton-table.component/skeleton-table.component';
import { ModalComponent } from 'src/app/shared/modal.component/modal.component';
import { LabsAcreditacionesTableComponent } from '../labs-acreditaciones-table.component/labs-acreditaciones-table.component';
import { LabsPorAreaTableComponent } from "../labs-por-area-table.component/labs-por-area-table.component";

interface TableRow {
  estado: string;
  area: string;
  total: number;
}

@Component({
  selector: 'app-labs-por-estado-table',
  standalone: true,
  imports: [
    SkeletonTableComponent,
    ModalComponent,
    LabsPorAreaTableComponent
],
  templateUrl: './labs-por-estado-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LabsPorEstadoTableComponent {

  readonly emaService = inject(EMAService);

  readonly labsPorEstado =
    input.required<LabsPorEstado>();
    
  readonly total =
    input.required<number>();
    
  readonly showRama =
    input<boolean>(false);

  readonly typeLab =
    input<string>('laboratorio');

  readonly modalOpen =
    signal(false);

  readonly verLabs =
    signal(false);

  labsPorArea = signal<LabsPorEtiqueta>({} as LabsPorEtiqueta);

  readonly cargando =
    signal(false);

  readonly acreditaciones =
    signal<EmaEntidad[]>([]);

  readonly search =
    signal('');

  readonly pageSize = 4;

  readonly currentPage =
    signal(1);


    filterLabs(area: string) {
      this.labsPorArea.set(this.labsPorEstado()!.laboratorio.find(lab => lab.etiqueta === area) || {} as LabsPorEtiqueta);
      this.verLabs.set(true);
    }

  /*
    TRANSFORMAR

    Estado
      -> Areas
        -> Laboratorios

    EN FILAS
  */
  readonly tableRows = computed<TableRow[]>(() => {

    
    return this.labsPorEstado()!.laboratorio
      .map(lab => ({
          estado: this.labsPorEstado()!.estado,
          area: lab.etiqueta,
          total: lab.totalLaboratorios
        }));

  });

  readonly filteredRows = computed(() => {

    const term =
      this.search()
        .trim()
        .toLowerCase();

    if (!term) {
      return this.tableRows();
    }

    return this.tableRows()
      .filter(row =>

        row.estado
          .toLowerCase()
          .includes(term)

        ||

        row.area
          .toLowerCase()
          .includes(term)

      );

  });

  readonly totalPages = computed(() => {

    return Math.max(
      1,
      Math.ceil(
        this.filteredRows().length /
        this.pageSize
      )
    );

  });

  readonly paginatedRows = computed(() => {

    const start =
      (this.currentPage() - 1) *
      this.pageSize;

    return this.filteredRows()
      .slice(
        start,
        start + this.pageSize
      );

  });

  onSearch(value: string): void {

    this.search.set(value);

    this.currentPage.set(1);

  }

  nextPage(): void {

    if (
      this.currentPage() <
      this.totalPages()
    ) {

      this.currentPage.update(
        page => page + 1
      );

    }

  }

  prevPage(): void {

    if (
      this.currentPage() > 1
    ) {

      this.currentPage.update(
        page => page - 1
      );

    }

  }

  buscarCertificaciones(
    nombre: string,
    area: string,
    rama: string,
    estado: string
  ): void {

    this.modalOpen.set(true);

    this.cargando.set(true);

    this.emaService
      .searchAllByRazonSocial(
        nombre,
        this.typeLab(),
        area,
        rama,
        estado
      )
      .then(certificaciones => {

        this.acreditaciones
          .set(certificaciones);

        this.cargando.set(false);

      });

  }

}