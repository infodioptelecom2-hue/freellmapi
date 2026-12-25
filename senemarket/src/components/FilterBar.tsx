import { filtersHref, type Filters } from '@/lib/filters';
import { navigate } from '@/lib/router';

const PRICE_STEPS = [25_000, 100_000, 500_000, 1_000_000, 10_000_000];
const numberFormat = new Intl.NumberFormat('fr-FR');

export function FilterBar({ filters, cities }: { filters: Filters; cities: string[] }) {
  const update = (change: Partial<Filters>) =>
    navigate(filtersHref({ ...filters, ...change }), { replace: true });

  const selects: { key: keyof Filters; label: string; options: [string, string][] }[] = [
    { key: 'ville', label: 'Ville', options: [['', 'Toutes les villes'], ...cities.map((c): [string, string] => [c, c])] },
    { key: 'etat', label: 'État', options: [['', 'Neuf et occasion'], ['neuf', 'Neuf'], ['occasion', 'Occasion']] },
    {
      key: 'max',
      label: 'Prix maximum',
      options: [['', 'Tous les prix'], ...PRICE_STEPS.map((p): [string, string] => [String(p), `${numberFormat.format(p)} FCFA`])],
    },
    { key: 'tri', label: 'Trier par', options: [['', 'Plus récentes'], ['prix-asc', 'Prix croissant'], ['prix-desc', 'Prix décroissant']] },
  ];

  return (
    <div className="grid grid-cols-2 items-end gap-3 lg:grid-cols-5">
      {selects.map(({ key, label, options }) => (
        <label key={key} className="text-sm font-semibold">
          <span className="mb-1 block">{label}</span>
          <select className="field font-normal" value={filters[key]} onChange={(e) => update({ [key]: e.target.value })}>
            {options.map(([value, text]) => (
              <option key={value} value={value}>
                {text}
              </option>
            ))}
          </select>
        </label>
      ))}
      <label className="col-span-2 flex h-11 cursor-pointer items-center gap-3 text-sm font-semibold lg:col-span-1">
        <input
          type="checkbox"
          checked={filters.troc === '1'}
          onChange={(e) => update({ troc: e.target.checked ? '1' : '' })}
          className="h-5 w-5 accent-sn-green-600"
        />
        Troc possible uniquement
      </label>
    </div>
  );
}
