import type { Listing } from './types';

const priceFormat = new Intl.NumberFormat('fr-FR');
const relativeFormat = new Intl.RelativeTimeFormat('fr', { numeric: 'auto' });

export const formatPrice = (price: number) => `${priceFormat.format(price)} FCFA`;

export const formatPlace = ({ area, city }: Listing) => (area ? `${area}, ${city}` : city);

export function formatAge(isoDate: string) {
  const hours = Math.max(0, (Date.now() - new Date(isoDate).getTime()) / 3_600_000);
  if (hours < 1) return "à l'instant";
  if (hours < 24) return relativeFormat.format(-Math.floor(hours), 'hour');
  const days = Math.floor(hours / 24);
  if (days < 30) return relativeFormat.format(-days, 'day');
  if (days < 365) return relativeFormat.format(-Math.floor(days / 30), 'month');
  return relativeFormat.format(-Math.floor(days / 365), 'year');
}

/** Lowercase and strip accents, so "velo" finds "Vélo". */
export const normalize = (text: string) =>
  text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** Senegalese numbers are stored without the +221 prefix ("77 123 45 67"). */
export function internationalPhone(phone: string | null) {
  const digits = (phone ?? '').replace(/\D/g, '').replace(/^(00)?221(?=\d{9}$)/, '');
  return digits.length === 9 ? `221${digits}` : null;
}

/** Ask Pexels for the size displayed instead of the full photo; other hosts are left alone. */
export function photoUrl(src: string, width: number, height: number) {
  if (!src.startsWith('https://images.pexels.com/')) return src;
  const url = new URL(src);
  url.searchParams.set('w', String(width));
  url.searchParams.set('h', String(height));
  url.searchParams.set('fit', 'crop');
  return url.toString();
}
