import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { EmaEntidad } from 'src/app/interfaces/EMA.interface';
import { AcreditacionEncabezadoComponent } from "../acreditacionEncabezado.component/acreditacionEncabezado.component";

@Component({
  selector: 'app-labs-acreditaciones-table',
  imports: [AcreditacionEncabezadoComponent],
  templateUrl: './labs-acreditaciones-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabsAcreditacionesTableComponent {

  acreditaciones = input<EmaEntidad[]>([]);
  cargando = input<boolean>(false);


  readonly search = signal('');
  readonly pageSize = 10;
  readonly currentPage = signal(1);

 getStatusClass(status: string): string {
    const s = status.toLowerCase();

    if (s.includes('acreditado') || s.includes('acreditado'))
      return 'bg-emerald-100 text-emerald-700';

    if (s.includes('suspendid'))
      return 'bg-amber-100 text-amber-700';

    if (s.includes('cancel') || s.includes('revocad'))
      return 'bg-red-100 text-red-700';

    if (s.includes('vencid') || s.includes('expirad'))
      return 'bg-orange-100 text-orange-700';

    return 'bg-slate-100 text-slate-600';
  }



  /*
    FILTRADO
  */
  readonly filteredRows = computed(() => {

    const term = this.search()
      .trim()
      .toLowerCase();

    if (!term) {
      return this.acreditaciones();
    }

    return this.acreditaciones()
      .filter(row =>

        row.area?.toLowerCase().includes(term) ||
        row.razonSocial?.toLowerCase().includes(term) ||
        row.estado?.toLowerCase().includes(term)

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






}
