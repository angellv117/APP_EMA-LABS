// modal.component.ts

import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  input,
  output
} from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ModalComponent {

  /*
    Estado del modal
  */
  readonly open = input<boolean>(false);

  /*
    Título
  */
  readonly title = input<string>('Detalle');

  /*
    Evento cerrar
  */
  readonly closed = output<void>();

  /*
    Cerrar modal
  */
  protected close(): void {

    this.closed.emit();

  }
}