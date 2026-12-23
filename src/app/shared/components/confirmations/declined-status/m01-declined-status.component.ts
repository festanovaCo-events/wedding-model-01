import { Component } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';

@Component({
  selector: 'app-m01-declined-status',
  standalone: true,
  templateUrl: './m01-declined-status.component.html',
})
export class M01DeclinedStatusComponent {
  readonly copy = CONFIRMATION_COPY;
}
