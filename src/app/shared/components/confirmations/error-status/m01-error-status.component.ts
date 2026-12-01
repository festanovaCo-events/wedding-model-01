import { Component } from '@angular/core';
import { PAGE_COPY } from '../../../constants/page-copy';

@Component({
  selector: 'app-m01-error-status',
  standalone: true,
  templateUrl: './m01-error-status.component.html',
})
export class M01ErrorStatusComponent {
  readonly pageCopy = PAGE_COPY;
}
