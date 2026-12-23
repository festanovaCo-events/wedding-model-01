import {
  INVITATION_PREVIEW_PATH,
  PREVIEW_QUERY_PARAM,
  PREVIEW_QUERY_VALUE,
  TOKEN_QUERY_PARAM,
} from '../constants/navigation/app-routes.constant';

export function isPreviewMode(value: string | undefined): boolean {
  return value === PREVIEW_QUERY_VALUE;
}

export function invitationPageUrl(origin: string, token: string): string {
  const url = new URL(INVITATION_PREVIEW_PATH, origin);
  url.searchParams.set(TOKEN_QUERY_PARAM, token);
  return url.toString();
}

export function withPreviewQuery(url: string, origin: string): string {
  if (!url) {
    return '';
  }

  try {
    const parsed = new URL(url, origin);
    parsed.searchParams.set(PREVIEW_QUERY_PARAM, PREVIEW_QUERY_VALUE);
    return parsed.toString();
  } catch {
    const separator = url.includes('?') ? '&' : '?';
    return `${url}${separator}${PREVIEW_QUERY_PARAM}=${PREVIEW_QUERY_VALUE}`;
  }
}
