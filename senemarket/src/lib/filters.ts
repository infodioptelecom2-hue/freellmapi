import { normalize } from './format';
import type { Category, Listing } from './types';

export type Filters = {
  q: string;
  categorie: string;
  ville: string;
  etat: string;
  max: string;
  troc: string;
  tri: string;
};

const KEYS: (keyof Filters)[] = ['q', 'categorie', 'ville', 'etat', 'max', 'troc', 'tri'];

export function readFilters(params: URLSearchParams) {
  return Object.fromEntries(KEYS.map((key) => [key, params.get(key) ?? ''])) as Filters;
}

export function filtersHref(filters: Partial<Filters>) {
  const params = new URLSearchParams();
  for (const key of KEYS) if (filters[key]) params.set(key, filters[key]);
  const query = params.toString();
  return query ? `/?${query}` : '/';
}

export function applyFilters(listings: Listing[], categories: Category[], filters: Filters) {
  const words = normalize(filters.q).split(/\s+/).filter(Boolean);
  const categoryNames = new Map(categories.map((c) => [c.id, c.name]));
  const categoryId = categories.find((c) => c.slug === filters.categorie)?.id;
  const max = Number(filters.max);

  const matches = listings.filter((listing) => {
    if (filters.categorie && listing.category_id !== categoryId) return false;
    if (filters.ville && listing.city !== filters.ville) return false;
    if (filters.etat && listing.condition !== filters.etat) return false;
    if (filters.troc && !listing.barter_allowed) return false;
    if (max > 0 && listing.price > max) return false;
    const text = normalize(
      [listing.title, listing.description, listing.city, listing.area, categoryNames.get(listing.category_id)].join(' ')
    );
    return words.every((word) => text.includes(word));
  });

  // Listings arrive newest first, which is the default order.
  if (filters.tri === 'prix-asc') matches.sort((a, b) => a.price - b.price);
  if (filters.tri === 'prix-desc') matches.sort((a, b) => b.price - a.price);
  return matches;
}
