import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';

@Component({
  selector: 'app-skeleton-map',
  imports: [NgxSkeletonLoaderModule],
  templateUrl: './skeleton-map.componenet.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonMapComponenet { }
