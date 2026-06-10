import { Component, computed, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface AreasEma {
  area: string;
}

@Component({
  selector: 'app-area-select',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './area-select.component.html',
})
export class AreaSelectComponent {
  // Inputs & Outputs modernos (Signal-based)
  areas = input<AreasEma[]>([]);
  areaChange = output<string>();
  disabled = input<boolean>(false);

  // Estados del componente
  selectedArea = signal<string>('Todos');
  isOpen = signal<boolean>(false);
  searchTerm = signal<string>('');

  // Filtrado reactivo en base a lo que escriba el usuario
  filteredAreas = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.areas();
    return this.areas().filter(item =>
      item.area.toLowerCase().includes(term)
    );
  });

  toggleDropdown() {
    if (this.disabled()) {
      return;
    }
    this.isOpen.update(v => !v);
    if (!this.isOpen()) {
      this.searchTerm.set(''); // Limpia el buscador al cerrar
    }
  }

  selectOption(value: string) {
    this.selectedArea.set(value);
    this.areaChange.emit(value);
    this.isOpen.set(false);
    this.searchTerm.set('');
  }
}