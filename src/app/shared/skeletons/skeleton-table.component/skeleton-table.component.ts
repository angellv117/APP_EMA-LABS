import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';

@Component({
  selector: 'app-skeleton-table',
  imports: [NgxSkeletonLoaderModule],
  templateUrl: './skeleton-table.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonTableComponent { }
