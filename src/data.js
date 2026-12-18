// Single source of truth for site content. Items marked CONFIRM are shown only in review builds (npm run build:review).
export const SITE_URL = 'https://dashforthebeads.org';

// Benefits every paid sponsor gets (not Friends of the Dash).
const sponsorPerks = (prominent) => [prominent ? 'Prominent placement of your name or logo on the Dash tee shirt' : 'Your name or logo on the Dash tee shirt', 'Social media and website recognition', 'May place one item in the packet pickup bag given to all runners'];

const D = {
  registrationOpen: false,
  // dateConfirmed drives the hero, schedule, quick facts, and SportsEvent schema. Confirmed by the committee Oct 2026.
  dateConfirmed: true,
  raceDate: 'Sunday, February 7, 2027',
  raceDateLong: 'Sunday, February 7, 2027', // Sunday before Mardi Gras, back to back with the Go Oak Cliff parade
  raceDateISO: '2027-02-07',
  raceDatePlaceholder: 'CONFIRM: 2027 start times (2026 schedule shown)',
  edition: 18,
  year: 2026, // footer copyright
  founded: 2009,
  email: 'info@dashforthebeads.org',
  emailSubscribers: '3,500+', // RunSignup mailing list size, used in sponsor reach copy
  // How sponsors and Friends of the Dash pay. Paste the Zeffy (or PayPal) payment page URL to show a "Pay online" button.
  payment: { methods: 'PayPal, Zelle, or check', zeffy: '', paypal: '' },
  runsignup: 'https://runsignup.com/Race/TX/Dallas/DashfortheBeads',
  // Google Apps Script web app URL (ends in /exec) that saves every form to the forms Google Sheet.
  // Setup: google-apps-script/README.md. When empty, forms open a prefilled email to the committee instead.
  formEndpoint: 'https://script.google.com/macros/s/AKfycbxoi-3s4ifofwiZHtDKYNiCfj5JVPa5daFQNLRe1TDRpUd5Q28cGwl3q0JjYxn39h7a/exec',
  // Social profiles: '' hides the icon and drops it from schema sameAs.
  social: { instagram: '', facebook: '', youtube: '' },
  youtubeId: '',
  gaId: 'G-WRRWV4NPPZ', // Google Analytics 4 (gtag.js). Consent Mode: no analytics cookies until the visitor accepts.
  gtmId: '', // Optional Google Tag Manager container (e.g. for a Meta pixel). Loads only after cookie consent.
  ein: '',
  venue: {
    name: 'W Davis St and N Clinton Ave',
    street: 'W Davis St and N Clinton Ave',
    locality: 'Dallas', region: 'TX', postal: '75208', country: 'US',
    neighborhood: 'Oak Cliff',
    maps: 'https://maps.google.com/?q=W+Davis+St+and+N+Clinton+Ave,+Dallas,+TX+75208'
  },
  schedule: [
    { time: '9:30am', title: 'Registration, packet pickup, bar open' },
    { time: '10:00am', title: 'DJ starts' },
    { time: '10:30am', title: 'Fun Run / 1 mile', detail: 'Held before the 5K so parents can do both.' },
    { time: '11:00am', title: 'Dash for the Beads 5K', detail: 'Chip-timed. Starts on Davis Street.', highlight: true },
    { time: '12:45pm', title: 'Awards announced', detail: 'Top three male and female in each age group.' },
    { time: '1:00pm', title: 'Oak Cliff Mardi Gras Parade', detail: 'DJ ends.' }
  ],
  // Course maps on MapMyRun.
  routes: {
    fiveK: 'https://www.mapmyrun.com/routes/view/6625490228',
    funRun: 'https://www.mapmyrun.com/routes/view/6614790569',
    hill: 'https://www.mapmyrun.com/routes/view/6642399846'
  },
  ageGroups: ['10 and under', '11 to 13', '14 to 17', '18 to 24', '25 to 29', '30 to 39', '40 to 49', '50 to 59', '60+'],
  // New for 2027. Every Royal Court member gets a crown, sash, and a ride in the Dash vehicle in the parade.
  royalCourt: [
    { icon: 'trophy-cup', t: '5K First Overall', d: 'Fastest overall finisher in the 5K.' },
    { icon: 'trophy-cup', t: 'Fun Run First Overall', d: 'Fastest overall finisher in the 1-mile Fun Run.' },
    { icon: 'crown', t: 'King of the Hill', d: 'Fastest up the hill, 18 and over.' },
    { icon: 'tiara', t: 'Queen of the Hill', d: 'Fastest up the hill, 18 and over.' },
    { icon: 'crown', t: 'Prince of the Hill', d: 'Fastest up the hill, 17 and under.' },
    { icon: 'tiara', t: 'Princess of the Hill', d: 'Fastest up the hill, 17 and under.' }
  ],
  photos: {
    start: { src: '/assets/photos/runners-start-line.webp', w: 690, h: 315, alt: 'Runners in purple Dash for the Beads shirts, tutus, and beads laughing as they cross the start line' },
    crew: { src: '/assets/photos/costume-crew.webp', w: 1424, h: 1282, alt: 'Five runners in jester hats, tutus, and feather boas' },
    feather: { src: '/assets/photos/feather-mask-runner.webp', w: 480, h: 640, alt: 'Runner in a purple feather mask holding a Dash cup' },
    dance: { src: '/assets/photos/dance-team.webp', w: 600, h: 400, alt: 'Dance team performing on the parade route' },
    laugh: { src: '/assets/photos/finish-laughing.webp', w: 600, h: 400, alt: 'Two runners laughing in feathered masks' },
    medal: { src: '/assets/photos/finishers-medal.webp', w: 600, h: 400, alt: 'Three friends with beads and a finisher medal' },
    masks: { src: '/assets/photos/parade-masks.webp', w: 640, h: 330, alt: 'Parade-goers in masks and jester hats pointing' },
    corral: { src: '/assets/photos/crowd-corral.webp', w: 678, h: 452, alt: 'Hundreds of runners in hats and race bibs packed into the start corral, a Dallas Fire Rescue ambulance behind them' },
    volunteers: { src: '/assets/photos/volunteers-tent.webp', w: 600, h: 400, alt: 'Four smiling volunteers in gray Dash for the Beads shirts outside the event tent' },
    beads: { src: '/assets/photos/bead-throw.webp', w: 1200, h: 849, alt: 'Masked reveler in a purple, green, and gold satin costume throwing strands of beads' },
    gold: { src: '/assets/photos/gold-shirts-legacy.webp', w: 1024, h: 725, alt: 'Friends in gold Dash shirts, paper crowns, and jester wands cheering along the course' }
  },
  impact: [
    { prefix: '$', value: 450000, suffix: '+', label: 'Donations awarded', note: 'Since 2010' },
    { value: 34, label: 'Organizations funded', note: 'Since 2014' },
    { prefix: '$', value: 27000, label: 'In free entries', note: 'To approx. 675 DISD kids over 3 years' },
    { value: 1000, suffix: '+', label: 'Runners', note: 'Approx. per year' }
  ],
  impactConfirm: 'CONFIRM: organizations funded since 2010 (34 is the 2014+ count)',
  // 2027 sponsorship sheet. Every paid level also gets the sponsor benefits below; purple levels ($7,500 and up) get prominent tee shirt placement.
  tiers: [
    { slug: 'presenting', name: 'Presenting Sponsor', price: '$20,000', status: 'claimed', claimedBy: 'Good Space', benefits: ['Event naming rights', 'Your logo on all Dash promotions and signage', 'Prominent signage facing the parade', 'Private party area for the parade', 'Private party area in the tent/venue', ...sponsorPerks(true)] },
    { slug: 'community-hero', name: 'Community Hero', price: '$10,000', status: 'claimed', claimedBy: 'Methodist Health System, Methodist Dallas Medical Center, and The Eugene McDermott Foundation', benefits: ['Premier vendor spot in festival', 'Prominent signage facing the race', 'Preferred bleacher seating for four', '15 race entries (5K or 1 mile)', ...sponsorPerks(true)] },
    { slug: 'race-medal-awards', name: 'Race Medal & Awards Sponsor', price: '$7,500', featured: true, benefits: ['Your logo on all distributed race medals', 'Your logo on all qualifying awards', 'Vendor spot in festival', 'Preferred bleacher seating for four', '10 race entries (5K or 1 mile)', ...sponsorPerks(true)] },
    { slug: 'mimosa-bar-cup', name: 'Mimosa Bar & Cup Sponsor', price: '$7,500', benefits: ['Your logo on the banner at the Mimosa Bar', 'Your logo on all distributed Dash cups', 'Vendor spot in festival', 'Preferred bleacher seating for four', '10 race entries (5K or 1 mile)', ...sponsorPerks(true)] },
    { slug: 'race-bibs', name: 'Bib Sponsor', price: '$5,000', status: 'claimed', claimedBy: 'Prism Health', benefits: ['Your logo on all Dash race bibs for the 5K and 1 mile', 'Vendor spot in festival', 'Bleacher seating for two', '8 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'bag', name: 'Bag Sponsor', price: '$5,000', benefits: ['Your logo on all bags distributed to runners', 'Vendor spot in festival', 'Bleacher seating for two', '8 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'beads', name: 'Beads Sponsor', price: '$5,000', benefits: ['Your logo on all Mardi Gras beads distributed', 'Vendor spot in festival', 'Bleacher seating for two', '8 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'packet-pickup', name: 'Packet Pickup Sponsor', price: '$2,500', status: 'claimed', claimedBy: 'Oak Cliff Brewing Co.', benefits: ['We send our runners to your business to pick up their Dash packets', 'Vendor spot in festival', 'Bleacher seating for two', '4 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'king-of-the-hill', name: 'King of the Hill Sponsor', price: '$2,500', status: 'claimed', claimedBy: 'Planet Fitness', benefits: ['Your logo on special signage at the King of the Hill location and award', 'Vendor spot in festival', 'Bleacher seating for two', '4 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'race-start', name: 'Race Start Sponsor', price: '$2,500', status: 'claimed', claimedBy: 'Jan Pruitt Family and Oak Cliff Pilates', benefits: ['Your logo on signage at the start and end of the race', 'Vendor spot in festival', 'Bleacher seating for two', '4 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'gold', name: 'Gold Sponsor', price: '$1,500', benefits: ['Bleacher seating for two', '4 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'silver', name: 'Silver Sponsor', price: '$1,000', benefits: ['Bleacher seating for two', '2 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'bronze', name: 'Bronze Sponsor', price: '$750', benefits: ['4 race entries (5K or 1 mile)', ...sponsorPerks()] },
    { slug: 'friends-of-the-dash', name: 'Friends of the Dash', price: '$250', benefits: ['2 race entries (5K or 1 mile)', 'Website recognition'] }
  ],
  // 2027 sponsor wall, in level order. `open` names the sponsor level a visitor can still claim: the wall shows a
  // "your logo here" tile linking to that level's page. Sponsors without a `logo` show as name tiles; `url` makes the tile a link to their website.
  // Levels that share a `group` sit together in one grid on the sponsors page, each tile captioned with its level.
  wall: [
    { name: 'Title Sponsor', size: 'presenting', sponsors: [{ name: 'Good Space', logo: '/assets/sponsors/good-space.webp', url: 'https://goodspace.com/' }] },
    { name: 'Community Hero', size: 'hero', sponsors: [{ name: 'Methodist Health System', logo: '/assets/sponsors/methodist-health-system.webp', url: 'https://www.methodisthealthsystem.org/' }, { name: 'Methodist Dallas Medical Center', logo: '/assets/sponsors/methodist-dallas.webp?v=2', url: 'https://www.methodisthealthsystem.org/methodist-dallas-medical-center' }, { name: 'The Eugene McDermott Foundation', logo: '/assets/sponsors/eugene-mcdermott-foundation.webp?v=2' }] },
    { name: 'Race Medal & Awards Sponsor', size: 'gold', group: 'Race sponsors', open: 'race-medal-awards', sponsors: [] },
    { name: 'Cup Sponsor', size: 'gold', group: 'Race sponsors', open: 'mimosa-bar-cup', sponsors: [] },
    { name: 'Race Bib Sponsor', size: 'gold', group: 'Race sponsors', sponsors: [{ name: 'Prism Health North Texas', logo: '/assets/sponsors/prism-health.webp', url: 'https://www.phntx.org/' }] },
    { name: 'Bag Sponsor', size: 'gold', group: 'Race sponsors', open: 'bag', sponsors: [] },
    { name: 'Beads Sponsor', size: 'gold', group: 'Race sponsors', open: 'beads', sponsors: [] },
    { name: 'King of the Hill Sponsor', size: 'gold', group: 'Race sponsors', sponsors: [{ name: 'Planet Fitness', logo: '/assets/sponsors/planet-fitness.webp', url: 'https://www.planetfitness.com/' }] },
    { name: 'Packet Pickup Sponsor', size: 'gold', group: 'Race sponsors', sponsors: [{ name: 'Oak Cliff Brewing Co.', logo: '/assets/sponsors/oak-cliff-brewing.webp', url: 'https://oakcliffbrewing.com/' }] },
    { name: 'Race Start Sponsor', size: 'gold', group: 'Race sponsors', sponsors: [{ name: 'Jan Pruitt Family', logo: '/assets/sponsors/jan-pruitt-family.webp' }, { name: 'Oak Cliff Pilates', logo: '/assets/sponsors/oak-cliff-pilates.webp', url: 'https://www.oakcliffpilates.com/' }] },
    { name: 'Gold Level', size: 'gold', open: 'gold', sponsors: [{ name: 'Dallas Youth Sports', logo: '/assets/sponsors/dallas-youth-sports.webp', url: 'https://www.dallasyouthsports.org/' }, { name: 'KIJA Creative', logo: '/assets/sponsors/kija-creative.webp', url: 'https://www.kijacreative.com/' }] },
    { name: 'Silver Level', size: 'silver', open: 'silver', sponsors: [{ name: 'Republic Title', logo: '/assets/sponsors/republic-title.webp', url: 'https://www.republictitle.com/' }, { name: 'Blue Star Dumpsters', logo: '/assets/sponsors/blue-star-dumpsters.webp', url: 'https://bluestardumpsters.com/' }, { name: 'Schinkel Properties', logo: '/assets/sponsors/schinkel-properties.webp' }] },
    { name: 'Bronze Level', size: 'silver', open: 'bronze', sponsors: [{ name: 'Gasper Law', logo: '/assets/sponsors/gasper-law.webp', url: 'https://www.gasperplan.com/' }, { name: 'Tide Laundromat Oak Cliff', logo: '/assets/sponsors/tide-laundromat.webp', url: 'https://www.tidelaundromat.com/dallas/oak-cliff' }] },
    { name: 'Friend of the Dash', size: 'silver', open: 'friends-of-the-dash', sponsors: [{ name: 'The Kessler Theater', logo: '/assets/sponsors/the-kessler.webp', url: 'https://thekessler.org/' }, { name: 'QualiGraphics', logo: '/assets/sponsors/qualigraphics.webp', url: 'https://www.qualigraphics.com/' }] }
  ],
  committeeYear: 2027,
  committee: [
    { role: 'Dash Chair', name: 'Angelica Dennet' },
    { role: 'Event Chair', name: 'Krystal Huerta' },
    { role: 'Race Route / Festival Leader', name: 'Jacob Huerta' },
    { role: 'Community Liaison', name: 'Benny Guzman' },
    { role: 'Sponsorships', name: 'Claudia Huerta' },
    { role: 'Founder', name: 'Chad West' },
    { role: 'Legacy Member', name: 'Vicky Gouge' },
    { role: 'Legacy Members', name: 'Becky and Chris Moffet' }
  ]
};

D.reg = (loc) => D.runsignup + '?utm_source=website&utm_medium=button&utm_campaign=dfb2027&utm_content=' + encodeURIComponent(loc);
D.pages = {
  home: '/', race: '/the-race/', about: '/about/', involved: '/get-involved/', sponsor: '/get-involved/sponsor/',
  sponsors: '/sponsors/', grants: '/grants/', contact: '/contact/', tier: (slug) => '/sponsor/' + slug + '/'
};

export default D;
