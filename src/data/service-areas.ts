/**
 * Service area data — drives the dynamic /service-areas/[slug] pages,
 * the nav dropdown, the footer list, and the homepage internal-linking strip.
 *
 * Hero images are reused from the existing Supabase image set; do not add
 * new images here without coordinating with the rest of the site.
 */

export const HERO = {
  sewing: 'https://bswmrfxdadcmuyhmsagv.supabase.co/storage/v1/object/public/portfolio-images/sewing-hero.webp',
  ryan: 'https://bswmrfxdadcmuyhmsagv.supabase.co/storage/v1/object/public/portfolio-images/about-ryan-sewing.webp',
  shop: 'https://bswmrfxdadcmuyhmsagv.supabase.co/storage/v1/object/public/portfolio-images/about-sewing-hero.webp',
} as const;

/** One repair line in a city's own service groups. */
export interface CityServiceItem {
  name: string;
  body: string;
  href?: string;
}

export interface CityServiceGroup {
  heading: string;
  items: CityServiceItem[];
}

export interface ServiceArea {
  slug: string;
  cityName: string;
  state: string;
  region: string;
  localContext: string;
  localServiceFocus: string;
  driveTime: string;
  pickupNote: string;
  heroImage: string;
  heroImageAlt: string;
  metaTitle: string;
  metaDescription: string;
  /*
   * Optional per-city overrides. A city that sets none of these renders the
   * shared template exactly as before. They exist for towns whose search
   * intent differs enough from the template to need their own framing —
   * Telluride, where most impressions are ski-related.
   */
  /** Replaces "Gear & Canvas Repair in <em>City, Colorado</em>". */
  h1?: { lead: string; em: string };
  /** Replaces the italic tagline under the H1. */
  tagline?: string;
  /** Replaces the universal service list with grouped, described repairs. */
  serviceGroups?: CityServiceGroup[];
  /** One plain sentence on what the shop doesn't do, shown under the service groups. */
  notOffered?: string;
  /** Replaces the four logistics cards with numbered how-it-works steps. */
  howItWorks?: { title: string; body: string }[];
  /** Replaces the closing CTA paragraph. */
  ctaBody?: string;
  /**
   * Towns this page covers. Listed in the LocalBusiness areaServed schema, and
   * portfolio jobs whose Location is one of these show as local work.
   */
  servedTowns?: string[];
  /** Page-specific questions, rendered with FAQPage schema. */
  faqs?: { q: string; a: string }[];
  /**
   * "Upholstery for <City>" section, written for that town. Only Montrose,
   * Delta and Grand Junction have one for now.
   */
  upholstery?: string;
}

export const universalServices = [
  'Tipi & Wall Tent Repair',
  'UTV & Snowmobile Seat Re-upholstery',
  'Boat Cushions & Biminis',
  'RV Awning Modifications',
  'Gym Pad Re-upholstery',
  'Firehouse & Wildland Gear',
  'Commercial Canvas',
  'Custom Sun Shades',
] as const;

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'montrose-co',
    cityName: 'Montrose',
    state: 'CO',
    region: 'Uncompahgre Valley',
    localContext:
      "Montrose sits in the heart of the Uncompahgre Valley, 25 minutes down US-50 from the shop in Delta, between the San Juan Mountains and the Grand Mesa. It's the gateway to the Black Canyon of the Gunnison, with a deep working-ranch culture, a strong UTV and side-by-side scene, and serious hunting and fishing communities up and down the valley. Whether you're patching a wall tent before elk season, re-covering UTV seats after a summer of trail riding, or getting a sun shade made for the patio before July, gear lives a hard life around here. Having an industrial sewer that close means you're not boxing it up and shipping it out of state.",
    localServiceFocus:
      'Montrose locals lean into the full Western Slope range — big-game hunting, ranch work, snowmobiling, and back-country UTV exploration. That means a heavy mix of canvas wall tents and tipis, ATV/UTV and snowmobile seats, sun shades, and ranch tarps coming through the shop. The same industrial walking-foot machine handles all of it: canvas, webbing, and heavy vinyl up to about four layers thick.',
    driveTime: 'About 25 minutes southeast on US-50',
    pickupNote: 'Free pickup — text to schedule',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing machine stitching heavy canvas in the Western Slope Stitchworks workshop',
    metaTitle: 'Upholstery & Canvas Repair in Montrose, CO | Stitchworks',
    metaDescription:
      'Upholstery and canvas repair in Montrose, CO: restaurant booths, bar stools, UTV and snowmobile seats, tents and tipis. 25 min from Delta. Free pickup.',
    h1: { lead: 'Upholstery & Canvas Repair in', em: 'Montrose, Colorado' },
    upholstery:
      'Montrose has a lot of seats that get used hard. Restaurants and bars along Main Street and Townsend Avenue run their booths and bar stools through lunch and dinner every day, and the vinyl shows it. I reupholster them in batches, a few seats at a time, so the dining room never comes up short. Gyms around town send in bench and machine pads that have split at the edges. And plenty of Montrose side-by-sides and snowmobiles head up onto the Uncompahgre Plateau or over toward Silverton, which is rough on seats: sun-cracked vinyl in summer, split seams in the cold. Those get re-covered, with new foam where the old stuff has packed flat. Pickup and drop-off in Montrose are free, 25 minutes from the shop in Delta. Text a photo and you’ll have a quote within 24 hours.',
  },
  {
    slug: 'delta-co',
    cityName: 'Delta',
    state: 'CO',
    region: 'Delta County',
    localContext:
      'Delta County covers a lot of different ground. Delta sits where the Gunnison and Uncompahgre rivers meet, Orchard City and Cedaredge climb toward the Grand Mesa, and Hotchkiss, Paonia, and Crawford make up the North Fork country. Between them it’s orchards and hay ground, elk camps on the Mesa, and float trips through the Gunnison Gorge, and all of it is hard on canvas, vinyl, and webbing. The shop is right here in Delta, so getting gear in and back out is quick.',
    localServiceFocus:
      'Most of what comes in from Delta County is working gear. Wall tents and tipis from Grand Mesa hunting camps, with torn doors, stove-jack burns, and failed zippers. Booths and bar stools from local restaurants with cracked vinyl and flat foam. Orchard and ag tarps that need new grommets and patched corners after a season of wind, and UTV and ATV seats split by sun and ranch work. It all runs on the same machine, so a truckload of unrelated repairs can come in on one trip and go back together.',
    driveTime: 'Right here in town — same-day pickup is usually possible',
    pickupNote: 'Free local pickup any day of the week',
    heroImage: HERO.shop,
    heroImageAlt: 'Canvas and gear repair workbench serving Delta, CO and Delta County',
    metaTitle: 'Upholstery & Canvas Repair in Delta, CO | Stitchworks',
    metaDescription:
      'Upholstery, tent and seat repair in Delta, CO. Minutes from the shop — text a photo for a quote in 24 hrs, free local pickup.',
    h1: { lead: 'Upholstery & Canvas Repair in', em: 'Delta, Colorado' },
    upholstery:
      'The shop is here in Delta, so upholstery from town turns around fast. Local restaurants and cafés can drop off a stack of booth cushions or bar stools on the way in, or I’ll pick them up and bring them back around your hours, free. Ranch UTVs and side-by-sides come in with seats split by sun and daily work, and they go back out with fresh vinyl and new foam where the old foam is flat. Boat cushions from Gunnison Gorge float trips and camper cushions get the same treatment. Being local means one torn booth seat doesn’t have to wait for a route day. Most Delta jobs are back in 3–7 days, and small ones are often quicker. Pickup and drop-off in Delta are free. Text a photo and you’ll have a quote within 24 hours.',
    tagline:
      'Tents, tarps, and seats for Delta, Cedaredge, Orchard City, Hotchkiss, Paonia, and Crawford — from a shop right here in Delta.',
    serviceGroups: [
      {
        heading: 'Hunting camp & canvas',
        items: [
          {
            name: 'Wall Tents & Tipis',
            body: 'Matched canvas patches, door zippers, stove jacks, and window flaps for Grand Mesa elk camps and outfitter drop camps.',
            href: '/services/canvas-tent-repair/',
          },
          {
            name: 'Ag & Orchard Tarps',
            body: 'Torn corners patched, hems re-sewn, and new grommets set on canvas and vinyl tarps.',
            href: '/services/tarp-bivy-shelter-repair/',
          },
        ],
      },
      {
        heading: 'Shade & upholstery',
        items: [
          {
            name: 'Custom Sun Shades',
            body: 'Made-to-fit sun shades for patios, porches and fruit stands, sewn to your measurements.',
            href: '/custom-builds/sun-shades/',
          },
          {
            name: 'Restaurant Booths & Bar Stools',
            body: 'Booth seats and bar stool tops re-covered in commercial vinyl, done around your hours.',
            href: '/services/restaurant-booth-barstool-recover/',
          },
        ],
      },
      {
        heading: 'Seats',
        items: [
          {
            name: 'UTV & ATV Seats',
            body: 'Cracked and torn seats re-covered on side-by-sides and ATVs that see ranch work and trail miles.',
            href: '/services/utv-seat-upholstery/',
          },
          {
            name: 'Boat Seats & Biminis',
            body: 'Boat cushions re-covered and bimini tops fitted with new zippers.',
          },
        ],
      },
    ],
    ctaBody:
      'Tent back from elk camp with a torn door, a tarp that lost its grommets, or a UTV seat split down the middle? Text me a photo from Delta County and I’ll come back inside 24 hours with a real number and a turnaround date.',
    servedTowns: ['Delta', 'Cedaredge', 'Orchard City', 'Hotchkiss', 'Paonia', 'Crawford'],
    faqs: [
      {
        q: 'Where is the shop?',
        a: 'Right here in Delta. Drop gear off, or text to schedule a free pickup anywhere in town.',
      },
      {
        q: 'Do you pick up in Cedaredge, Hotchkiss, Paonia, and Crawford?',
        a: 'Yes. Pickup in Delta is free. Cedaredge, Orchard City, Hotchkiss, Paonia, and Crawford are get pickup for a route fee — text to schedule, or drop gear at the shop when you’re in Delta.',
      },
      {
        q: 'Can you fix a wall tent before hunting season?',
        a: 'Most jobs turn around in 3–7 days. If camp is coming up fast, say so when you text the photo. Rush work is available, and I’ll tell you honestly whether it can make it.',
      },
      {
        q: 'Do you repair ag and orchard tarps?',
        a: 'Yes. Canvas and vinyl tarps get patched, re-hemmed, and fitted with new grommets, whether they cover hay, equipment, or a load in the truck bed. Text a photo and you’ll have a quote within 24 hours.',
      },
    ],
  },
  {
    slug: 'olathe-co',
    cityName: 'Olathe',
    state: 'CO',
    region: 'Uncompahgre Valley',
    localContext:
      "Olathe is the small ag community sitting between Montrose and Delta — best known for sweet corn, and just as well known among locals for the hunting and ranching culture that runs through every block. It's a town where most gear has a working purpose: a tarp on the back of a flatbed, a wall tent waiting for September, a UTV seat that's seen too many summer days. Olathe is close enough to the shop that a torn piece of canvas can come in on a Monday and go back home fixed by the end of the week — sometimes faster.",
    localServiceFocus:
      "Olathe gear runs working-ag and hunting-heavy. Wall tents and tarps for elk season, ranch and farm canvas, UTV and side-by-side seats that take a beating year-round, and the occasional waterfowl blind from someone hitting the river. The shop's industrial machine handles all of it on the same setup — heavy canvas one minute, ballistic nylon the next — so a one-trip drop-off usually covers everything you've got that's torn.",
    driveTime: 'About 15 minutes down US-50 from our Delta shop',
    pickupNote: 'Free local pickup, same-day or next-day',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing machine stitching canvas tarp for Olathe, CO ag and hunting customers',
    metaTitle: 'Gear Repair Olathe CO | Wall Tent, Tarp & UTV Seat Repair',
    metaDescription:
      'Industrial gear and canvas repair for Olathe, CO. Wall tents, ranch canvas, and UTV seats. 15 min from our Delta shop. Free local pickup.',
  },
  {
    slug: 'ridgway-co',
    cityName: 'Ridgway',
    state: 'CO',
    region: 'San Juan Mountains gateway',
    localContext:
      "Ridgway is the gateway to the San Juans — the last real town before Highway 550 starts climbing toward Ouray and the high country beyond. The community has grown around outdoor recreation: backcountry skiers staging for the Sneffels Range, climbers headed into the Mount Sneffels Wilderness, and a year-round culture of people whose gear actually does work. The mix here skews technical: backcountry shelters and ultralight tarps that take a beating above treeline, and the river-rafting crews running the Uncompahgre and the Gunnison through the summer. Sending it out of state for repair is a non-starter when the season is two weeks away.",
    localServiceFocus:
      "Ridgway customers lean into technical mountain gear — climbing-adjacent gear (the auxiliary stuff, not life-safety gear), backcountry shelters, and ultralight tarps. There's a strong river community pushing gear hard each summer, plus a steady run of UTV/ATV repairs from folks exploring the Cimarron and Owl Creek country. The machine setup at the shop handles all of it without compromise — same setup, all weights of fabric.",
    driveTime: 'About 55 minutes south, through Montrose on Highway 550',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.shop,
    heroImageAlt: 'Industrial sewing repair for Ridgway, CO backcountry gear, tents and seats',
    metaTitle: 'Gear Repair Ridgway CO | Tent, Tarp & UTV Seat Repair',
    metaDescription:
      'Industrial gear repair for Ridgway, CO. Backcountry shelters, ultralight tarps, wall tents and UTV seats. 55 min from Delta. Pickup for a route fee.',
  },
  {
    slug: 'ouray-co',
    cityName: 'Ouray',
    state: 'CO',
    region: 'San Juan Mountains',
    localContext:
      "Ouray earned its reputation honestly — the Switzerland of America, the ice climbing capital of North America, and one of the more technical outdoor communities you'll find anywhere in Colorado. People here own real gear and use it. The Ice Park draws climbers from around the world every winter, the alpine routes in the Sneffels and the surrounding San Juans pull mountaineers into the high country year-round, and the network of jeep roads above town runs a serious community of UTV and side-by-side traffic through the summer. The gear that comes out of Ouray tends to be technical, well-loved, and worth the cost of fixing rather than replacing.",
    localServiceFocus:
      'Ouray gear is technical — alpine tents and bivys, wall tents for hunting camps, sun shades for decks and lodges, and the abused side-by-side seats of every guide rig in the area. We work on all the auxiliary gear (not life-safety hardware) — restitching hauling straps, replacing worn webbing, and patching shelters. The shop is also a regular stop for jeep tour operators with seat upholstery that won’t survive another summer.',
    driveTime: 'About 1 hour 10 minutes south, through Montrose and Ridgway',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing machine repairing alpine gear for Ouray, CO mountaineers',
    metaTitle: 'Gear Repair Ouray CO | Alpine Tent & UTV Seat Repair',
    metaDescription:
      'Industrial gear repair for Ouray, CO. Alpine tents, bivys, wall tents, sun shades and UTV seats. 1 hr 10 from Delta. Pickup for a route fee.',
  },
  {
    slug: 'telluride-co',
    cityName: 'Telluride',
    state: 'CO',
    region: 'San Juan Mountains',
    localContext:
      'Telluride runs on two seasons, and both are hard on gear. Summer brings the hikers, climbers, river trips, festival weekends and decks that need shade, and the outfitters keep going into the fall hunting season. Winter puts snowmobiles to work on the backcountry roads. The shop is in Delta, about an hour and forty-five minutes away by way of Montrose and Dallas Divide, and everything that comes in is sewn by one person on an industrial machine.',
    localServiceFocus:
      'In a two-season town, timing is half the job. Sun shades are worth ordering in the spring so they’re up before the summer crowds. Wall tents fit best into the shoulder seasons, before hunting camps go up, and snowmobile seats are easiest to get done in the off-season so they’re ready for the first snow. If something fails the week of a trip, text a photo anyway. Rush work is available, and I’ll tell you honestly whether it can turn around in time.',
    driveTime: 'About 1 hour 45 minutes south, through Montrose and over Dallas Divide',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.shop,
    heroImageAlt: 'Inside the Western Slope Stitchworks repair shop, which serves Telluride, CO',
    metaTitle: 'Tent, Sun Shade & Seat Repair – Telluride, CO | Stitchworks',
    metaDescription:
      'Wall tent, sun shade, and UTV and snowmobile seat repair for Telluride, CO. Text a photo for a quote in 24 hrs. Pickup for a route fee.',
    h1: { lead: 'Tent, Sun Shade & Seat Repair', em: 'for Telluride' },
    tagline: 'Wall tents, sun shades, and seats — sewn repair for Telluride, from a shop in Delta.',
    serviceGroups: [
      {
        heading: 'Canvas & shade',
        items: [
          {
            name: 'Wall Tents & Tipis',
            body: 'Matched canvas patches, zippers, stove jacks, and window flaps for hunting camps and summer basecamps.',
            href: '/services/canvas-tent-repair/',
          },
          {
            name: 'Custom Sun Shades',
            body: 'Made-to-fit sun shades for decks, patios and terraces, cut and sewn to your measurements.',
            href: '/custom-builds/sun-shades/',
          },
          {
            name: 'Straps & Webbing',
            body: 'Tie-downs, carry straps, and buckles re-sewn or replaced.',
            href: '/services/strap-webbing-repair/',
          },
        ],
      },
      {
        heading: 'Seats',
        items: [
          {
            name: 'UTV & Snowmobile Seats',
            body: 'Torn and cracked seats re-covered on side-by-sides for summer roads and snowmobiles for winter.',
            href: '/services/utv-seat-upholstery/',
          },
        ],
      },
    ],
    notOffered:
      'I don’t tune skis or repair bases and edges — for that, see a Telluride ski shop. If it’s sewn, bring it here.',
    howItWorks: [
      { title: 'Text a Photo', body: 'Send a photo of the damage. One picture usually tells me what’s involved.' },
      { title: 'Quote in 24 Hours', body: 'An honest number and a turnaround date, with no fee to ask.' },
      { title: 'Pickup from Telluride', body: 'Text to schedule pickup for a route fee. The shop is about an hour and forty-five minutes away, over Dallas Divide.' },
      { title: 'Back in 3–7 Days', body: 'Most jobs are done in 3–7 days, and rush work is available. Your gear comes back the same way it left.' },
    ],
    ctaBody:
      'A wall tent that needs work before hunting season, a sun shade for the deck, or a snowmobile seat that split last winter? Text me a photo from Telluride and I’ll come back inside 24 hours with a real number and a turnaround date.',
  },
  {
    slug: 'grand-junction-co',
    cityName: 'Grand Junction',
    state: 'CO',
    region: 'Grand Valley',
    localContext:
      "Grand Junction is the largest city in the region and the practical hub of the Western Slope's outdoor economy. It's the staging point for Ruby/Horsethief and Westwater raft launches, the home of the Lunch Loops mountain bike system, and the closest urban support for the wine country and orchards stretched along the Colorado River. That means a wide mix of gear running through the shop — wall tents for hunting season, river guides' commercial canvas, sun shades for patios and decks, and the awnings, restaurant booths, and gym pads that come with a city this size. Working with a local industrial sewer cuts shipping out of the equation — most repairs go from drop-off to done inside a week.",
    localServiceFocus:
      "Grand Junction's gear runs across the full spectrum. Wall tents from outfitters, sun shades from homeowners and wineries, and UTV seats from the desert trails; commercial awnings, restaurant booths, and gym pad re-upholstery from the city's larger commercial scene. The shop runs heavy canvas, ballistic nylon, and vinyl on the same setup, so commercial-account work and personal gear repair share the same bench, the same machine, and the same turnaround.",
    driveTime: 'About 45 minutes northwest on US-50',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing machine stitching canvas for Grand Junction, CO customers',
    metaTitle: 'Upholstery & Canvas Repair in Grand Junction, CO | Stitchworks',
    metaDescription:
      'Upholstery and canvas repair in Grand Junction, CO: restaurant booths, bar stools, gym pads, UTV seats and sun shades. Pickup for a route fee.',
    h1: { lead: 'Upholstery & Canvas Repair in', em: 'Grand Junction, Colorado' },
    upholstery:
      'Grand Junction has the biggest dining and fitness scene on the Western Slope. Restaurants and breweries along downtown Main Street, bars that run late, and gyms with a floor full of benches all wear through vinyl faster than anywhere else I work. I take Grand Junction upholstery jobs in batches: booth seats, bar stools and gym pads picked up a few at a time and returned together, so you’re never short on seats. Grand Junction gets pickup for a route fee, waived on jobs over $500, or we can meet up when I’m in town. Bigger commercial jobs get scheduled ahead, so pickup lands on your slow days. UTV and boat seats from around the Grand Valley can come in on the same pickup. Text a photo and you’ll have a quote within 24 hours.',
  },
  {
    slug: 'fruita-co',
    cityName: 'Fruita',
    state: 'CO',
    region: 'Grand Valley',
    localContext:
      "Fruita has built a national name on mountain biking — 18 Road, the Kokopelli, the Lunch Loops a few miles east — and the town's bike-shop and outdoor-gear culture runs deep. It's also one of the closer towns to the Ruby/Horsethief stretch of the Colorado, which means rafters and river guides cycle through gear at a steady summer clip. The growing food and wine economy adds restaurant and commercial canvas to the mix. Whatever you're riding or running, gear here gets used hard — and getting it fixed locally rather than mailed away saves the kind of time that matters when the next trip is on the calendar.",
    localServiceFocus:
      'Fruita sends through a steady mix of desert and river-town work — UTV and side-by-side seats from the traffic out toward the Book Cliffs, wall tents for hunting season, and sun shades for patios that bake all summer. Same shop, same machine, same person — all of it gets handled together rather than rotated through subcontractors.',
    driveTime: 'About 1 hour northwest, past Grand Junction',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.shop,
    heroImageAlt: 'Industrial sewing repair for Fruita, CO mountain biking and rafting community',
    metaTitle: 'Gear Repair Fruita CO | UTV Seat, Tent & Sun Shade Repair',
    metaDescription:
      'Gear and canvas repair for Fruita, CO. UTV seats, wall tents, sun shades and tarps. 1 hr from Delta. Pickup for a route fee.',
  },
  {
    slug: 'cedaredge-co',
    cityName: 'Cedaredge',
    state: 'CO',
    region: 'Grand Mesa gateway',
    localContext:
      "Cedaredge sits at the foot of the Grand Mesa, the gateway town for one of the largest flat-topped mountains in the world and a year-round outdoor playground. Hunting and fishing on the Mesa pull people through every season — elk and deer in the fall, ice fishing through the winter, lake trout and trout streams through summer. It's a small ag community at heart, with orchard country running down the slope toward the North Fork. Gear here lives in harsh sun half the year and snow the other half, which means it tears, fades, and breaks at a steady clip — and getting it fixed locally is a real consideration.",
    localServiceFocus:
      "Cedaredge gear is ag- and hunting-heavy. Wall tents headed for the Mesa, ice fishing shelters that need patching every spring, ranch and orchard tarps, and the regular flow of UTV and side-by-side seats that come with high-elevation summer use. Snowmobile seats too — most of the Mesa snowmobile community stages through here. The shop's industrial walking-foot machine handles canvas, vinyl, and webbing without rotation through different setups.",
    driveTime: 'About 20 minutes north, toward the Grand Mesa',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing machine repairing wall tent for Cedaredge, CO Grand Mesa hunting customers',
    metaTitle: 'Gear Repair Cedaredge CO | Wall Tent & Snowmobile Seat Repair',
    metaDescription:
      'Industrial gear repair for Cedaredge, CO. Wall tents, snowmobile seats, ranch canvas, UTV upholstery. 20 min from Delta. Pickup for a route fee.',
  },
  {
    slug: 'hotchkiss-co',
    cityName: 'Hotchkiss',
    state: 'CO',
    region: 'North Fork Valley',
    localContext:
      "Hotchkiss is the working heart of the North Fork Valley — small ranches, organic farms, vineyards and the food-and-wine economy that's grown up alongside them, and the old-line ranching community that's been there longer than any of it. The valley runs hunting hard in the fall, with deep elk and deer country on either side. Gear here covers a wide range: working ranch canvas, organic-farm structures, hunting wall tents, UTV and side-by-side seats from ranch work, and the occasional commercial canvas job from a vineyard or restaurant. A 25-minute drive to the shop in Delta is short enough that fixing it locally beats every alternative.",
    localServiceFocus:
      "Hotchkiss gear runs working-ag and hunting-heavy, with a small but distinct food-and-wine commercial canvas thread running through it. Wall tents, ranch tarps, irrigation gear, sun shades, and UTV seats beaten up by ranch work — all common visitors to the bench. The shop's setup runs heavy canvas, webbing, and vinyl on the same machine, which means a one-trip North Fork drop-off can usually clear a whole pile.",
    driveTime: 'About 25 minutes east on Highway 92',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.shop,
    heroImageAlt: 'Industrial sewing machine repairing ranch canvas for Hotchkiss, CO North Fork customers',
    metaTitle: 'Gear Repair Hotchkiss CO | Ranch Canvas & Hunting Tent Repair',
    metaDescription:
      'Industrial gear repair for Hotchkiss, CO. Wall tents, ranch canvas, tarps and UTV seats. 25 min from Delta. Pickup for a route fee.',
  },
  {
    slug: 'paonia-co',
    cityName: 'Paonia',
    state: 'CO',
    region: 'North Fork Valley',
    localContext:
      "Paonia has its own identity inside the North Fork — organic agriculture, fruit orchards, an active food-and-wine community, and a working coal-country backbone that's been transitioning hard for the last decade. The land around it pulls hunters into deep elk and deer country every fall, and the Gunnison and North Fork rivers see steady traffic through the summer. Locals here run gear hard across an unusually wide range — a single household might own a wall tent, a packraft, a UTV, and a commercial farm awning all at once. Having a local industrial sewer means none of that gear has to ship to Salt Lake or Denver and wait in someone else's queue for three weeks.",
    localServiceFocus:
      "Paonia gear is wide-spectrum — wall tents, ranch tarps, UTV seats, sun shades, and the occasional vineyard canvas job. The shop's industrial walking-foot setup handles all of it without rotation, which keeps turnaround tight even when a Paonia drop-off includes four unrelated repairs in one trip.",
    driveTime: 'About 35 minutes east into the North Fork',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing repair for Paonia, CO North Fork ranch community',
    metaTitle: 'Gear Repair Paonia CO | Wall Tent & Ranch Canvas Repair',
    metaDescription:
      'Industrial gear repair for Paonia, CO. Wall tents, ranch canvas, sun shades and UTV seats. 35 min from Delta. Pickup for a route fee.',
  },
  {
    slug: 'crested-butte-co',
    cityName: 'Crested Butte',
    state: 'CO',
    region: 'Gunnison Valley',
    localContext:
      "Crested Butte runs on technical outdoor recreation. It's a high-alpine ski town in the winter, one of the original cradles of mountain biking in the summer, and an outdoor-industry-adjacent community year-round. People here own gear because they use it — every weekend, every weekday, every season. The backcountry off Kebler Pass and Cement Creek keeps snowmobiles and touring gear working into the spring. Add a strong climbing, fly-fishing, and packrafting community and you've got one of the more demanding gear scenes on the Western Slope. Repair-friendly gear is part of the local culture.",
    localServiceFocus:
      'Crested Butte sends through technical gear — alpine bivys, wall tents, and high-end gear that needs webbing rebuilt. Snowmobile and UTV seats, sun shades for decks, and the occasional commercial outfitter canvas job round out the rest. The shop runs canvas, ballistic nylon, and heavy webbing on the same machine, so a multi-piece drop-off from one CB customer goes through together rather than getting split up.',
    driveTime: 'About 2 hours 15 minutes east, through Montrose and Gunnison',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.shop,
    heroImageAlt: 'Industrial sewing repair for Crested Butte, CO mountain biking and ski touring community',
    metaTitle: 'Gear Repair Crested Butte CO | Tent, Seat & Alpine Gear Repair',
    metaDescription:
      'Industrial gear repair for Crested Butte, CO. Alpine bivys, wall tents, snowmobile seats and sun shades. 2 hr 15 from Delta. Pickup for a route fee.',
  },
  {
    slug: 'gunnison-co',
    cityName: 'Gunnison',
    state: 'CO',
    region: 'Gunnison Valley',
    localContext:
      "Gunnison is hunting and fishing country at its best — an agricultural valley, a college town built around Western Colorado University, and the supply hub for one of the most serious outfitter communities in the state. The Taylor and Gunnison Rivers, the East River, and the high lakes off Crested Butte's south end keep fly anglers moving year-round; the surrounding GMUs run elk and deer hunting at a national-draw level every fall. Gear here is functional, beat-up, and worth fixing — that's the working-class outdoor culture of the valley. Outfitters running camp gear, hunters running wall tents, and ranchers running canvas tarps are all part of the same regular rotation through the shop.",
    localServiceFocus:
      "Gunnison gear is hunting and fishing-heavy. Wall tents and outfitter canvas headed for the high country every fall, drift boat covers and bimini work for the Taylor and Gunnison rivers, and the occasional commercial repair from a guide service. The shop's industrial walking-foot machine, set up to handle the heaviest layers, keeps turnaround tight even when a single outfitter drops off ten pieces at once.",
    driveTime: 'About 1 hour 40 minutes east, through Montrose on Highway 50',
    pickupNote: 'Pickup for a route fee — text to schedule',
    heroImage: HERO.sewing,
    heroImageAlt: 'Industrial sewing repair for Gunnison, CO hunting and fishing outfitter community',
    metaTitle: 'Gear Repair Gunnison CO | Wall Tent & Outfitter Canvas Repair',
    metaDescription:
      'Industrial gear repair for Gunnison, CO. Outfitter wall tents, drift boat covers, fly fishing gear. 1 hr 40 from Delta. Pickup for a route fee.',
  },
];

export const findServiceArea = (slug: string): ServiceArea | undefined =>
  serviceAreas.find((a) => a.slug === slug);

/**
 * Nearby-area cross-link map for internal linking / SEO. Each service-area
 * page links to 2–3 geographic neighbors. Weighted so Montrose, Ridgway,
 * and Grand Junction (the hub pages) receive the most inbound links.
 */
const NEARBY: Record<string, string[]> = {
  'montrose-co': ['delta-co', 'olathe-co', 'ridgway-co'],
  'delta-co': ['montrose-co', 'cedaredge-co', 'grand-junction-co'],
  'olathe-co': ['montrose-co', 'delta-co', 'ridgway-co'],
  'ridgway-co': ['ouray-co', 'montrose-co', 'telluride-co'],
  'ouray-co': ['ridgway-co', 'telluride-co', 'montrose-co'],
  'telluride-co': ['ridgway-co', 'ouray-co', 'montrose-co'],
  'grand-junction-co': ['fruita-co', 'delta-co', 'montrose-co'],
  'fruita-co': ['grand-junction-co', 'delta-co', 'montrose-co'],
  'cedaredge-co': ['delta-co', 'hotchkiss-co', 'grand-junction-co'],
  'hotchkiss-co': ['paonia-co', 'cedaredge-co', 'delta-co'],
  'paonia-co': ['hotchkiss-co', 'cedaredge-co', 'delta-co'],
  'crested-butte-co': ['gunnison-co', 'montrose-co', 'ridgway-co'],
  'gunnison-co': ['crested-butte-co', 'montrose-co', 'grand-junction-co'],
};

/** Resolve a slug's nearby areas to full ServiceArea objects (order preserved). */
export const getNearbyAreas = (slug: string): ServiceArea[] =>
  (NEARBY[slug] ?? [])
    .map((s) => serviceAreas.find((a) => a.slug === s))
    .filter((a): a is ServiceArea => Boolean(a));
