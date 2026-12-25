import { MapPin, Repeat2 } from 'lucide-react';
import { formatAge, formatPlace, formatPrice } from '@/lib/format';
import { Link } from '@/lib/router';
import type { Listing } from '@/lib/types';
import { Photo } from './Photo';

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/annonce/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-sn-card transition hover:-translate-y-0.5 hover:shadow-sn-lift"
    >
      <div className="relative overflow-hidden">
        <Photo
          src={listing.images?.[0]}
          alt=""
          width={600}
          height={450}
          className="aspect-[4/3] w-full transition duration-300 group-hover:scale-[1.03]"
        />
        {listing.barter_allowed && (
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-md bg-sn-gold-400 px-2 py-1 text-xs font-bold text-sn-green-950">
            <Repeat2 className="h-3.5 w-3.5" aria-hidden /> Troc possible
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-3 sm:p-4">
        <p className="font-extrabold tabular-nums text-sn-green-700 sm:text-lg">{formatPrice(listing.price)}</p>
        <h3 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug sm:text-base">{listing.title}</h3>
        <p className="mt-auto flex items-start gap-1 pt-3 text-xs text-sn-green-900/75">
          <MapPin className="mt-px h-3.5 w-3.5 shrink-0" aria-hidden />
          <span>
            {formatPlace(listing)} · {formatAge(listing.created_at)}
          </span>
        </p>
      </div>
    </Link>
  );
}

export function ListingGrid({ listings }: { listings: Listing[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
      {listings.map((listing) => (
        <li key={listing.id} className="grid">
          <ListingCard listing={listing} />
        </li>
      ))}
    </ul>
  );
}
