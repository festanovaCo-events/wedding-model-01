import { Component } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';

@Component({
  selector: 'app-m01-error-status',
  standalone: true,
  templateUrl: './m01-error-status.component.html',
})
export class M01ErrorStatusComponent {
  readonly copy = CONFIRMATION_COPY;
}
