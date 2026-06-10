import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, output, input, signal, computed, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Lab } from 'src/app/interfaces/EMA.interface';

@Component({
  selector: 'app-labs-select',
  imports: [CommonModule, FormsModule],
  templateUrl: './labs-select.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})


export class LabsSelectComponent implements OnInit {

  disabled = input<boolean>(false);

  ngOnInit(): void {
   
    this.selectedLab = signal(this.selectedLab_());

  }

   // Inputs & Outputs modernos (Signal-based)

  typeLab = signal<Lab[]>([
    { nombre: 'Calibración', search: 'calibracion' },
    { nombre: 'Ensayos', search: 'ensayos' },
  ]);

  labChange = output<string>();

  // Estados del componente
  selectedLab_ = input<string>('calibracion');
  
  selectedLab = signal<string>('');

  isOpen = signal<boolean>(false);
  searchTerm = signal<string>('');

  // Filtrado reactivo en base a lo que escriba el usuario
  filteredTypeLab = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.typeLab();
    return this.typeLab().filter(item =>
      item.nombre.toLowerCase().includes(term)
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
    this.selectedLab.set(value);
    this.labChange.emit(value);
    this.isOpen.set(false);
    this.searchTerm.set('');
  }
}
