import { CategoryIcon } from '@/components/CategoryIcon';
import { FilterBar } from '@/components/FilterBar';
import { ListingGrid } from '@/components/ListingCard';
import { Photo } from '@/components/Photo';
import { applyFilters, filtersHref, readFilters } from '@/lib/filters';
import { formatPlace, formatPrice } from '@/lib/format';
import { Link, useUrl } from '@/lib/router';
import type { Category, Listing } from '@/lib/types';

function Hero({ promoted }: { promoted: Listing[] }) {
  const [main, ...others] = promoted;
  return (
    <section className="bg-sn-green-700 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 lg:grid-cols-[5fr_7fr] lg:py-14">
        <div>
          <h1 className="text-balance text-4xl font-black leading-[1.05] tracking-tight sm:text-5xl">
            De Dakar à Thiès, tout se vend et tout se troque.
          </h1>
          <p className="mt-4 max-w-md text-lg text-sn-green-50">
            Parcourez les annonces, comparez les prix en FCFA et contactez directement le vendeur.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#annonces" className="btn bg-sn-gold-400 text-sn-green-950 hover:bg-sn-gold-300">
              Voir les annonces
            </a>
            <Link href={filtersHref({ troc: '1' })} keepScroll className="btn border border-white/60 hover:bg-white/10">
              Annonces à troquer
            </Link>
          </div>
        </div>
        {main && (
          <div>
            <h2 className="mb-3 text-sm font-semibold text-sn-gold-300">Annonces à la une</h2>
            <div className="grid gap-3 sm:grid-cols-[3fr_2fr]">
              <FeaturedCard listing={main} large />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-1">
                {others.slice(0, 2).map((listing) => (
                  <FeaturedCard key={listing.id} listing={listing} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FeaturedCard({ listing, large = false }: { listing: Listing; large?: boolean }) {
  return (
    <Link
      href={`/annonce/${listing.id}`}
      className="group relative block min-h-44 overflow-hidden rounded-xl focus-visible:outline-sn-gold-400"
    >
      <Photo
        src={listing.images?.[0]}
        alt=""
        width={800}
        height={large ? 760 : 500}
        eager
        className="absolute inset-0 h-full w-full transition duration-300 group-hover:scale-[1.03]"
      />
      <div className={`relative flex h-full flex-col justify-end bg-gradient-to-t from-sn-green-950 via-sn-green-950/50 to-transparent p-4 ${large ? 'min-h-64 sm:min-h-[23rem]' : 'min-h-44'}`}>
        <p className={`font-extrabold tabular-nums text-sn-gold-300 ${large ? 'text-2xl' : ''}`}>{formatPrice(listing.price)}</p>
        <p className={`font-semibold leading-snug ${large ? 'text-lg' : 'line-clamp-2 text-sm'}`}>{listing.title}</p>
        {large && <p className="mt-1 text-sm text-sn-green-50">{formatPlace(listing)}</p>}
      </div>
    </Link>
  );
}

export function Home({ categories, listings }: { categories: Category[]; listings: Listing[] }) {
  const { searchParams } = useUrl();
  const filters = readFilters(searchParams);
  const results = applyFilters(listings, categories, filters);
  const cities = [...new Set(listings.map((l) => l.city))].sort((a, b) => a.localeCompare(b, 'fr'));
  const category = categories.find((c) => c.slug === filters.categorie);
  const isFiltered = filtersHref({ ...filters, tri: '' }) !== '/';

  return (
    <>
      <Hero promoted={listings.filter((l) => l.is_promoted).sort((a, b) => b.views - a.views)} />

      <div id="annonces" className="mx-auto max-w-6xl scroll-mt-[6.75rem] px-4 py-10 sm:scroll-mt-16">
        <nav aria-label="Catégories">
          <ul className="-mx-4 flex snap-x scroll-px-4 gap-2 overflow-x-auto px-4 py-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
            {categories.map((c) => {
              const active = c.slug === filters.categorie;
              return (
                <li key={c.id} className="shrink-0 snap-start">
                  <Link
                    href={filtersHref({ ...filters, categorie: active ? '' : c.slug })}
                    keepScroll
                    aria-current={active ? 'true' : undefined}
                    className={`flex h-11 items-center gap-2 rounded-lg border px-3.5 text-sm font-semibold transition ${
                      active
                        ? 'border-sn-green-700 bg-sn-green-700 text-white'
                        : 'border-sn-sand-300 bg-white hover:border-sn-green-600'
                    }`}
                  >
                    <CategoryIcon name={c.icon} className="h-4 w-4" />
                    {c.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="mt-6">
          <FilterBar filters={filters} cities={cities} />
        </div>

        <div className="mb-5 mt-10 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 className="text-2xl font-extrabold tracking-tight">
            {category?.name ?? 'Toutes les annonces'}
            {filters.q && <> : « {filters.q} »</>}
          </h2>
          <p className="text-sm" role="status">
            {results.length} {results.length > 1 ? 'annonces' : 'annonce'}
            {isFiltered && (
              <>
                {' · '}
                <Link href={filtersHref({ tri: filters.tri })} keepScroll className="font-semibold text-sn-green-700 underline underline-offset-2">
                  Effacer les filtres
                </Link>
              </>
            )}
          </p>
        </div>

        {results.length > 0 ? (
          <ListingGrid listings={results} />
        ) : (
          <div className="rounded-xl border border-dashed border-sn-sand-300 px-6 py-14 text-center">
            <p className="text-lg font-bold">Aucune annonce ne correspond.</p>
            <p className="mt-1">Essayez un autre mot, une autre ville ou un prix maximum plus élevé.</p>
          </div>
        )}
      </div>
    </>
  );
}
