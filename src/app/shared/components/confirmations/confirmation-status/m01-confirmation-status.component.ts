import { Component, Input } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';
import type { InvitationInfoResponse } from '../../../interfaces/invitation.interface';
import {
  confirmedGuestNamesFromInvitation,
  formatGuestIndex,
} from '../../../utils/invitation-guests';

@Component({
  selector: 'app-m01-confirmation-status',
  standalone: true,
  templateUrl: './m01-confirmation-status.component.html',
})
export class M01ConfirmationStatusComponent {
  @Input() invitationData: InvitationInfoResponse | null = null;

  readonly copy = CONFIRMATION_COPY;

  get confirmedGuestNames(): string[] {
    return confirmedGuestNamesFromInvitation(this.invitationData);
  }

  guestIndex(value: number): string {
    return formatGuestIndex(value);
  }
}
