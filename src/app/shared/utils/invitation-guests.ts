import type { InvitationInfoResponse } from '../interfaces/invitation.interface';

const GUEST_INDEX_PAD_LENGTH = 2;

export function confirmedGuestNamesFromInvitation(
  invitationData: InvitationInfoResponse | null,
): string[] {
  if (!invitationData) {
    return [];
  }

  const { invitation } = invitationData.data;

  if (invitation.guests?.length) {
    return invitation.guests.map((guest) => guest.name);
  }

  return invitation.name ? [invitation.name] : [];
}

export function formatGuestIndex(value: number): string {
  return String(value).padStart(GUEST_INDEX_PAD_LENGTH, '0');
}
