import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';

@Component({
  selector: 'app-skeleton-chart',
  imports: [NgxSkeletonLoaderModule],
  templateUrl: './skeleton-chart.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonChartComponent { }
