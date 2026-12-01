import type { InvitationInfoResponse } from '../interfaces/invitation.interface';
import { confirmedGuestNamesFromInvitation, formatGuestIndex } from './invitation-guests';

function invitationWith(guests: { id: string; name: string }[], name = 'Ana'): InvitationInfoResponse {
  return {
    success: true,
    data: {
      invitation: {
        id: 'inv-1',
        name,
        status: 'ACCEPTED',
        seats_reserved: 2,
        guests,
      },
      available_seats: 0,
      used_seats: guests.length,
      total_seats: 2,
    },
  };
}

describe('confirmedGuestNamesFromInvitation', () => {
  it('returns an empty list when there is no invitation', () => {
    expect(confirmedGuestNamesFromInvitation(null)).toEqual([]);
  });

  it('uses the guest list when the invitation includes guests', () => {
    const invitation = invitationWith([
      { id: '1', name: 'Ana' },
      { id: '2', name: 'Luis' },
    ]);

    expect(confirmedGuestNamesFromInvitation(invitation)).toEqual(['Ana', 'Luis']);
  });

  it('falls back to the host name when the guest list is empty', () => {
    expect(confirmedGuestNamesFromInvitation(invitationWith([], 'Ana'))).toEqual(['Ana']);
  });
});

describe('formatGuestIndex', () => {
  it('pads a single digit', () => {
    expect(formatGuestIndex(1)).toBe('01');
  });

  it('keeps two digits as they are', () => {
    expect(formatGuestIndex(12)).toBe('12');
  });
});
