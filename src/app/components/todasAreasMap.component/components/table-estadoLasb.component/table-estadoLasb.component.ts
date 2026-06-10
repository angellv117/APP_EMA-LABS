import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { LabsPorEstado } from 'src/app/interfaces/EMA.interface';
import { TitleComponent } from 'src/app/shared/title.component/title.component';

@Component({
  selector: 'app-table-estado-lasb',
  imports: [TitleComponent],
  templateUrl: './table-estadoLasb.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TableEstadoLasbComponent {



  labsPorEstado = input<LabsPorEstado[]>([]);
  total = input<number>(0);



  // --- LÓGICA DE PAGINACIÓN ---
  readonly ITEMS_PER_PAGE = 2;
  currentPage = signal<number>(1);

  // Calcula el total de páginas dinámicamente
  totalPages = computed(() => {
    return Math.ceil(this.labsPorEstado().length / this.ITEMS_PER_PAGE) || 1;
  });

  // Filtra los datos para mostrar solo los 3 de la página activa
  paginatedLabs = computed(() => {
    const startIndex = (this.currentPage() - 1) * this.ITEMS_PER_PAGE;
    return this.labsPorEstado().slice(startIndex, startIndex + this.ITEMS_PER_PAGE);
  });

  // Métodos de navegación
  nextPage() {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  prevPage() {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }
}
