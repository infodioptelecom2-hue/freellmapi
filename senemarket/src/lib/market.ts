import { createClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useState } from 'react';
import type { Category, Listing } from './types';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = url && anonKey ? createClient(url, anonKey) : null;

export type Market =
  | { status: 'loading' }
  | { status: 'error'; message: string; retry: () => void }
  | { status: 'ready'; categories: Category[]; listings: Listing[] };

// Shown only while the Supabase variables are missing. No phone number, so nobody gets contacted.
const SAMPLE_CATEGORIES: Category[] = [
  { id: "telephones", slug: "telephones", name: "Téléphones & Informatique", icon: "Smartphone" },
  { id: "mode", slug: "mode", name: "Mode", icon: "Shirt" },
  { id: "maison", slug: "maison", name: "Maison", icon: "Armchair" },
  { id: "vehicules", slug: "vehicules", name: "Véhicules", icon: "Car" },
  { id: "loisirs", slug: "loisirs", name: "Loisirs", icon: "Bike" },
];

const SAMPLE_LISTINGS: Listing[] = (
  [
    {"id": "exemple-1", "category_id": "telephones", "title": "Exemple : iPhone 13 Pro 256 Go — scellé", "price": 485000, "condition": "neuf", "city": "Dakar", "area": "Almadies", "images": ["https://images.pexels.com/photos/10883732/pexels-photo-10883732.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "https://images.pexels.com/photos/7742500/pexels-photo-7742500.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "les_deux", "barter_allowed": false, "is_promoted": true},
    {"id": "exemple-2", "category_id": "telephones", "title": "Exemple : Samsung Galaxy A54 — très bon état", "price": 175000, "condition": "occasion", "city": "Dakar", "area": "Médina", "images": ["https://images.pexels.com/photos/6115026/pexels-photo-6115026.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "retrait", "barter_allowed": true, "is_promoted": false},
    {"id": "exemple-3", "category_id": "mode", "title": "Exemple : Ensemble bazin brodé — modèle premium", "price": 25000, "condition": "neuf", "city": "Dakar", "area": "Pikine", "images": ["https://images.pexels.com/photos/11403833/pexels-photo-11403833.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "les_deux", "barter_allowed": false, "is_promoted": false},
    {"id": "exemple-4", "category_id": "mode", "title": "Exemple : Robe wax élégante — coupe moderne", "price": 18000, "condition": "occasion", "city": "Thiès", "area": "Centre", "images": ["https://images.pexels.com/photos/34584334/pexels-photo-34584334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "retrait", "barter_allowed": true, "is_promoted": false},
    {"id": "exemple-5", "category_id": "maison", "title": "Exemple : Canapé d'angle 7 places gris", "price": 350000, "condition": "occasion", "city": "Dakar", "area": "Ouakam", "images": ["https://images.pexels.com/photos/11295890/pexels-photo-11295890.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "https://images.pexels.com/photos/6580396/pexels-photo-6580396.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "retrait", "barter_allowed": true, "is_promoted": false},
    {"id": "exemple-6", "category_id": "maison", "title": "Exemple : Réfrigérateur rétro — couleur rouge", "price": 275000, "condition": "occasion", "city": "Dakar", "area": "Point E", "images": ["https://images.pexels.com/photos/17880566/pexels-photo-17880566.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "les_deux", "barter_allowed": false, "is_promoted": false},
    {"id": "exemple-7", "category_id": "vehicules", "title": "Exemple : Toyota RAV4 2015 — essence, 1re main", "price": 8500000, "condition": "occasion", "city": "Dakar", "area": "Vélorail", "images": ["https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "https://images.pexels.com/photos/7144207/pexels-photo-7144207.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "retrait", "barter_allowed": false, "is_promoted": true},
    {"id": "exemple-8", "category_id": "vehicules", "title": "Exemple : Scooter vintage restauré", "price": 650000, "condition": "occasion", "city": "Dakar", "area": "Fann", "images": ["https://images.pexels.com/photos/40060251/pexels-photo-40060251.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "https://images.pexels.com/photos/9373629/pexels-photo-9373629.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "retrait", "barter_allowed": true, "is_promoted": false},
    {"id": "exemple-9", "category_id": "loisirs", "title": "Exemple : Vélo de course aluminium", "price": 95000, "condition": "occasion", "city": "Dakar", "area": "Ngor", "images": ["https://images.pexels.com/photos/5807638/pexels-photo-5807638.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "retrait", "barter_allowed": true, "is_promoted": false},
    {"id": "exemple-10", "category_id": "loisirs", "title": "Exemple : Guitare acoustique pour débutant", "price": 45000, "condition": "neuf", "city": "Dakar", "area": "Liberté 6", "images": ["https://images.pexels.com/photos/34263980/pexels-photo-34263980.jpeg?auto=compress&cs=tinysrgb&h=650&w=940", "https://images.pexels.com/photos/11865671/pexels-photo-11865671.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"], "delivery": "les_deux", "barter_allowed": false, "is_promoted": false},
  ] satisfies Partial<Listing>[]
).map((listing) => ({
  ...listing,
  description: "Annonce d'exemple. Les vraies annonces s'affichent une fois la base de données connectée.",
  seller_type: 'particulier',
  seller_name: "Vendeur d'exemple",
  seller_phone: null,
  seller_verified: false,
  views: 0,
  created_at: new Date().toISOString(),
}));

async function loadMarket() {
  if (!supabase) {
    return { categories: SAMPLE_CATEGORIES, listings: SAMPLE_LISTINGS };
  }
  const [categories, listings] = await Promise.all([
    supabase.from('categories').select('id,slug,name,icon').order('sort_order').returns<Category[]>(),
    supabase
      .from('listings')
      .select(
        'id,category_id,title,description,price,condition,seller_type,city,area,images,delivery,barter_allowed,seller_name,seller_phone,seller_verified,is_promoted,views,created_at'
      )
      .order('created_at', { ascending: false })
      .returns<Listing[]>(),
  ]);
  if (categories.error || listings.error) {
    console.error(categories.error ?? listings.error);
    throw new Error('Les annonces ne répondent pas. Vérifiez votre connexion, puis réessayez.');
  }
  return { categories: categories.data, listings: listings.data };
}

export function useMarket(): Market {
  const [market, setMarket] = useState<Market>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let cancelled = false;
    setMarket({ status: 'loading' });
    loadMarket().then(
      (data) => !cancelled && setMarket({ status: 'ready', ...data }),
      (error: Error) => !cancelled && setMarket({ status: 'error', message: error.message, retry })
    );
    return () => {
      cancelled = true;
    };
  }, [attempt, retry]);

  return market;
}
