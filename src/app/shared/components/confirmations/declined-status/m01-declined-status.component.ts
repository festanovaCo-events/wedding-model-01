import { Component } from '@angular/core';
import { PAGE_COPY } from '../../../constants/page-copy';

@Component({
  selector: 'app-m01-declined-status',
  standalone: true,
  templateUrl: './m01-declined-status.component.html',
})
export class M01DeclinedStatusComponent {
  readonly pageCopy = PAGE_COPY;
}
