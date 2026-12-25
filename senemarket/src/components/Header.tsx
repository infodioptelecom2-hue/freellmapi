import { Search } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { filtersHref, readFilters } from '@/lib/filters';
import { Link, navigate, useUrl } from '@/lib/router';

export function Header() {
  const { searchParams } = useUrl();
  const filters = readFilters(searchParams);
  const [query, setQuery] = useState(filters.q);

  useEffect(() => setQuery(filters.q), [filters.q]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    navigate(filtersHref({ ...filters, q: query.trim() }));
    // Wait for the home page to render when searching from a listing page.
    requestAnimationFrame(() => document.getElementById('annonces')?.scrollIntoView());
  }

  return (
    <header className="sticky top-0 z-20 bg-sn-green-900 text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-3 px-4 py-3">
        <Link href="/" className="text-xl font-black tracking-tight focus-visible:outline-sn-gold-400">
          SENE<span className="text-sn-gold-400">MARKET</span>
        </Link>
        <form onSubmit={handleSubmit} role="search" className="flex w-full sm:w-auto sm:flex-1">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Rechercher une annonce"
            placeholder="Téléphone, canapé, scooter…"
            className="h-11 min-w-0 flex-1 rounded-l-lg bg-white px-4 text-base text-sn-green-950 placeholder:text-sn-green-900/60 focus-visible:outline-sn-gold-400"
          />
          <button
            type="submit"
            aria-label="Rechercher"
            className="flex h-11 w-12 items-center justify-center rounded-r-lg bg-sn-gold-400 text-sn-green-950 transition hover:bg-sn-gold-300 focus-visible:outline-sn-gold-400"
          >
            <Search className="h-5 w-5" aria-hidden />
          </button>
        </form>
      </div>
    </header>
  );
}
