import { useEffect, type ReactNode } from 'react';
import { Header } from '@/components/Header';
import { useMarket } from '@/lib/market';
import { Link, useUrl } from '@/lib/router';
import { Home } from '@/pages/Home';
import { ListingPage } from '@/pages/ListingPage';

const HOME_TITLE = document.title;

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      {children}
    </div>
  );
}

function LoadingGrid() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10" role="status">
      <span className="sr-only">Chargement des annonces</span>
      <div className="grid animate-pulse grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-[4/5] rounded-xl bg-sn-sand-200" />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const { pathname } = useUrl();
  const market = useMarket();
  const listingId = pathname.match(/^\/annonce\/([^/]+)\/?$/)?.[1];
  const listing = market.status === 'ready' ? market.listings.find((l) => l.id === listingId) : undefined;

  useEffect(() => {
    document.title = listing ? `${listing.title} — SENEMARKET` : HOME_TITLE;
  }, [listing]);

  let page: ReactNode;
  if (market.status === 'loading') {
    page = <LoadingGrid />;
  } else if (market.status === 'error') {
    page = (
      <Notice title="Impossible d'afficher les annonces">
        <p className="mt-3">{market.message}</p>
        <button type="button" onClick={market.retry} className="btn btn-primary mt-6">
          Réessayer
        </button>
      </Notice>
    );
  } else if (listing) {
    page = <ListingPage key={listing.id} listing={listing} listings={market.listings} categories={market.categories} />;
  } else if (pathname === '/') {
    page = <Home categories={market.categories} listings={market.listings} />;
  } else {
    page = (
      <Notice title={listingId ? "Cette annonce n'est plus en ligne" : 'Page introuvable'}>
        <Link href="/" className="btn btn-primary mt-6">
          Voir toutes les annonces
        </Link>
      </Notice>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">{page}</main>
      <footer className="mt-10 bg-sn-green-900 text-sm text-sn-green-50">
        <div className="flex h-1.5" aria-hidden>
          <span className="flex-1 bg-sn-green-600" />
          <span className="flex-1 bg-sn-gold-400" />
          <span className="flex-1 bg-sn-red-500" />
        </div>
        <p className="mx-auto max-w-6xl px-4 py-8">
          <strong className="text-white">SENEMARKET</strong> — acheter, vendre et troquer au Sénégal.
        </p>
      </footer>
    </div>
  );
}
