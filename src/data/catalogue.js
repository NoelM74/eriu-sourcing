/**
 * The definitive product catalogue: one list that drives the header "Products"
 * menu and the full product list on /source/.
 *
 * Every category hub (src/data/sourcingPages.js) must appear in exactly one
 * group below. Product pages from src/data/products.js are attached to their
 * hub automatically by `categoryFullSlug`, so a new product page shows up in
 * the catalogue with no change here. Standalone pages (their own .astro file)
 * go in `extras`.
 *
 * `npm run build` fails if a hub is missing from this file, so the list cannot
 * drift out of date again.
 */
import { sourcingPages } from './sourcingPages.js';
import { products } from './products.js';

const groupsDef = [
  {
    id: 'building',
    label: 'Building & construction',
    sections: [
      { hub: 'construction-materials-from-china', label: 'Construction materials' },
      { hub: 'modular-buildings-from-china', label: 'Modular buildings & sandwich panels' },
      {
        label: 'Modular homes',
        href: '/modular-homes/',
        extras: [
          { label: 'Expandable and foldable home models', href: '/modular-homes/models/' },
          { label: 'Modular home costs', href: '/modular-homes/cost/' },
        ],
      },
      {
        hub: 'glamping-pods-cabins-from-china',
        label: 'Glamping pods & cabins',
        extras: [{ label: '3-pod glamping cabin package', href: '/source/3-pod-glamping-cabin-package-ireland-uk/' }],
      },
      {
        hub: 'building-materials-production-systems-from-china',
        label: 'Building materials production lines',
        extras: [{ label: 'Precast wall-panel and floor-slab lines', href: '/source/precast-wall-panel-floor-slab-lines-from-china/' }],
      },
    ],
  },
  {
    id: 'machinery',
    label: 'Machinery, tools & vehicle parts',
    sections: [
      { hub: 'machinery-from-china', label: 'Heavy machinery' },
      {
        hub: 'construction-machinery-from-china',
        label: 'Construction machinery',
        extras: [{ label: 'Mini excavators and compact machinery', href: '/source/mini-excavators-compact-machinery-from-china/' }],
      },
      {
        hub: 'industrial-workshop-equipment-from-china',
        label: 'Industrial & workshop equipment',
        extras: [{ label: 'CNC cutting tables', href: '/source/cnc-cutting-tables-workshop-equipment-from-china/' }],
      },
      {
        hub: 'logistics-warehouse-equipment-from-china',
        label: 'Warehouse racking & conveyors',
        extras: [{ label: 'Warehouse racking and conveyor systems', href: '/source/warehouse-racking-conveyor-systems-from-china/' }],
      },
      { hub: 'industrial-cutting-tools-from-china', label: 'Industrial cutting tools' },
      { label: 'Parts for Chinese cars (trade only)', href: '/source/parts-for-chinese-cars-wholesale/' },
    ],
  },
  {
    id: 'electronics',
    label: 'Electronics & energy',
    sections: [
      {
        hub: 'electronics-from-china',
        label: 'Electronics & technology',
        extras: [
          { label: 'Phone repair parts for shops', href: '/source/phone-repair-parts-supplier-ireland/' },
          { label: 'Phones and parts, wholesale worldwide', href: '/phone-parts/' },
        ],
      },
      {
        hub: 'ev-chargers-from-china',
        label: 'EV chargers',
        extras: [{ label: 'EV chargers for installers', href: '/source/ev-charger-sourcing-installers-ireland-uk/' }],
      },
      {
        label: 'Home batteries for installers',
        href: '/source/home-battery-storage-installers-ireland/',
      },
      {
        label: 'Fibre optic cable',
        href: '/source/fiber-optic-cable/',
        extras: [
          { label: 'G.657.A2 bend-insensitive fibre', href: '/source/fiber-optic-cable/g657a2/' },
          { label: 'OPGW optical ground wire', href: '/source/fiber-optic-cable/opgw/' },
        ],
      },
    ],
  },
  {
    id: 'furniture',
    label: 'Furniture & fit-out',
    sections: [
      { hub: 'furniture-from-china', label: 'Furniture' },
      { hub: 'hospitality-fitout-from-china', label: 'Hotel & restaurant fit-out' },
    ],
  },
  {
    id: 'consumer',
    label: 'Consumer goods & private label',
    sections: [
      { hub: 'hair-and-beauty-from-china', label: 'Hair & beauty' },
      { hub: 'pet-supplies-from-china', label: 'Pet supplies' },
      { hub: 'commercial-inflatables-from-china', label: 'Commercial inflatables' },
      { label: 'Private label products', href: '/source/private-label-from-china-ireland/' },
      { label: 'Stock for retailers & wholesalers', href: '/source/retail-wholesale-from-china-ireland/' },
      {
        hub: 'packaging-from-china',
        label: 'Packaging & glass jars',
        extras: [{ label: 'Custom packaging and printing', href: '/source/custom-packaging-printing-china-ireland/' }],
      },
      { label: 'Injection moulding & tooling', href: '/source/injection-moulding-tooling-china-ireland/' },
    ],
  },
];

// Fail the build if a hub is missing or listed twice.
const listed = groupsDef.flatMap((g) => g.sections.map((s) => s.hub).filter(Boolean));
for (const p of sourcingPages) {
  const n = listed.filter((h) => h === p.slug).length;
  if (n !== 1) throw new Error(`catalogue.js: hub "${p.slug}" is listed ${n} times (must be exactly once)`);
}
for (const h of listed) {
  if (!sourcingPages.some((p) => p.slug === h)) throw new Error(`catalogue.js: unknown hub "${h}"`);
}

export const catalogue = groupsDef.map((g) => ({
  ...g,
  href: `/source/#${g.id}`,
  sections: g.sections.map((s) => {
    const items = s.hub
      ? products
          .filter((p) => p.categoryFullSlug === s.hub)
          .map((p) => ({ label: p.shortName ?? p.h1, href: `/source/${p.categorySlug}/${p.slug}/` }))
      : [];
    return {
      label: s.label,
      href: s.href ?? `/source/${s.hub}/`,
      items: [...items, ...(s.extras ?? [])],
    };
  }),
}));

/** Total number of product and category pages listed, for headings. */
export const catalogueCount = catalogue.reduce(
  (n, g) => n + g.sections.reduce((m, s) => m + 1 + s.items.length, 0),
  0,
);
