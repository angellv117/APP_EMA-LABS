import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import CalibracionPage from "../calibracion.page/calibracion.page";

@Component({
  selector: 'app-laboratorios-ema.page',
  imports: [CalibracionPage],
  templateUrl: './laboratoriosEMA.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class LaboratoriosEMAPage {

 private readonly router = inject(Router);

  readonly rutaActual = computed(() => {
    console.log(this.router.url);
    const segmentos = this.router.url.split('/');
    const ruta = segmentos[segmentos.length - 1];

    if (ruta === 'laboratoriosDeCalibracion') {
      return 'calibracion';
    } else if (ruta === 'laboratoriosDeEnsayo') {
      return 'ensayos';
    } else if (ruta === 'UnidadesDeInspeccion') {
      return 'unidades-inspeccion';
    }
    return ruta;
  });
}
