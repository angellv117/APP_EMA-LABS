// chart-switch.component.ts

import {
  ChangeDetectionStrategy,
  Component,
  model,
  output
} from '@angular/core';

@Component({
  selector: 'app-chart-switch',
  standalone: true,
  templateUrl: './chart-switch.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ChartSwitchComponent {

  /*
    donut | histogram
  */
  readonly mode = model<'donut' | 'histogram'>('histogram');
  grafico = output<string>()

  protected setMode(
    mode: 'donut' | 'histogram'
  ): void {

    this.mode.set(mode);
    this.grafico.emit(mode);

  }

}