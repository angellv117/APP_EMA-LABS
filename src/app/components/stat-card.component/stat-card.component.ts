import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input
} from '@angular/core';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  templateUrl: './stat-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class StatCardComponent {

  readonly title = input.required<string>();

  readonly value = input.required<string | number>();

  readonly description = input('');

  readonly cargando = input<boolean>(false);

  /*
    primary
    secondary
    accent
    success
    warning
    error
    info
  */
  readonly color = input('primary');

  protected readonly textColorClass = computed(
    () => `text-${this.color()}`
  );

  protected readonly bgColorClass = computed(
    () => `bg-${this.color()}/10`
  );

}