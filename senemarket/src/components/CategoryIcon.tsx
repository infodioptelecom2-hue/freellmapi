import {
  Armchair, Baby, Bike, Briefcase, Building2, Car, Package, Shirt, Smartphone, Sparkles, Sprout, Wrench,
  type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
  Armchair, Baby, Bike, Briefcase, Building2, Car, Package, Shirt, Smartphone, Sparkles, Sprout, Wrench,
};

export function CategoryIcon({ name, className }: { name: string; className?: string }) {
  const Icon = icons[name] ?? Package;
  return <Icon className={className} aria-hidden />;
}
