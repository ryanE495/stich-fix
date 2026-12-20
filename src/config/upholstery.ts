/**
 * Upholstery line: one source for the hub (/upholstery/), the cost page
 * (/upholstery/cost/), the homepage "Seats, booths & cushions" block, the
 * footer column, and the city-page upholstery sections.
 *
 * Scope is commercial seating, UTV/ATV, snowmobile, boat and RV seats,
 * cushions and pads. No car or truck interiors, and no residential furniture.
 */

export const UPHOLSTERY_HUB = '/upholstery/';
export const UPHOLSTERY_COST = '/upholstery/cost/';
export const BOOTH_PAGE = '/services/restaurant-booth-barstool-recover/';

/** Cards on the hub's "What I upholster" grid. */
export const upholsteryCards = [
  {
    title: 'Restaurant booths & bar stools',
    body: 'Booth seats, backs and bar stool tops in commercial vinyl, done in batches around your service hours.',
    href: BOOTH_PAGE,
  },
  {
    title: 'UTV & ATV seats',
    body: 'Sun-cracked vinyl and flat foam on side-by-sides and ATVs, one seat or a whole rental fleet.',
    href: '/services/utv-seat-upholstery/',
  },
  {
    title: 'Snowmobile seats',
    body: 'Cold-rated vinyl and multi-panel pattern work, so the seat doesn’t split again next winter.',
    href: '/services/snowmobile-seat-recover/',
  },
  {
    title: 'Boat cushions & bimini tops',
    body: 'Marine vinyl on seats and cushions, plus bimini fabric, seams and zippers.',
    href: '/services/boat-seat-cushion-bimini-repair/',
  },
  {
    title: 'Gym & fitness pads',
    body: 'Benches, machine pads and tables re-covered in commercial vinyl, with new foam where it’s packed flat.',
    href: '/services/gym-pad-reupholstery/',
  },
  {
    title: 'RV & camper cushions',
    body: 'Dinette and bed cushions rebuilt with new foam and covers. See a recent camper cushion job.',
    href: '/portfolio/camper-cushion-rebuild/',
  },
] as const;

/**
 * Price list for the cost page and the hub's short table.
 * `short: true` rows also show on the hub. UTV, snowmobile, boat and gym
 * ranges match the Services & Pricing page (config/services.ts).
 */
export const upholsteryPrices: { item: string; price: string; short?: boolean }[] = [
  { item: 'Restaurant booth seat (per seat section)', price: '$250 – $400 per seat section', short: true },
  { item: 'Booth back', price: '$150 – $300' },
  { item: 'Bar stool (seat only)', price: '$75 – $125', short: true },
  { item: 'Dining/restaurant chair seat', price: '$50 – $90' },
  { item: 'UTV / ATV seat', price: '$120 – $200 per seat', short: true },
  { item: 'Snowmobile seat', price: '$150 – $350', short: true },
  { item: 'Boat cushion', price: '$60 – $180', short: true },
  { item: 'RV / camper cushion', price: '$100 – $200 each' },
  { item: 'Gym pad (bench / table)', price: '$75 – $180', short: true },
  { item: 'New foam', price: 'Quoted per piece, about $40 – $100' },
];

/** The four homepage cards, in the brief's order. */
export const homeUpholsteryCards = [
  { title: 'Booths & bar stools', body: 'Restaurant and bar seating re-covered in batches, so your floor stays open.', href: BOOTH_PAGE, photoSlug: null },
  { title: 'UTV & snowmobile seats', body: 'Cracked vinyl and flat foam rebuilt on side-by-sides, ATVs and sleds.', href: '/services/utv-seat-upholstery/', photoSlug: 'atv-seat-re-upholstery-full-restoration-from-bare-foam' },
  { title: 'Boat cushions', body: 'Marine vinyl on seats and cushions that sit in the sun all summer.', href: '/services/boat-seat-cushion-bimini-repair/', photoSlug: null },
  { title: 'Gym pads', body: 'Benches and machine pads re-covered without replacing the machine.', href: '/services/gym-pad-reupholstery/', photoSlug: null },
] as const;
