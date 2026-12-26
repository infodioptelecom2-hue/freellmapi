export type Category = {
  id: string;
  slug: string;
  name: string;
  icon: string;
};

export type Listing = {
  id: string;
  category_id: string;
  title: string;
  description: string;
  price: number;
  condition: 'neuf' | 'occasion';
  seller_type: 'particulier' | 'professionnel';
  city: string;
  area: string | null;
  images: string[] | null;
  delivery: 'livraison' | 'retrait' | 'les_deux';
  barter_allowed: boolean;
  seller_name: string;
  seller_phone: string | null;
  seller_verified: boolean;
  is_promoted: boolean;
  views: number;
  created_at: string;
};
