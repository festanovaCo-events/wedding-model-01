import { Component, Input } from '@angular/core';
import { PAGE_COPY } from '../../../constants/page-copy';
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

  readonly pageCopy = PAGE_COPY;

  get confirmedGuestNames(): string[] {
    return confirmedGuestNamesFromInvitation(this.invitationData);
  }

  guestIndex(value: number): string {
    return formatGuestIndex(value);
  }
}
