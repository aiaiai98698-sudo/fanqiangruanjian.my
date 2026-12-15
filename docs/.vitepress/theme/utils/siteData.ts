import identity from '../../../../PROJECT_IDENTITY.json';

export const SITE_IDENTITY = identity;

export function formatDateYmd(raw?: string | null): string {
  if (!raw) return '待核验';
  return String(raw).slice(0, 10);
}
