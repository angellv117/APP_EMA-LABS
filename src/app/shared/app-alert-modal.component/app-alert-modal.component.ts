import { Component, computed, input, output } from '@angular/core';

type AlertType = 'info' | 'warning' | 'danger';

@Component({
  selector: 'app-alert-modal',
  standalone: true,
  templateUrl: './app-alert-modal.component.html'
})
export class AlertModalComponent {

  open = input<boolean>(false);

  type = input<AlertType>('info');

  title = input<string>('Título');

  message = input<string>('Mensaje de la alerta');

  closed = output<void>();


  containerClasses = computed(() => {

    const styles: Record<AlertType, string> = {
      info: 'border-blue-200',
      warning: 'border-yellow-200',
      danger: 'border-red-200'
    };

    return styles[this.type()];
  });


  iconContainerClasses = computed(() => {

    const styles: Record<AlertType, string> = {
      info: 'bg-blue-100 text-blue-600',
      warning: 'bg-yellow-100 text-yellow-600',
      danger: 'bg-red-100 text-red-600'
    };

    return styles[this.type()];
  });


  buttonClasses = computed(() => {

    const styles: Record<AlertType, string> = {
      info: 'bg-blue-600 hover:bg-blue-700',
      warning: 'bg-yellow-500 hover:bg-yellow-600',
      danger: 'bg-red-600 hover:bg-red-700'
    };

    return styles[this.type()];
  });


  closeModal(): void {
    this.closed.emit();
  }

}