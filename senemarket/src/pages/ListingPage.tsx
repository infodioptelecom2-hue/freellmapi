import { ArrowLeft, BadgeCheck, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useState } from 'react';
import { ListingGrid } from '@/components/ListingCard';
import { Photo } from '@/components/Photo';
import { filtersHref } from '@/lib/filters';
import { formatAge, formatPlace, formatPrice, internationalPhone } from '@/lib/format';
import { Link } from '@/lib/router';
import type { Category, Listing } from '@/lib/types';

const DELIVERY = {
  livraison: 'Livraison',
  retrait: 'Retrait sur place',
  les_deux: 'Livraison ou retrait sur place',
};

export function ListingPage({ listing, listings, categories }: { listing: Listing; listings: Listing[]; categories: Category[] }) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const photos = listing.images ?? [];
  const category = categories.find((c) => c.id === listing.category_id);
  const similar = listings.filter((l) => l.category_id === listing.category_id && l.id !== listing.id).slice(0, 4);
  const phone = internationalPhone(listing.seller_phone);
  const message = `Bonjour, votre annonce « ${listing.title} » sur SENEMARKET est-elle toujours disponible ?`;

  const facts = [
    ['État', listing.condition === 'neuf' ? 'Neuf' : 'Occasion'],
    ['Remise', DELIVERY[listing.delivery]],
    ['Troc', listing.barter_allowed ? 'Accepté' : 'Non'],
    ['Publiée', formatAge(listing.created_at)],
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:py-8">
      <Link
        href={filtersHref({ categorie: category?.slug })}
        className="inline-flex h-11 items-center gap-2 text-sm font-semibold text-sn-green-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden /> {category?.name ?? 'Toutes les annonces'}
      </Link>

      <article className="mt-2 grid gap-8 lg:grid-cols-[7fr_5fr] lg:gap-12">
        <div>
          <Photo
            src={photos[photoIndex]}
            alt={listing.title}
            width={1200}
            height={900}
            eager
            className="aspect-[4/3] w-full rounded-xl"
          />
          {photos.length > 1 && (
            <ul className="mt-3 flex gap-3">
              {photos.map((src, index) => (
                <li key={src}>
                  <button
                    type="button"
                    onClick={() => setPhotoIndex(index)}
                    aria-label={`Photo ${index + 1} sur ${photos.length}`}
                    aria-pressed={index === photoIndex}
                    className={`block overflow-hidden rounded-lg border-2 ${index === photoIndex ? 'border-sn-green-600' : 'border-transparent'}`}
                  >
                    <Photo src={src} alt="" width={200} height={150} className="h-16 w-20" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <h1 className="text-balance text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">{listing.title}</h1>
          <p className="mt-3 text-3xl font-black tabular-nums text-sn-green-700">{formatPrice(listing.price)}</p>
          <p className="mt-3 flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-sn-green-700" aria-hidden /> {formatPlace(listing)}
          </p>

          <div className="mt-6 rounded-xl bg-white p-5 shadow-sn-card">
            <p className="flex items-center gap-1.5 font-bold">
              {listing.seller_name}
              {listing.seller_verified && (
                <BadgeCheck className="h-5 w-5 text-sn-green-600" role="img" aria-label="Vendeur vérifié" />
              )}
            </p>
            <p className="text-sm">{listing.seller_type === 'professionnel' ? 'Vendeur professionnel' : 'Particulier'}</p>
            {phone ? (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a
                  href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden /> WhatsApp
                </a>
                <a href={`tel:+${phone}`} className="btn btn-outline tabular-nums">
                  <Phone className="h-5 w-5" aria-hidden /> {listing.seller_phone}
                </a>
              </div>
            ) : (
              <p className="mt-4 text-sm">Ce vendeur n'a pas indiqué de numéro de téléphone.</p>
            )}
          </div>

          <h2 className="mt-8 text-lg font-bold">Description</h2>
          <p className="mt-2 whitespace-pre-line leading-relaxed">{listing.description}</p>

          <dl className="mt-6 divide-y divide-sn-sand-200 border-y border-sn-sand-200">
            {facts.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-4 py-2.5 text-sm">
                <dt>{label}</dt>
                <dd className="text-right font-semibold">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-6 border-l-4 border-sn-gold-400 pl-4 text-sm leading-relaxed">
            Rencontrez le vendeur dans un lieu public et vérifiez l'article avant de payer. N'envoyez pas d'argent à l'avance.
          </p>
        </div>
      </article>

      {similar.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-5 text-2xl font-extrabold tracking-tight">Dans la même catégorie</h2>
          <ListingGrid listings={similar} />
        </section>
      )}
    </div>
  );
}
