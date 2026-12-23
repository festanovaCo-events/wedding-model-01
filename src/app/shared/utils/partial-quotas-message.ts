import { CONFIRMATION_COPY } from '../constants/copy/confirmation.constant';

export function partialQuotasMessage(count: number, maximum: number): string {
  return CONFIRMATION_COPY.partialQuotas(count, maximum);
}
