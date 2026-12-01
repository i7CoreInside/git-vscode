'use strict';

/* =====================================================================
   LOAMLINE — demo MTB parts storefront
   ---------------------------------------------------------------------
   Edit the CONFIG section to change the catalog, shipping, promos,
   tax rates and themes. Everything below "APP" is the engine.
   All prices are stored in USD and converted for display.
   ===================================================================== */

/* ============================== CONFIG ============================== */

const STORE = {
  freeShippingOver: 150,
  currencies: {
    USD: { rate: 1, locale: 'en-US' },
    CAD: { rate: 1.37, locale: 'en-CA' },
    EUR: { rate: 0.92, locale: 'de-DE' },
    GBP: { rate: 0.79, locale: 'en-GB' },
    AUD: { rate: 1.52, locale: 'en-AU' },
  },
  countries: [
    ['US', 'United States'], ['CA', 'Canada'], ['GB', 'United Kingdom'], ['DE', 'Germany'],
    ['FR', 'France'], ['AU', 'Australia'], ['NZ', 'New Zealand'], ['OTHER', 'Somewhere rad'],
  ],
  taxRates: { US: 0.08, CA: 0.13, GB: 0.2, DE: 0.19, FR: 0.2, AU: 0.1, NZ: 0.15 },
  shipping: [
    { id: 'standard', name: 'Singletrack Standard', desc: 'Tracked ground shipping', eta: [4, 6], price: 9, freeOver: true },
    { id: 'express', name: 'Express Descent', desc: 'Overnight air, packed same day', eta: [1, 2], price: 24 },
    { id: 'pickup', name: 'Trailhead Pickup', desc: 'Collect at our workshop — we’ll install it while you wait', eta: [0, 1], price: 0 },
  ],
  addons: [
    { id: 'tubeless', label: 'Tubeless setup kit', desc: 'Valves, rim tape & 120 ml sealant', price: 29 },
    { id: 'carbon', label: 'Carbon-neutral shipping', desc: 'Offset + we fund a metre of trail maintenance', price: 2 },
    { id: 'gift', label: 'Gift wrap & note', desc: 'Kraft paper, prices hidden', price: 5 },
  ],
  promos: {
    SENDIT10: { type: 'pct', value: 10, label: '10% off everything' },
    LOAM20: { type: 'pct', value: 20, min: 300, label: '20% off orders over $300' },
    BRAAAP: { type: 'flat', value: 25, min: 100, label: '$25 off orders over $100' },
    FREESHIP: { type: 'ship', label: 'Free shipping' },
  },
};

const SWATCHES = {
  black: { name: 'Stealth Black', hex: '#2b2b30' },
  raw: { name: 'Raw Alloy', hex: '#b4b9c0' },
  red: { name: 'Brake-Light Red', hex: '#d23a32' },
  orange: { name: 'Hi-Vis Orange', hex: '#ee6c1d' },
  gold: { name: 'Trail Gold', hex: '#d6a225' },
  green: { name: 'Moss Green', hex: '#3e8f4f' },
  teal: { name: 'Glacier Teal', hex: '#1a9e9a' },
  blue: { name: 'Alpine Blue', hex: '#2d66cf' },
  purple: { name: 'Ano Purple', hex: '#7a4bd3' },
};

const CATEGORIES = {
  suspension: 'Suspension',
  wheels: 'Wheels',
  tires: 'Tires',
  brakes: 'Brakes',
  drivetrain: 'Drivetrain',
  cockpit: 'Cockpit',
  contact: 'Pedals & Grips',
};

const DISCIPLINES = {
  xc: { label: 'XC', full: 'Cross-Country', note: 'Light and fast. Every gram counts.' },
  trail: { label: 'Trail', full: 'Trail', note: 'Do-it-all parts for the daily loop.' },
  enduro: { label: 'Enduro', full: 'Enduro', note: 'Earn the climb, race the descent.' },
  dh: { label: 'DH', full: 'Downhill & Park', note: 'Lifts, laps and full send.' },
};

const PRODUCTS = [
  {
    id: 'ridgeline-36', name: 'Ridgeline 36 Fork', cat: 'suspension', icon: 'fork', price: 899, weight: 2080,
    rating: 4.8, reviews: 214, badge: 'New', disc: ['trail', 'enduro'], wheel: ['27.5', '29'],
    colors: ['black', 'raw', 'orange'], colorLabel: 'Lowers finish',
    blurb: '36 mm chassis, self-balancing air spring, tool-free token tuning.',
    desc: 'Our flagship single-crown fork. A 36 mm chassis with a self-balancing air spring, independent high/low-speed compression and a crown stiff enough to hold a line through chunder without beating up your hands.',
    options: [
      { key: 'travel', label: 'Travel', values: ['140mm', '150mm', '160mm', '170mm'], default: 2 },
      { key: 'wheel', label: 'Wheel size', values: ['27.5"', '29"'], default: 1 },
      { key: 'coat', label: 'Stanchion coating', values: [{ v: 'Black', p: 0 }, { v: 'Gold low-friction', p: 60 }] },
    ],
    specs: { Stanchions: '36 mm 7050 alloy', Axle: '15×110 Boost', Offset: '44 / 51 mm', Damper: 'HSC · LSC · Rebound' },
  },
  {
    id: 'feather-32', name: 'Feather 32 XC Fork', cat: 'suspension', icon: 'fork', price: 749, weight: 1460,
    rating: 4.6, reviews: 88, disc: ['xc'], wheel: ['29'], colors: ['raw', 'teal', 'blue'], colorLabel: 'Lowers finish',
    blurb: 'Race-day fork with remote lockout and a hollow magnesium arch.',
    desc: 'Built for marathon days and podium sprints. Hollow mag lowers, a lockout you can hit without looking, and a tune that stays firm under power but opens up when the trail gets rowdy.',
    options: [
      { key: 'travel', label: 'Travel', values: ['100mm', '120mm'] },
      { key: 'lockout', label: 'Lockout', values: [{ v: 'Crown knob', p: 0 }, { v: 'Bar remote', p: 45 }] },
    ],
    specs: { Stanchions: '32 mm', Axle: '15×110 Boost', Offset: '44 mm', Lockout: 'Crown or remote' },
  },
  {
    id: 'bruiser-coil', name: 'Bruiser Coil Shock', cat: 'suspension', icon: 'shock', price: 549, weight: 640,
    rating: 4.9, reviews: 131, badge: 'Pro pick', disc: ['enduro', 'dh'], colors: ['black', 'red', 'purple'], colorLabel: 'Spring colour',
    blurb: 'Bottomless traction with a hydraulic bottom-out bumper.',
    desc: 'A coil shock that grips like velcro and never fades on long descents. Adjustable hydraulic bottom-out lets you run it plush without clanging off big drops.',
    options: [
      { key: 'size', label: 'Eye-to-eye × stroke', values: ['210×55', '230×60', '230×65'] },
      { key: 'spring', label: 'Spring rate', values: ['400 lb', '450 lb', '500 lb', '550 lb'], default: 1 },
    ],
    specs: { Body: 'Forged alloy', Spring: 'Lightweight steel', Adjust: 'LSC · Rebound · HBO', Mounts: 'Trunnion & standard' },
  },
  {
    id: 'switchback-carbon', name: 'Switchback Carbon Wheelset', cat: 'wheels', icon: 'wheel', price: 1290, weight: 1640,
    rating: 4.7, reviews: 76, disc: ['xc', 'trail', 'enduro'], wheel: ['27.5', '29'], colors: ['black', 'gold', 'blue'], colorLabel: 'Hub colour',
    blurb: 'Asymmetric carbon rims laced to a 54-point instant-engagement hub.',
    desc: 'Tuned-compliance carbon rims that soak up chatter instead of pinging you off line. Paired with our 54-point hub, so every half pedal stroke on tech climbs counts. Lifetime crash replacement.',
    options: [
      { key: 'size', label: 'Wheel size', values: ['27.5"', '29"', 'Mullet (29/27.5)'], default: 1 },
      { key: 'freehub', label: 'Freehub', values: ['HG', 'XD', 'Micro Spline'] },
      { key: 'mount', label: 'Rotor mount', values: ['6-bolt', 'Centerlock'] },
    ],
    specs: { 'Inner width': '30 mm', Spokes: '28 straight-pull', Engagement: '54 POE', Warranty: 'Lifetime crash replacement' },
  },
  {
    id: 'bedrock-alloy', name: 'Bedrock Alloy Wheelset', cat: 'wheels', icon: 'wheel', price: 480, weight: 1980,
    compareAt: 560, rating: 4.5, reviews: 302, badge: 'Sale', disc: ['trail', 'enduro', 'dh'], wheel: ['27.5', '29'],
    colors: ['raw', 'black', 'red'], colorLabel: 'Hub colour',
    blurb: 'Bombproof alloy hoops for riders who case things.',
    desc: 'Pinned-seam alloy rims, brass nipples and triple-butted spokes. They are not the lightest — they are the ones still true at the end of the season.',
    options: [
      { key: 'size', label: 'Wheel size', values: ['27.5"', '29"'], default: 1 },
      { key: 'freehub', label: 'Freehub', values: ['HG', 'XD', 'Micro Spline'] },
    ],
    specs: { 'Inner width': '30 mm', Spokes: '32 J-bend', Engagement: '36 POE', Rims: 'Pinned 6069 alloy' },
  },
  {
    id: 'rootgrab', name: 'Rootgrab Tire', cat: 'tires', icon: 'tire', price: 74, weight: 1150,
    rating: 4.8, reviews: 488, badge: 'Best seller', disc: ['enduro', 'dh'], wheel: ['27.5', '29'],
    colors: ['black', 'orange', 'teal'], colorLabel: 'Sidewall stripe',
    blurb: 'Tall, ramped side knobs that bite through wet roots.',
    desc: 'Designed on the wettest trails we know. Siped centre knobs brake hard, tall shoulder blocks hook up mid-corner, and the soft compound sticks to slimy roots like it means it.',
    options: [
      { key: 'size', label: 'Diameter', values: ['27.5"', '29"'], default: 1 },
      { key: 'width', label: 'Width', values: ['2.4"', '2.5"', '2.6"'] },
      { key: 'casing', label: 'Casing', values: [{ v: 'Trail', p: 0 }, { v: 'Gravity (DH)', p: 12 }] },
    ],
    specs: { Compound: 'Dual: 42a / 50a', TPI: '60', Bead: 'Folding aramid', Tubeless: 'Ready' },
  },
  {
    id: 'hardpack', name: 'Hardpack Fast Tire', cat: 'tires', icon: 'tire', price: 62, weight: 790,
    rating: 4.4, reviews: 156, disc: ['xc', 'trail'], wheel: ['29'], colors: ['black', 'green'], colorLabel: 'Sidewall stripe',
    blurb: 'Low, tightly-packed knobs that roll like a road tire.',
    desc: 'Our fast-rolling rear for dry summers and race day. Low-profile centre tread with just enough shoulder to keep you upright when the corner tightens up.',
    options: [
      { key: 'width', label: 'Width', values: ['2.25"', '2.35"', '2.4"'], default: 1 },
      { key: 'casing', label: 'Casing', values: ['Light', 'Trail'] },
    ],
    specs: { Compound: '60a single', TPI: '120', Bead: 'Folding aramid', Tubeless: 'Ready' },
  },
  {
    id: 'stopper-4', name: 'Stopper 4-Piston Brake', cat: 'brakes', icon: 'brake', price: 239, weight: 290,
    rating: 4.7, reviews: 201, disc: ['trail', 'enduro', 'dh'], colors: ['black', 'red', 'gold', 'purple'], colorLabel: 'Caliper finish',
    blurb: 'Four-piston, two-finger stopping with a consistent bite point.',
    desc: 'Big-mountain power without the grabby on/off feeling. Reach and bite-point adjust are tool-free, and the mineral-oil system bleeds in five minutes.',
    options: [
      { key: 'position', label: 'Position', values: ['Front', 'Rear'] },
      { key: 'hose', label: 'Hose length', values: [{ v: 'Standard', p: 0 }, { v: 'Long (1700mm)', p: 10 }] },
    ],
    specs: { Pistons: '4 × ceramic', Fluid: 'Mineral oil', Lever: 'Tool-free reach & bite', Pads: 'Sintered metal' },
  },
  {
    id: 'vented-rotor', name: 'Vented Rotor', cat: 'brakes', icon: 'rotor', price: 59, weight: 210,
    rating: 4.6, reviews: 167, disc: ['xc', 'trail', 'enduro', 'dh'], colors: ['raw', 'black', 'blue'], colorLabel: 'Spider colour',
    blurb: 'Two-piece rotor with an alloy spider that sheds heat fast.',
    desc: 'A stainless braking track riveted to a cooling alloy spider. Stays straight and quiet even after 900 metres of descending with the brakes dragging.',
    options: [
      { key: 'size', label: 'Diameter', values: ['160mm', '180mm', '203mm', '220mm'], default: 2 },
      { key: 'mount', label: 'Mount', values: ['6-bolt', 'Centerlock'] },
    ],
    specs: { Track: '2.0 mm stainless', Spider: '7075 alloy', Construction: '2-piece floating' },
  },
  {
    id: 'granite-cranks', name: 'Granite Cranks', cat: 'drivetrain', icon: 'crank', price: 329, weight: 470,
    rating: 4.6, reviews: 92, disc: ['trail', 'enduro'], colors: ['black', 'raw', 'red'], colorLabel: 'Arm finish',
    blurb: 'Hollow-forged arms with a direct-mount narrow-wide ring.',
    desc: 'Forged, hollow-bored arms that shrug off rock strikes. The direct-mount ring swaps in two minutes, and the 30 mm spindle fits almost every bottom bracket out there.',
    options: [
      { key: 'length', label: 'Arm length', values: ['160mm', '165mm', '170mm', '175mm'], default: 1 },
      { key: 'ring', label: 'Chainring', values: ['30T', '32T', '34T'], default: 1 },
    ],
    specs: { Spindle: '30 mm alloy', Ring: 'Direct-mount narrow-wide', Chainline: 'Boost 52 mm' },
  },
  {
    id: 'twelvefold', name: 'Twelvefold Cassette', cat: 'drivetrain', icon: 'cassette', price: 289, weight: 380,
    rating: 4.5, reviews: 64, disc: ['xc', 'trail', 'enduro'], colors: ['raw', 'black', 'gold'], colorLabel: 'Big-cog finish',
    blurb: '12 speeds, 520% range, single-piece machined cluster.',
    desc: 'A machined steel cluster with an alloy 52T cog — even steps for smooth spinning, and enough range to winch up the stuff you used to walk.',
    options: [
      { key: 'range', label: 'Range', values: ['10–51T', '10–52T'], default: 1 },
      { key: 'freehub', label: 'Freehub', values: ['HG', 'XD'] },
    ],
    specs: { Speeds: '12', Material: 'Steel cluster + alloy 52T', Range: '510–520%' },
  },
  {
    id: 'snapshift', name: 'Snapshift Derailleur', cat: 'drivetrain', icon: 'derailleur', price: 219, weight: 295,
    rating: 4.3, reviews: 58, disc: ['xc', 'trail', 'enduro'], colors: ['black', 'red', 'blue'], colorLabel: 'Cage finish',
    blurb: 'Clutched 12-speed mech with a replaceable impact link.',
    desc: 'Crisp, snappy shifts and a roller-bearing clutch that keeps chain slap silent. When you smash it on a rock, swap the impact link — not the whole derailleur.',
    options: [{ key: 'cage', label: 'Cage', values: ['Standard', 'Short (DH)'] }],
    specs: { Speeds: '12', Clutch: 'Roller bearing, adjustable', Pulleys: '14T sealed' },
  },
  {
    id: 'dropzone', name: 'Dropzone Dropper Post', cat: 'cockpit', icon: 'dropper', price: 299, weight: 590,
    rating: 4.7, reviews: 245, badge: 'Best seller', disc: ['xc', 'trail', 'enduro'], colors: ['black', 'raw', 'orange'], colorLabel: 'Collar colour',
    blurb: 'Infinite-position dropper with travel you can tune in 5 mm steps.',
    desc: 'Get the saddle out of the way. Set travel with shims in 5 mm increments, service it yourself with a single tool, and enjoy a lever that feels like flicking a light switch.',
    options: [
      { key: 'travel', label: 'Travel', values: ['125mm', '150mm', '175mm', '200mm', { v: '240mm', p: 20 }], default: 2 },
      { key: 'diameter', label: 'Diameter', values: ['30.9mm', '31.6mm', '34.9mm'], default: 1 },
    ],
    specs: { Actuation: 'Cable, infinite position', Adjust: 'Travel in 5 mm steps', Lever: 'Included' },
  },
  {
    id: 'ridgebar', name: 'Ridgebar 800 Carbon Bar', cat: 'cockpit', icon: 'handlebar', price: 159, weight: 225,
    rating: 4.6, reviews: 119, disc: ['trail', 'enduro'], colors: ['black', 'red', 'gold'], colorLabel: 'Stem colour (kit)',
    blurb: 'Vibration-damping carbon layup with 800 mm to trim down.',
    desc: 'Carbon tuned for vertical flex and lateral stiffness, so your hands survive long descents. Cut marks at 5 mm intervals help you dial width without guesswork.',
    options: [
      { key: 'rise', label: 'Rise', values: ['20mm', '35mm'] },
      { key: 'stem', label: 'Add matching stem', values: [{ v: 'Bar only', p: 0 }, { v: '40mm stem', p: 79 }, { v: '50mm stem', p: 79 }] },
    ],
    specs: { Width: '800 mm (cuttable)', Clamp: '35 mm', Sweep: '8° back · 5° up' },
  },
  {
    id: 'talon-pedals', name: 'Talon Flat Pedals', cat: 'contact', icon: 'pedals', price: 139, weight: 380,
    rating: 4.9, reviews: 376, badge: 'Best seller', disc: ['trail', 'enduro', 'dh'], colors: ['black', 'orange', 'teal', 'purple', 'raw'], colorLabel: 'Body colour',
    blurb: 'Thin, concave platform with 11 replaceable pins per side.',
    desc: 'A 13 mm-thin body that clears rocks, a gentle concave that locks your feet in, and pins you can thread in from either side. Rebuildable bearings, because pedals deserve to last.',
    options: [{ key: 'pins', label: 'Pins', values: ['Standard', 'Long (grippy)'] }],
    specs: { Platform: '105 × 100 mm', Thickness: '13 mm', Pins: '11 per side' },
  },
  {
    id: 'lockdown-grips', name: 'Lockdown Grips', cat: 'contact', icon: 'grips', price: 32, weight: 105,
    rating: 4.5, reviews: 412, disc: ['xc', 'trail', 'enduro', 'dh'], colors: ['red', 'black', 'gold', 'blue', 'green'], colorLabel: 'Lock-ring colour',
    blurb: 'Single-clamp, waffle-pattern grips that don’t spin.',
    desc: 'Soft, tacky rubber with a waffle pattern that damps buzz, plus a single inboard clamp so there’s nothing hard under your pinky.',
    options: [{ key: 'diameter', label: 'Diameter', values: ['30mm', '32mm', '34mm'], default: 1 }],
    specs: { Length: '135 mm', Compound: 'Soft 22a', Clamp: 'Single inboard' },
  },
];

/* Theme presets: each has a light + dark palette. */
const PRESETS = {
  loam: {
    name: 'Loam', accent: '#e2621b',
    light: { bg: '#f3ede3', surface: '#fffaf2', ink: '#221b14', muted: '#6e6458', line: '#e2d6c4', media: '#ece2d3' },
    dark: { bg: '#16120e', surface: '#201a14', ink: '#f3ebe0', muted: '#a89a88', line: '#3a3027', media: '#2b231b' },
  },
  glacier: {
    name: 'Glacier', accent: '#2563eb',
    light: { bg: '#eef3f8', surface: '#ffffff', ink: '#0f1a2a', muted: '#5a6b80', line: '#d6e0eb', media: '#e3ebf4' },
    dark: { bg: '#0b1220', surface: '#121b2d', ink: '#e8eef7', muted: '#8da0b8', line: '#22304a', media: '#18233a' },
  },
  nightride: {
    name: 'Night Ride', accent: '#c6f432', mode: 'dark',
    light: { bg: '#f1f2ee', surface: '#ffffff', ink: '#141513', muted: '#61645c', line: '#dcded6', media: '#e7e9e1' },
    dark: { bg: '#0c0d0b', surface: '#151713', ink: '#eef2e6', muted: '#8f9686', line: '#272a23', media: '#1c1f19' },
  },
  desert: {
    name: 'Desert', accent: '#c2410c',
    light: { bg: '#f7ead8', surface: '#fff6ea', ink: '#3a2414', muted: '#8a6b52', line: '#ead3b6', media: '#f0dcc2' },
    dark: { bg: '#1f140d', surface: '#2a1b11', ink: '#f8e8d4', muted: '#b99678', line: '#43301f', media: '#342216' },
  },
  moss: {
    name: 'Moss', accent: '#3f8f4f',
    light: { bg: '#eef1e8', surface: '#fbfcf7', ink: '#1a2116', muted: '#5f6b57', line: '#d7ddcc', media: '#e3e9d8' },
    dark: { bg: '#10150e', surface: '#171e14', ink: '#e7eee0', muted: '#93a089', line: '#2a3424', media: '#1f281b' },
  },
};

const SYS = 'system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif';
const FONTS = {
  grotesk: { display: '"Arial Black","Helvetica Neue",Helvetica,Arial,sans-serif', body: SYS, weight: 900, transform: 'none', tracking: '-0.035em' },
  condensed: { display: 'Impact,Haettenschweiler,"Arial Narrow Bold","Franklin Gothic Medium",sans-serif', body: SYS, weight: 400, transform: 'uppercase', tracking: '0.005em' },
  serif: { display: 'Georgia,"Iowan Old Style","Palatino Linotype","Times New Roman",serif', body: 'Georgia,"Iowan Old Style",serif', weight: 700, transform: 'none', tracking: '-0.02em' },
  mono: { display: 'ui-monospace,"Cascadia Mono",Consolas,Menlo,monospace', body: 'ui-monospace,"Cascadia Mono",Consolas,Menlo,monospace', weight: 700, transform: 'uppercase', tracking: '-0.04em' },
};

const DEFAULTS = {
  storeName: 'LOAMLINE',
  tagline: 'Trail-tested MTB components',
  heroTitle: 'Parts built for the way down.',
  heroSub: 'Suspension, wheels, brakes and drivetrain — hand-picked, abused on our local trails, then put on the shelf. If it survives Tuesday-night shuttle laps, it’s in here.',
  announcement: 'Free shipping over {freeShip} · 60-day dirt-tested returns · Free setup advice',
  showAnnouncement: true,
  showHero: true,
  preset: 'loam',
  mode: 'light',
  accent: '#e2621b',
  font: 'grotesk',
  radius: 14,
  columns: 4,
  cardStyle: 'outlined',
  density: 'cozy',
  view: 'grid',
  topo: true,
  motion: true,
  currency: 'USD',
  units: 'g',
};

/* =============================== APP =============================== */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const f1 = (n) => +n.toFixed(1);
const byId = (id) => PRODUCTS.find((p) => p.id === id);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

const storage = {
  get(k, fallback) {
    try {
      const v = localStorage.getItem('loamline:' + k);
      return v ? JSON.parse(v) : fallback;
    } catch {
      return fallback;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem('loamline:' + k, JSON.stringify(v));
    } catch {
      /* storage full or disabled — the store still works for this visit */
    }
  },
};

let settings = sanitizeSettings(storage.get('settings', {}));
let cart = storage.get('cart', []).filter((i) => byId(i.id) && i.qty > 0);
let favs = new Set(storage.get('favs', []));
const MAX_PRICE = Math.max(...PRODUCTS.map((p) => p.price));
const filters = { cats: new Set(), disc: new Set(), wheel: '', maxPrice: MAX_PRICE, saved: false, sort: 'featured', q: '' };
let currentRoute = '';
let pendingScroll = null;
let lastFocus = null;
let dlg = null;

const co = {
  step: 1,
  errors: {},
  contact: Object.assign(
    { email: '', phone: '', first: '', last: '', address: '', apt: '', city: '', region: '', postal: '', country: 'US' },
    storage.get('contact', {})
  ),
  ship: 'standard',
  addons: {},
  giftNote: '',
  pay: 'card',
  card: { ccnum: '', ccname: '', ccexp: '', cccvc: '' },
  billingSame: true,
  billPostal: '',
  terms: false,
  promo: null,
  promoMsg: '',
};

function sanitizeSettings(raw) {
  const s = { ...DEFAULTS };
  if (raw && typeof raw === 'object') {
    for (const k of Object.keys(DEFAULTS)) {
      if (typeof raw[k] === typeof DEFAULTS[k]) s[k] = raw[k];
    }
  }
  if (!PRESETS[s.preset]) s.preset = DEFAULTS.preset;
  if (!FONTS[s.font]) s.font = DEFAULTS.font;
  if (!STORE.currencies[s.currency]) s.currency = DEFAULTS.currency;
  if (!/^#[0-9a-f]{6}$/i.test(s.accent)) s.accent = PRESETS[s.preset].accent;
  s.radius = clamp(s.radius, 0, 28);
  s.columns = clamp(s.columns, 2, 5);
  return s;
}

/* ---------- formatting ---------- */

function money(usd) {
  const c = STORE.currencies[settings.currency] || STORE.currencies.USD;
  const v = usd * c.rate;
  const whole = Math.abs(v - Math.round(v)) < 0.005;
  return new Intl.NumberFormat(c.locale, {
    style: 'currency',
    currency: settings.currency,
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(v);
}

function weight(g) {
  return settings.units === 'oz' ? `${(g * 0.035274).toFixed(1)} oz` : `${g.toLocaleString()} g`;
}

function addBusinessDays(n) {
  const d = new Date();
  let added = 0;
  while (added < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) added++;
  }
  return d;
}

function etaText(m) {
  const fmt = (d) => d.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' });
  if (m.eta[1] === 0) return 'today';
  const a = m.eta[0] === 0 ? 'Today' : fmt(addBusinessDays(m.eta[0]));
  return `${a} – ${fmt(addBusinessDays(m.eta[1]))}`;
}

function inkFor(hex) {
  const n = parseInt(hex.slice(1), 16);
  const lin = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return L > 0.4 ? '#111111' : '#ffffff';
}

function seeded(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- product option helpers ---------- */

const optVals = (o) => o.values.map((v) => (typeof v === 'string' ? { v, p: 0 } : { p: 0, ...v }));

function defaultOpts(p) {
  const o = {};
  (p.options || []).forEach((opt) => (o[opt.key] = optVals(opt)[opt.default || 0].v));
  return o;
}

function unitPrice(p, opts) {
  let x = p.price;
  (p.options || []).forEach((opt) => {
    const val = optVals(opt).find((v) => v.v === opts[opt.key]);
    if (val) x += val.p;
  });
  return x;
}

const hasUpcharge = (p) => (p.options || []).some((o) => optVals(o).some((v) => v.p > 0));
const optsText = (item) => [SWATCHES[item.color]?.name, ...Object.values(item.opts || {})].filter(Boolean).join(' · ');

/* =========================== ILLUSTRATIONS =========================== */

const DARK = '#1f1f22';
const STEEL = '#d5d9de';
const HOLE = 'style="fill:var(--media)"';

const PARTS = {
  wheel(c) {
    let spokes = '';
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const b = a + (i % 2 ? 0.38 : -0.38);
      spokes += `<line x1="${f1(100 + 10 * Math.cos(a))}" y1="${f1(100 + 10 * Math.sin(a))}" x2="${f1(100 + 70 * Math.cos(b))}" y2="${f1(100 + 70 * Math.sin(b))}"/>`;
    }
    return `<circle cx="100" cy="100" r="84" fill="none" stroke="${DARK}" stroke-width="14"/>
      <circle cx="100" cy="100" r="92" fill="none" stroke="${DARK}" stroke-width="6" stroke-dasharray="5 4"/>
      <circle cx="100" cy="100" r="73" fill="none" stroke="#3a3a40" stroke-width="7"/>
      <g stroke="#8a8f96" stroke-width="1.3">${spokes}</g>
      <circle cx="100" cy="100" r="15" fill="${c}"/><circle cx="100" cy="100" r="6" fill="${DARK}"/>`;
  },
  tire(c) {
    return `<circle cx="100" cy="100" r="74" fill="none" stroke="${DARK}" stroke-width="28"/>
      <circle cx="100" cy="100" r="91" fill="none" stroke="${DARK}" stroke-width="10" stroke-dasharray="8 5"/>
      <circle cx="100" cy="100" r="67" fill="none" stroke="${c}" stroke-width="4"/>
      <circle cx="100" cy="100" r="78" fill="none" stroke="#3b3b40" stroke-width="1.5" stroke-dasharray="2 6"/>
      <circle cx="100" cy="100" r="58" fill="none" stroke="#9aa0a7" stroke-width="3" opacity=".5"/>`;
  },
  rotor(c) {
    let holes = '';
    for (let i = 0; i < 30; i++) {
      const a = (i / 30) * Math.PI * 2;
      const r = i % 2 ? 74 : 83;
      holes += `<circle cx="${f1(100 + r * Math.cos(a))}" cy="${f1(100 + r * Math.sin(a))}" r="3.2" ${HOLE}/>`;
    }
    let arms = '';
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      arms += `<path d="M${f1(100 + 20 * Math.cos(a))} ${f1(100 + 20 * Math.sin(a))} Q ${f1(100 + 50 * Math.cos(a + 0.5))} ${f1(100 + 50 * Math.sin(a + 0.5))} ${f1(100 + 66 * Math.cos(a + 0.25))} ${f1(100 + 66 * Math.sin(a + 0.25))}"/>`;
    }
    return `<circle cx="100" cy="100" r="78" fill="none" stroke="#a9adb3" stroke-width="22"/>${holes}
      <g stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none">${arms}</g>
      <circle cx="100" cy="100" r="24" fill="${c}"/><circle cx="100" cy="100" r="11" ${HOLE}/>`;
  },
  brake(c) {
    return `<circle cx="70" cy="125" r="66" fill="none" stroke="#a9adb3" stroke-width="16"/>
      <circle cx="70" cy="125" r="20" fill="#a9adb3" opacity=".5"/>
      <path d="M150 52 C 186 26 190 8 168 -4" stroke="${DARK}" stroke-width="5" fill="none"/>
      <g transform="rotate(-38 110 70)">
        <rect x="64" y="40" width="104" height="54" rx="18" fill="${c}"/>
        <rect x="64" y="40" width="104" height="18" rx="9" fill="#fff" opacity=".18"/>
        <circle cx="94" cy="68" r="10" fill="${DARK}" opacity=".35"/><circle cx="138" cy="68" r="10" fill="${DARK}" opacity=".35"/>
        <rect x="74" y="90" width="84" height="9" rx="4" fill="${DARK}" opacity=".55"/>
      </g>`;
  },
  fork(c) {
    return `<rect x="93" y="6" width="14" height="42" rx="3" fill="${DARK}"/>
      <path d="M46 46 H154 L144 72 H56Z" fill="${c}"/>
      <rect x="58" y="70" width="15" height="58" fill="${STEEL}"/><rect x="127" y="70" width="15" height="58" fill="${STEEL}"/>
      <rect x="61" y="70" width="4" height="58" fill="#fff" opacity=".6"/><rect x="130" y="70" width="4" height="58" fill="#fff" opacity=".6"/>
      <rect x="53" y="118" width="25" height="72" rx="9" fill="${c}"/><rect x="122" y="118" width="25" height="72" rx="9" fill="${c}"/>
      <path d="M56 140 Q100 116 144 140" stroke="${c}" stroke-width="11" fill="none"/>
      <circle cx="65" cy="182" r="6" ${HOLE}/><circle cx="134" cy="182" r="6" ${HOLE}/>
      <rect x="56" y="122" width="6" height="60" rx="3" fill="#fff" opacity=".18"/>`;
  },
  shock(c) {
    let pts = '';
    for (let i = 0; i <= 9; i++) pts += `${i % 2 ? 130 : 70},${f1(80 + i * 8.6)} `;
    return `<rect x="86" y="8" width="28" height="28" rx="12" fill="${DARK}"/><circle cx="100" cy="22" r="6" ${HOLE}/>
      <rect x="80" y="32" width="40" height="44" rx="7" fill="#3a3a40"/>
      <rect x="120" y="38" width="22" height="30" rx="6" fill="#3a3a40"/>
      <rect x="92" y="72" width="16" height="92" fill="${STEEL}"/>
      <polyline points="${pts}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="82" y="158" width="36" height="14" rx="4" fill="${DARK}"/>
      <circle cx="100" cy="182" r="13" fill="${DARK}"/><circle cx="100" cy="182" r="5.5" ${HOLE}/>`;
  },
  crank(c) {
    let bolts = '';
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      bolts += `<circle cx="${f1(80 + 34 * Math.cos(a))}" cy="${f1(100 + 34 * Math.sin(a))}" r="3.5" fill="${STEEL}"/>`;
    }
    return `<circle cx="80" cy="100" r="64" fill="none" stroke="${DARK}" stroke-width="9" stroke-dasharray="4.6 3.4"/>
      <circle cx="80" cy="100" r="56" fill="none" stroke="#3a3a40" stroke-width="10"/>
      <circle cx="80" cy="100" r="44" fill="none" stroke="#3a3a40" stroke-width="3" opacity=".5"/>${bolts}
      <g transform="rotate(38 80 100)">
        <rect x="68" y="88" width="122" height="24" rx="12" fill="${c}"/>
        <rect x="72" y="90" width="112" height="7" rx="3.5" fill="#fff" opacity=".22"/>
        <circle cx="176" cy="100" r="6" ${HOLE}/>
      </g>
      <circle cx="80" cy="100" r="15" fill="${c}"/><circle cx="80" cy="100" r="6" fill="${DARK}"/>`;
  },
  cassette(c) {
    let rings = '';
    for (let i = 0; i < 12; i++) {
      const r = 84 - i * 5.6;
      const col = i === 0 ? c : i % 2 ? '#8d939a' : '#b4b9bf';
      rings += `<circle cx="100" cy="100" r="${f1(r)}" fill="none" stroke="${col}" stroke-width="${i === 0 ? 7 : 4}" stroke-dasharray="3 2.2"/>`;
    }
    return `${rings}<circle cx="100" cy="100" r="18" fill="${DARK}"/><circle cx="100" cy="100" r="8" ${HOLE}/>`;
  },
  derailleur(c) {
    const pulley = (x, y) =>
      `<circle cx="${x}" cy="${y}" r="16" fill="#3a3a40" stroke="${DARK}" stroke-width="5" stroke-dasharray="3 2.4"/><circle cx="${x}" cy="${y}" r="5" fill="${STEEL}"/>`;
    return `<path d="M96 18 h52 a16 16 0 0 1 16 16 v18 a16 16 0 0 1 -16 16 h-40 Z" fill="${DARK}"/>
      <circle cx="146" cy="40" r="7" fill="${STEEL}"/>
      <rect x="96" y="54" width="28" height="44" rx="10" fill="${c}" transform="rotate(24 110 76)"/>
      <rect x="70" y="80" width="44" height="112" rx="22" fill="${c}" transform="rotate(-12 92 136)"/>
      <rect x="76" y="88" width="10" height="94" rx="5" fill="#fff" opacity=".18" transform="rotate(-12 92 136)"/>
      ${pulley(88, 104)}${pulley(100, 166)}`;
  },
  handlebar(c) {
    return `<path d="M14 88 C 52 88 64 108 100 108 C 136 108 148 88 186 88" fill="none" stroke="${DARK}" stroke-width="14" stroke-linecap="round"/>
      <path d="M22 84 C 52 84 64 103 100 103" fill="none" stroke="#fff" stroke-width="2.5" opacity=".18"/>
      <rect x="4" y="77" width="44" height="23" rx="10" fill="#3a3a40"/><rect x="152" y="77" width="44" height="23" rx="10" fill="#3a3a40"/>
      <rect x="44" y="75" width="7" height="27" rx="2" fill="${c}"/><rect x="149" y="75" width="7" height="27" rx="2" fill="${c}"/>
      <rect x="80" y="96" width="40" height="30" rx="8" fill="${c}"/>
      <rect x="86" y="120" width="28" height="56" rx="8" fill="${c}"/>
      <circle cx="90" cy="111" r="3" fill="${DARK}"/><circle cx="110" cy="111" r="3" fill="${DARK}"/>
      <rect x="80" y="164" width="40" height="10" rx="3" fill="${DARK}"/>`;
  },
  dropper(c) {
    return `<path d="M30 34 C 62 18 124 16 176 28 C 182 37 170 45 150 45 C 110 47 70 52 40 49 C 26 47 22 40 30 34Z" fill="${DARK}"/>
      <path d="M44 34 C 80 24 130 23 168 29" stroke="#fff" stroke-width="2" fill="none" opacity=".2"/>
      <rect x="82" y="44" width="36" height="12" rx="4" fill="${c}"/>
      <rect x="91" y="54" width="18" height="52" fill="${STEEL}"/><rect x="94" y="54" width="4" height="52" fill="#fff" opacity=".6"/>
      <rect x="84" y="102" width="32" height="16" rx="5" fill="${c}"/>
      <rect x="88" y="116" width="24" height="80" rx="6" fill="#3a3a40"/>
      <path d="M100 196 C 100 210 140 206 160 186" stroke="${DARK}" stroke-width="4" fill="none"/>`;
  },
  pedals(c) {
    let pins = '';
    const spots = [[52, 58], [100, 52], [148, 58], [44, 100], [156, 100], [52, 142], [100, 148], [148, 142], [76, 55], [124, 55], [76, 145]];
    spots.forEach(([x, y]) => (pins += `<circle cx="${x}" cy="${y}" r="4.2" fill="${STEEL}" stroke="${DARK}" stroke-width="1"/>`));
    return `<rect x="0" y="90" width="40" height="20" rx="4" fill="${DARK}"/>
      <rect x="30" y="38" width="140" height="124" rx="26" fill="${c}"/>
      <rect x="34" y="42" width="132" height="22" rx="11" fill="#fff" opacity=".16"/>
      <rect x="64" y="72" width="72" height="56" rx="14" ${HOLE}/>
      <rect x="64" y="94" width="72" height="12" fill="${c}" opacity=".9"/>${pins}`;
  },
  grips(c) {
    const grip = (y) => {
      let ribs = '';
      for (let x = 46; x < 150; x += 9) ribs += `<rect x="${x}" y="${y + 3}" width="4" height="30" rx="2" fill="#000" opacity=".25"/>`;
      return `<rect x="28" y="${y}" width="140" height="36" rx="15" fill="#2f2f35"/>${ribs}
        <rect x="160" y="${y - 3}" width="16" height="42" rx="4" fill="${c}"/>
        <circle cx="168" cy="${y + 18}" r="3" fill="${DARK}"/>
        <rect x="22" y="${y + 2}" width="10" height="32" rx="5" fill="${DARK}"/>`;
    };
    return `<g transform="rotate(-18 100 100)">${grip(52)}${grip(112)}</g>`;
  },
};

function partSVG(icon, color, cls = '') {
  const draw = PARTS[icon] || PARTS.wheel;
  return `<svg class="part ${cls}" viewBox="-10 -10 220 220" aria-hidden="true" focusable="false">${draw(color)}</svg>`;
}

function signSVG(d, size = 18) {
  const shapes = {
    xc: '<circle cx="12" cy="12" r="9" fill="#2e9e4f"/>',
    trail: '<rect x="3.5" y="3.5" width="17" height="17" rx="1" fill="#2463c9"/>',
    enduro: '<path d="M12 1.5 22.5 12 12 22.5 1.5 12Z" fill="currentColor"/>',
    dh: '<path d="M7 3.5 13 12 7 20.5 1 12ZM17 3.5 23 12 17 20.5 11 12Z" fill="currentColor"/>',
  };
  return `<svg class="sign" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${shapes[d]}</svg>`;
}

const ICONS = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>',
  bike: '<svg viewBox="0 0 40 24" aria-hidden="true"><circle cx="8" cy="16" r="6"/><circle cx="32" cy="16" r="6"/><path d="M8 16 15 6h10l7 10M15 6l5 10h-12M20 16l5-10M13 3h5"/></svg>',
  flag: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 22V3M5 4h12l-3 4 3 4H5"/></svg>',
  check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  truck: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>',
  wrench: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 0 5 5L13 18a2.1 2.1 0 0 1-3-3l6.5-6.5Z M14.5 6.5 17 4l3 3-2.5 2.5"/><path d="m4 20 6-6"/></svg>',
  return: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg>',
  lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
};

function stars(r) {
  return `<span class="stars" style="--r:${r}" role="img" aria-label="${r} out of 5 stars">★★★★★</span>`;
}

/* ============================ BACKGROUNDS ============================ */

function smoothClosed(p) {
  const n = p.length;
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m = mid(p[n - 1], p[0]);
  let d = `M${f1(m[0])} ${f1(m[1])}`;
  for (let i = 0; i < n; i++) {
    const c = p[i];
    const nx = mid(p[i], p[(i + 1) % n]);
    d += `Q${f1(c[0])} ${f1(c[1])} ${f1(nx[0])} ${f1(nx[1])}`;
  }
  return d + 'Z';
}

function buildTopo() {
  const rnd = seeded(42);
  const centers = [[240, 200], [1260, 170], [880, 760], [180, 900], [1520, 860], [640, 380]];
  let paths = '';
  centers.forEach(([cx, cy]) => {
    const ph = [rnd() * 6.28, rnd() * 6.28, rnd() * 6.28];
    const levels = 6 + Math.floor(rnd() * 6);
    for (let l = 1; l <= levels; l++) {
      const pts = [];
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const r = l * 32 * (1 + 0.22 * Math.sin(3 * a + ph[0] + l * 0.18) + 0.12 * Math.sin(5 * a + ph[1]) + 0.06 * Math.sin(7 * a + ph[2] + l * 0.3));
        pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a) * 0.78]);
      }
      paths += `<path d="${smoothClosed(pts)}"${l % 5 === 0 ? ' class="idx"' : ''}/>`;
    }
  });
  const svg = $('#topoBg');
  svg.setAttribute('viewBox', '0 0 1600 1000');
  svg.setAttribute('preserveAspectRatio', 'xMidYMid slice');
  svg.innerHTML = `<g fill="none">${paths}</g>`;
}

function profile(w = 560, h = 220) {
  const rnd = seeded(7);
  const pts = [];
  const n = 30;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const y = 30 + t * (h - 80) + Math.sin(i * 0.85) * 12 + (rnd() - 0.5) * 16 - (i > 18 && i < 22 ? 18 : 0);
    pts.push([t * w, clamp(y, 12, h - 20)]);
  }
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    d += ` Q${f1(x0)} ${f1(y0)} ${f1((x0 + x1) / 2)} ${f1((y0 + y1) / 2)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L${f1(last[0])} ${f1(last[1])}`;
  return { line: d, area: `${d} L${w} ${h} L0 ${h} Z`, pts };
}

/* ============================== ROUTING ============================== */

function route() {
  const h = location.hash || '#/';
  let next = 'shop';
  if (h.startsWith('#/checkout')) next = 'checkout';
  else if (h.startsWith('#/order/')) next = 'order';
  const changed = next !== currentRoute;
  currentRoute = next;

  if (next === 'checkout') renderCheckout();
  else if (next === 'order') renderOrder(decodeURIComponent(h.slice(8)));
  else renderShop();

  if (pendingScroll) {
    const target = pendingScroll;
    pendingScroll = null;
    requestAnimationFrame(() => scrollToEl(target));
  } else if (changed || next !== 'shop') {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function scrollToEl(sel) {
  const el = $(sel);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 80;
  window.scrollTo({ top: y, behavior: settings.motion && !reduceMotion.matches ? 'smooth' : 'instant' });
}

function goShop(target = '#shop') {
  closePanels(true);
  if (currentRoute !== 'shop') {
    pendingScroll = target;
    location.hash = '#/';
  } else {
    scrollToEl(target);
  }
}

/* =============================== SHOP =============================== */

const countBy = (fn) => PRODUCTS.filter(fn).length;

function renderShop() {
  const s = settings;
  const pf = profile();
  const mid = pf.pts[11];
  const motion = s.motion && !reduceMotion.matches;
  const filtersOpen = matchMedia('(min-width: 900px)').matches;

  $('#app').innerHTML = `
    ${s.showHero ? `
    <section class="hero wrap">
      <div class="hero-copy">
        <p class="eyebrow"><span class="pulse"></span> Winter ’26 drop · tested on local dirt</p>
        <h1 class="display" id="heroTitle">${esc(s.heroTitle)}</h1>
        <p class="lede" id="heroSub">${esc(s.heroSub)}</p>
        <div class="hero-cta">
          <button class="btn btn-lg" data-action="go-shop">Shop all parts</button>
          <button class="btn btn-lg btn-ghost" data-action="open-customizer">Make this store yours</button>
        </div>
        <ul class="hero-proof">
          <li><b>${PRODUCTS.length}</b> parts in stock</li>
          <li><b>4.7★</b> avg. rider rating</li>
          <li><b>24h</b> dispatch</li>
        </ul>
      </div>
      <div class="hero-art">
        <div class="trail-card">
          <div class="trail-card-head">
            ${signSVG('enduro', 26)}
            <div><strong>Widowmaker Ridge</strong><small>Test segment · 4.2 km <span class="live"><i></i> 12 riders out</span></small></div>
          </div>
          <svg class="profile" viewBox="0 0 560 220" role="img" aria-label="Elevation profile of a descending trail">
            <defs><linearGradient id="pfFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" style="stop-color:var(--accent);stop-opacity:.38"/>
              <stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/>
            </linearGradient></defs>
            <g class="profile-grid">${[50, 100, 150, 200].map((y) => `<line x1="0" x2="560" y1="${y}" y2="${y}"/>`).join('')}</g>
            <path d="${pf.area}" fill="url(#pfFill)"/>
            <path id="trailPath" class="profile-line" d="${pf.line}"/>
            <g class="rider" ${motion ? '' : `transform="translate(${f1(mid[0])} ${f1(mid[1])})"`}>
              <circle r="11" class="rider-halo"/><circle r="6.5" class="rider-dot"/>
              ${motion ? '<animateMotion dur="10s" repeatCount="indefinite" calcMode="linear"><mpath href="#trailPath"/></animateMotion>' : ''}
            </g>
          </svg>
          <dl class="trail-stats">
            <div><dt>Descent</dt><dd>−1,240 m</dd></div>
            <div><dt>Max grade</dt><dd>−24%</dd></div>
            <div><dt>Surface</dt><dd>Hero dirt</dd></div>
          </dl>
        </div>
        <div class="sticker" aria-hidden="true">Every part<br/>ridden here<br/>first</div>
        <div class="hero-part hp-1" aria-hidden="true">${partSVG('rotor', SWATCHES.gold.hex)}</div>
        <div class="hero-part hp-2" aria-hidden="true">${partSVG('wheel', s.accent)}</div>
      </div>
    </section>` : ''}

    <section class="wrap signs-strip" id="signs" aria-label="Shop by ride style">
      ${Object.entries(DISCIPLINES).map(([k, d]) => `
        <button class="sign-card" data-action="disc-sign" data-disc="${k}" aria-pressed="${filters.disc.has(k)}">
          <span class="sign-big">${signSVG(k, 40)}</span>
          <span class="sign-text"><strong>${d.full}</strong><small>${d.note}</small></span>
          <span class="sign-count">${countBy((p) => p.disc.includes(k))}</span>
        </button>`).join('')}
    </section>

    <section class="wrap shop" id="shop">
      <details class="filters" ${filtersOpen ? 'open' : ''}>
        <summary>Filters</summary>
        <div class="filter-group">
          <h4>Category</h4>
          ${Object.entries(CATEGORIES).map(([k, v]) => `
            <label class="check"><input type="checkbox" data-filter="cats" value="${k}" ${filters.cats.has(k) ? 'checked' : ''}/>
              <span>${v}</span><em>${countBy((p) => p.cat === k)}</em></label>`).join('')}
        </div>
        <div class="filter-group">
          <h4>Ride style</h4>
          ${Object.entries(DISCIPLINES).map(([k, d]) => `
            <label class="check"><input type="checkbox" data-filter="disc" value="${k}" ${filters.disc.has(k) ? 'checked' : ''}/>
              <span>${signSVG(k, 14)} ${d.full}</span></label>`).join('')}
        </div>
        <div class="filter-group">
          <h4>Wheel size</h4>
          <div class="seg seg-sm">
            ${[['', 'Any'], ['27.5', '27.5"'], ['29', '29"']].map(([v, l]) => `
              <label><input type="radio" name="f-wheel" data-filter="wheel" value="${v}" ${filters.wheel === v ? 'checked' : ''}/><span>${l}</span></label>`).join('')}
          </div>
        </div>
        <div class="filter-group">
          <h4>Max price <output id="priceOut">${money(filters.maxPrice)}</output></h4>
          <input type="range" min="30" max="${MAX_PRICE}" step="10" value="${filters.maxPrice}" data-filter="maxPrice" aria-label="Maximum price"/>
        </div>
        <div class="filter-group">
          <label class="switch"><input type="checkbox" data-filter="saved" ${filters.saved ? 'checked' : ''}/><span>Saved parts only <em id="favCount">${favs.size}</em></span></label>
        </div>
        <button class="btn btn-ghost btn-sm btn-block" data-action="clear-filters">Clear all filters</button>
      </details>

      <div class="results">
        <div class="toolbar">
          <p id="resultCount" aria-live="polite"></p>
          <div class="chips" id="activeChips"></div>
          <div class="toolbar-right">
            <label class="select-sm"><span class="sr-only">Sort by</span>
              <select id="sort">
                ${[['featured', 'Featured'], ['price-asc', 'Price: low → high'], ['price-desc', 'Price: high → low'], ['weight', 'Lightest first'], ['rating', 'Top rated']]
                  .map(([v, l]) => `<option value="${v}" ${filters.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </label>
            <div class="seg seg-sm view-toggle" role="group" aria-label="View">
              <button data-action="set-view" data-value="grid" aria-pressed="${s.view === 'grid'}" aria-label="Grid view">▦</button>
              <button data-action="set-view" data-value="list" aria-pressed="${s.view === 'list'}" aria-label="List view">☰</button>
            </div>
          </div>
        </div>
        <div class="grid" id="grid"></div>
      </div>
    </section>

    <section class="wrap perks">
      <div class="perk">${ICONS.return}<div><strong>60-day dirt-tested returns</strong><p>Ride it. If it’s not right, send it back — muddy is fine.</p></div></div>
      <div class="perk">${ICONS.truck}<div><strong>Free shipping over ${money(STORE.freeShippingOver)}</strong><p>Packed same day if you order by 2 pm.</p></div></div>
      <div class="perk">${ICONS.wrench}<div><strong>Free setup advice</strong><p>Real mechanics. Suspension setup sheets with every fork & shock.</p></div></div>
    </section>`;

  renderGrid();
}

function filtered() {
  const q = filters.q.trim().toLowerCase();
  const list = PRODUCTS.filter(
    (p) =>
      (!filters.cats.size || filters.cats.has(p.cat)) &&
      (!filters.disc.size || p.disc.some((d) => filters.disc.has(d))) &&
      (!filters.wheel || !p.wheel || p.wheel.includes(filters.wheel)) &&
      p.price <= filters.maxPrice &&
      (!filters.saved || favs.has(p.id)) &&
      (!q || `${p.name} ${p.blurb} ${CATEGORIES[p.cat]} ${p.disc.map((d) => DISCIPLINES[d].full).join(' ')}`.toLowerCase().includes(q))
  );
  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    weight: (a, b) => a.weight - b.weight,
    rating: (a, b) => b.rating - a.rating,
  };
  if (sorters[filters.sort]) list.sort(sorters[filters.sort]);
  return list;
}

function cardHTML(p, i) {
  const color = p.colors[0];
  const name = esc(p.name);
  return `
    <article class="card" style="--i:${i}">
      ${p.badge ? `<span class="badge ${p.compareAt ? 'badge-sale' : ''}">${p.badge}</span>` : ''}
      <button class="fav" data-action="fav" data-id="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="Save ${name}">${ICONS.heart}</button>
      <button class="card-media" data-action="open-product" data-id="${p.id}" aria-label="View ${name}" tabindex="-1">${partSVG(p.icon, SWATCHES[color].hex)}</button>
      <div class="card-body">
        <div class="card-meta"><span>${CATEGORIES[p.cat]}</span><span class="signs">${p.disc.map((d) => signSVG(d, 13)).join('')}</span></div>
        <h3 class="card-title"><button class="linkish" data-action="open-product" data-id="${p.id}">${name}</button></h3>
        <p class="card-blurb">${esc(p.blurb)}</p>
        <p class="card-spec">${weight(p.weight)} · ${stars(p.rating)} <span class="muted">(${p.reviews})</span></p>
        <div class="card-swatches">
          ${p.colors.map((c) => `<span class="dot" data-id="${p.id}" data-color="${c}" style="background:${SWATCHES[c].hex}" title="${SWATCHES[c].name}"></span>`).join('')}
        </div>
        <div class="card-foot">
          <span class="price">${hasUpcharge(p) ? '<small>from</small> ' : ''}${money(p.price)}${p.compareAt ? ` <s>${money(p.compareAt)}</s>` : ''}</span>
          <button class="btn btn-sm" data-action="quick-add" data-id="${p.id}" aria-label="Add ${name} to cart">Add <span aria-hidden="true">+</span></button>
        </div>
      </div>
    </article>`;
}

function renderGrid() {
  const grid = $('#grid');
  if (!grid) return;
  const list = filtered();
  grid.innerHTML = list.length
    ? list.map(cardHTML).join('')
    : `<div class="empty">
        ${partSVG('tire', settings.accent)}
        <h3>No parts on this line.</h3>
        <p>Nothing matches those filters. Try widening the search.</p>
        <button class="btn" data-action="clear-filters">Clear filters</button>
      </div>`;
  $('#resultCount').innerHTML = `<b>${list.length}</b> ${list.length === 1 ? 'part' : 'parts'}${filters.q ? ` for “${esc(filters.q)}”` : ''}`;

  const chips = [
    ...[...filters.cats].map((c) => ['cats', c, CATEGORIES[c]]),
    ...[...filters.disc].map((d) => ['disc', d, DISCIPLINES[d].full]),
    ...(filters.wheel ? [['wheel', filters.wheel, filters.wheel + '"']] : []),
    ...(filters.maxPrice < MAX_PRICE ? [['maxPrice', '', 'Under ' + money(filters.maxPrice)]] : []),
    ...(filters.saved ? [['saved', '', 'Saved']] : []),
    ...(filters.q ? [['q', '', `“${filters.q}”`]] : []),
  ];
  $('#activeChips').innerHTML = chips
    .map(([t, v, l]) => `<button class="chip-x" data-action="remove-chip" data-type="${t}" data-value="${esc(v)}">${esc(l)} <span aria-hidden="true">×</span><span class="sr-only">Remove filter</span></button>`)
    .join('');
}

function syncFilterUI() {
  $$('[data-filter="cats"]').forEach((i) => (i.checked = filters.cats.has(i.value)));
  $$('[data-filter="disc"]').forEach((i) => (i.checked = filters.disc.has(i.value)));
  $$('[data-filter="wheel"]').forEach((i) => (i.checked = filters.wheel === i.value));
  $$('[data-filter="saved"]').forEach((i) => (i.checked = filters.saved));
  const range = $('[data-filter="maxPrice"]');
  if (range) range.value = filters.maxPrice;
  if ($('#priceOut')) $('#priceOut').textContent = money(filters.maxPrice);
  $$('.sign-card').forEach((b) => b.setAttribute('aria-pressed', filters.disc.has(b.dataset.disc)));
  if ($('#search').value !== filters.q) $('#search').value = filters.q;
  renderGrid();
}

function resetFilters() {
  filters.cats.clear();
  filters.disc.clear();
  filters.wheel = '';
  filters.maxPrice = MAX_PRICE;
  filters.saved = false;
  filters.q = '';
  syncFilterUI();
}

function toggleSet(set, v) {
  set.has(v) ? set.delete(v) : set.add(v);
}

function toggleFav(id, btn) {
  toggleSet(favs, id);
  storage.set('favs', [...favs]);
  btn.setAttribute('aria-pressed', favs.has(id));
  $$(`.fav[data-id="${id}"]`).forEach((b) => b.setAttribute('aria-pressed', favs.has(id)));
  if ($('#favCount')) $('#favCount').textContent = favs.size;
  if (filters.saved) renderGrid();
}

/* ============================ PRODUCT DIALOG ============================ */

const dialogEl = $('#productDialog');

function openProduct(id) {
  const p = byId(id);
  if (!p) return;
  dlg = { id, color: p.colors[0], opts: defaultOpts(p), qty: 1 };
  dialogEl.innerHTML = `
    <div class="pd">
      <button class="icon-btn pd-close" data-action="close-dialog" aria-label="Close">&times;</button>
      <div class="pd-media">
        <div id="pdMedia">${partSVG(p.icon, SWATCHES[dlg.color].hex)}</div>
        <span class="pd-color-name" id="pdColorName">${SWATCHES[dlg.color].name}</span>
      </div>
      <div class="pd-info">
        <p class="eyebrow">${CATEGORIES[p.cat]}${p.badge ? ` · ${p.badge}` : ''}</p>
        <h2 class="display">${esc(p.name)}</h2>
        <p class="pd-rating">${stars(p.rating)} <b>${p.rating}</b> <span class="muted">· ${p.reviews} rider reviews</span></p>
        <p class="pd-price"><span id="pdPrice">${money(unitPrice(p, dlg.opts))}</span>${p.compareAt ? ` <s>${money(p.compareAt)}</s>` : ''}</p>
        <p class="pd-desc">${esc(p.desc)}</p>
        <div class="pd-disc">${p.disc.map((d) => `<span class="tag">${signSVG(d, 13)} ${DISCIPLINES[d].full}</span>`).join('')}</div>

        <fieldset class="opt">
          <legend>${esc(p.colorLabel || 'Finish')}</legend>
          <div class="swatches">
            ${p.colors.map((c) => `
              <label class="swatch" style="--sw:${SWATCHES[c].hex}" title="${SWATCHES[c].name}">
                <input type="radio" name="pd-color" value="${c}" data-dlg="color" ${c === dlg.color ? 'checked' : ''}/>
                <span class="sr-only">${SWATCHES[c].name}</span>
              </label>`).join('')}
          </div>
        </fieldset>

        ${(p.options || []).map((opt) => `
          <fieldset class="opt">
            <legend>${esc(opt.label)}</legend>
            <div class="opt-chips">
              ${optVals(opt).map((v) => `
                <label class="opt-chip"><input type="radio" name="pd-${opt.key}" value="${esc(v.v)}" data-dlg="opt" data-key="${opt.key}" ${dlg.opts[opt.key] === v.v ? 'checked' : ''}/>
                  <span>${esc(v.v)}${v.p ? ` <em>+${money(v.p)}</em>` : ''}</span></label>`).join('')}
            </div>
          </fieldset>`).join('')}

        <div class="pd-buy">
          <div class="qty" role="group" aria-label="Quantity">
            <button data-action="dlg-qty" data-d="-1" aria-label="Decrease quantity">−</button>
            <output id="pdQty">1</output>
            <button data-action="dlg-qty" data-d="1" aria-label="Increase quantity">+</button>
          </div>
          <button class="btn btn-lg pd-add" data-action="dlg-add">Add to cart · <span id="pdTotal">${money(unitPrice(p, dlg.opts))}</span></button>
          <button class="fav fav-inline" data-action="fav" data-id="${p.id}" aria-pressed="${favs.has(p.id)}" aria-label="Save ${esc(p.name)}">${ICONS.heart}</button>
        </div>

        <dl class="specs">
          <div><dt>Weight</dt><dd>${weight(p.weight)}</dd></div>
          ${p.wheel ? `<div><dt>Wheel sizes</dt><dd>${p.wheel.map((w) => w + '"').join(' / ')}</dd></div>` : ''}
          ${Object.entries(p.specs || {}).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}
        </dl>
      </div>
    </div>`;
  dialogEl.showModal();
  $('.pd-add', dialogEl).focus();
}

function updateDialog() {
  const p = byId(dlg.id);
  const unit = unitPrice(p, dlg.opts);
  $('#pdMedia').innerHTML = partSVG(p.icon, SWATCHES[dlg.color].hex, 'swap');
  $('#pdColorName').textContent = SWATCHES[dlg.color].name;
  $('#pdPrice').textContent = money(unit);
  $('#pdQty').textContent = dlg.qty;
  $('#pdTotal').textContent = money(unit * dlg.qty);
}

dialogEl.addEventListener('click', (e) => {
  if (e.target === dialogEl) dialogEl.close();
});

/* ================================ CART ================================ */

function saveCart() {
  storage.set('cart', cart);
}

const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);
const subtotal = () => cart.reduce((s, i) => s + unitPrice(byId(i.id), i.opts) * i.qty, 0);

function addToCart(id, opts, color, qty = 1) {
  const p = byId(id);
  const key = `${id}|${color}|${JSON.stringify(opts)}`;
  const existing = cart.find((i) => i.key === key);
  if (existing) existing.qty = clamp(existing.qty + qty, 1, 20);
  else cart.push({ key, id, opts, color, qty });
  saveCart();
  cartChanged();
  const btn = $('#cartBtn');
  btn.classList.remove('bump');
  void btn.offsetWidth;
  btn.classList.add('bump');
  toast(`<b>${esc(p.name)}</b> added${qty > 1 ? ` ×${qty}` : ''}`, { label: 'View cart', action: 'open-cart' });
}

function changeQty(key, d) {
  const item = cart.find((i) => i.key === key);
  if (!item) return;
  item.qty += d;
  if (item.qty <= 0) cart = cart.filter((i) => i !== item);
  item.qty = clamp(item.qty, 0, 20);
  saveCart();
  cartChanged();
}

function removeItem(key) {
  cart = cart.filter((i) => i.key !== key);
  saveCart();
  cartChanged();
}

function cartChanged() {
  renderCart();
  if (currentRoute === 'checkout') {
    if (!cart.length) renderCheckout();
    else refreshTotals();
  }
}

function renderCart() {
  const n = cartCount();
  $('#cartCount').textContent = n;
  $('#cartCount').classList.toggle('zero', n === 0);
  const sub = subtotal();
  const left = STORE.freeShippingOver - sub;
  const pct = clamp((sub / STORE.freeShippingOver) * 100, 0, 100);

  $('#shipMeter').innerHTML = cart.length
    ? `<p>${left > 0 ? `You’re <b>${money(left)}</b> from free shipping.` : `<b>Free shipping unlocked.</b> Send it.`}</p>
       <div class="meter ${left <= 0 ? 'done' : ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}" aria-label="Progress to free shipping">
         <div class="meter-fill" style="width:${pct}%"></div>
         <span class="meter-bike" style="left:${pct}%">${ICONS.bike}</span>
         <span class="meter-flag">${ICONS.flag}</span>
       </div>`
    : '';

  $('#cartItems').innerHTML = cart.length
    ? `<ul class="cart-list">${cart.map((i) => {
        const p = byId(i.id);
        return `<li class="cart-item">
          <div class="ci-media">${partSVG(p.icon, SWATCHES[i.color].hex)}</div>
          <div class="ci-info">
            <strong>${esc(p.name)}</strong>
            <small>${esc(optsText(i))}</small>
            <div class="ci-row">
              <div class="qty qty-sm" role="group" aria-label="Quantity for ${esc(p.name)}">
                <button data-action="cart-qty" data-key="${esc(i.key)}" data-d="-1" aria-label="Decrease">−</button>
                <output>${i.qty}</output>
                <button data-action="cart-qty" data-key="${esc(i.key)}" data-d="1" aria-label="Increase">+</button>
              </div>
              <button class="linkish small" data-action="cart-remove" data-key="${esc(i.key)}">Remove</button>
            </div>
          </div>
          <span class="ci-price">${money(unitPrice(p, i.opts) * i.qty)}</span>
        </li>`;
      }).join('')}</ul>`
    : `<div class="empty empty-cart">
        ${partSVG('wheel', settings.accent)}
        <h3>Your cart is lighter than a carbon XC bar.</h3>
        <p class="muted">Let’s fix that.</p>
        <button class="btn" data-action="go-shop">Browse parts</button>
      </div>`;

  $('#cartFoot').innerHTML = cart.length
    ? `<div class="row-between"><span>Subtotal</span><b class="big">${money(sub)}</b></div>
       <p class="muted small">Shipping, add-ons and tax calculated at checkout.</p>
       <button class="btn btn-lg btn-block" data-action="go-checkout">Checkout →</button>
       <button class="btn btn-ghost btn-block" data-action="close-panels">Keep shopping</button>`
    : '';
}

/* ============================== PANELS ============================== */

const scrim = $('#scrim');

function openPanel(el) {
  if (dialogEl.open) dialogEl.close();
  closePanels(true);
  lastFocus = document.activeElement;
  el.inert = false;
  el.classList.add('open');
  scrim.hidden = false;
  scrim.classList.toggle('clear', el.id === 'customizer');
  requestAnimationFrame(() => scrim.classList.add('show'));
  document.body.classList.add('locked');
  el.focus();
}

function closePanels(silent) {
  const wasOpen = $$('.drawer.open');
  wasOpen.forEach((d) => {
    d.classList.remove('open');
    d.inert = true;
  });
  scrim.classList.remove('show');
  scrim.hidden = true;
  document.body.classList.remove('locked');
  if (!silent && wasOpen.length && lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function toast(html, action) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${html}</span>${action ? `<button class="linkish" data-action="${action.action}">${action.label}</button>` : ''}`;
  $('#toasts').append(el);
  setTimeout(() => {
    el.classList.add('out');
    setTimeout(() => el.remove(), 350);
  }, 3400);
}

/* ============================== SETTINGS ============================== */

function applySettings() {
  const s = settings;
  const preset = PRESETS[s.preset] || PRESETS.loam;
  const dark = s.mode === 'dark' || (s.mode === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  const pal = dark ? preset.dark : preset.light;
  const root = document.documentElement.style;
  Object.entries(pal).forEach(([k, v]) => root.setProperty('--' + k, v));
  root.setProperty('--accent', s.accent);
  root.setProperty('--accent-ink', inkFor(s.accent));
  const f = FONTS[s.font] || FONTS.grotesk;
  root.setProperty('--font-display', f.display);
  root.setProperty('--font-body', f.body);
  root.setProperty('--display-weight', f.weight);
  root.setProperty('--display-transform', f.transform);
  root.setProperty('--display-tracking', f.tracking);
  root.setProperty('--radius', s.radius + 'px');
  root.setProperty('--cols', s.columns);

  const b = document.body;
  b.dataset.card = s.cardStyle;
  b.dataset.density = s.density;
  b.dataset.view = s.view;
  b.dataset.theme = dark ? 'dark' : 'light';
  b.classList.toggle('no-motion', !s.motion);
  $('#topoBg').style.display = s.topo ? '' : 'none';

  const name = s.storeName.trim() || DEFAULTS.storeName;
  $('#brandName').textContent = name;
  $('#brandTagline').textContent = s.tagline;
  $('#footerBrand').textContent = name;
  $('#footerName').textContent = name;
  document.title = `${name} — ${s.tagline || 'MTB components'}`;
  $('#announceText').textContent = s.announcement.replace(/\{freeShip\}/g, money(STORE.freeShippingOver)).replace(/\{storeName\}/g, name);
  $('#announce').hidden = !s.showAnnouncement || !s.announcement.trim();
  $('meta[name="theme-color"]').setAttribute('content', pal.bg);

  $$('.view-toggle [data-value]').forEach((btn) => btn.setAttribute('aria-pressed', btn.dataset.value === s.view));
  $$('[data-out]').forEach((o) => (o.textContent = s[o.dataset.out] + (o.dataset.out === 'radius' ? 'px' : '')));
}

function syncCustomizer() {
  $$('[data-set]').forEach((el) => {
    const v = settings[el.dataset.set];
    if (el.type === 'checkbox') el.checked = !!v;
    else if (el.type === 'radio') el.checked = el.value === String(v);
    else el.value = v;
  });
  $$('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.preset === settings.preset));
}

const RERENDER_KEYS = new Set(['currency', 'units', 'showHero', 'motion']);

function setSetting(key, value) {
  if (settings[key] === value) return;
  settings[key] = value;
  storage.set('settings', settings);
  applySettings();

  if (key === 'heroTitle' && $('#heroTitle')) $('#heroTitle').textContent = value;
  else if (key === 'heroSub' && $('#heroSub')) $('#heroSub').textContent = value;
  else if (RERENDER_KEYS.has(key)) rerender();
}

function rerender() {
  const y = window.scrollY;
  if (currentRoute === 'checkout') renderCheckout();
  else if (currentRoute === 'order') renderOrder(decodeURIComponent(location.hash.slice(8)), true);
  else renderShop();
  renderCart();
  if (dialogEl.open && dlg) updateDialog();
  window.scrollTo({ top: y, behavior: 'instant' });
}

function choosePreset(k) {
  const p = PRESETS[k];
  settings.preset = k;
  settings.accent = p.accent;
  if (p.mode) settings.mode = p.mode;
  storage.set('settings', settings);
  applySettings();
  syncCustomizer();
}

function exportConfig() {
  const blob = new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${(settings.storeName || 'store').toLowerCase().replace(/[^a-z0-9]+/g, '-')}-theme.json`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  toast('Theme exported');
}

function importConfig(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      settings = sanitizeSettings(JSON.parse(reader.result));
      storage.set('settings', settings);
      applySettings();
      syncCustomizer();
      rerender();
      toast('Theme imported');
    } catch {
      toast('That file isn’t a valid theme');
    }
  };
  reader.readAsText(file);
}

function renderPresets() {
  $('#presets').innerHTML = Object.entries(PRESETS)
    .map(([k, p]) => `
      <button type="button" class="preset" data-action="preset" data-preset="${k}" aria-pressed="false">
        <span class="preset-sw" style="background:linear-gradient(135deg, ${p.light.bg} 0 50%, ${p.dark.bg} 50%)"><i style="background:${p.accent}"></i></span>
        ${p.name}
      </button>`)
    .join('');
}

/* ============================== CHECKOUT ============================== */

function totals() {
  const sub = subtotal();
  let discount = 0;
  let freeShipPromo = false;
  const promo = co.promo && STORE.promos[co.promo];
  if (promo && sub >= (promo.min || 0)) {
    if (promo.type === 'pct') discount = (sub * promo.value) / 100;
    if (promo.type === 'flat') discount = Math.min(promo.value, sub);
    if (promo.type === 'ship') freeShipPromo = true;
  }
  const method = STORE.shipping.find((m) => m.id === co.ship) || STORE.shipping[0];
  const ship = shipCost(method, sub - discount, freeShipPromo);
  const addons = STORE.addons.filter((a) => co.addons[a.id]).reduce((s, a) => s + a.price, 0);
  const taxRate = STORE.taxRates[co.contact.country] ?? 0;
  const tax = Math.round((sub - discount + addons) * taxRate * 100) / 100;
  return { sub, discount, ship, addons, tax, taxRate, method, total: sub - discount + ship + addons + tax };
}

function shipCost(method, afterDiscount, freeShipPromo) {
  if (freeShipPromo) return 0;
  if (method.freeOver && afterDiscount >= STORE.freeShippingOver) return 0;
  return method.price;
}

function shipLabel(m) {
  const t = totals();
  const promo = co.promo && STORE.promos[co.promo];
  const cost = shipCost(m, t.sub - t.discount, promo?.type === 'ship');
  return cost ? money(cost) : 'Free';
}

function field(name, label, o = {}) {
  const group = o.group || 'contact';
  const val = group === 'card' ? co.card[name] : group === 'bill' ? co.billPostal : co.contact[name];
  const err = co.errors[name];
  return `
    <label class="field ${o.half ? 'half' : ''} ${err ? 'invalid' : ''}">
      <span>${label}${o.opt ? ' <small class="muted">(optional)</small>' : ''}</span>
      <input name="${name}" type="${o.type || 'text'}" data-co="${group}" value="${esc(val)}"
        autocomplete="${o.auto || 'off'}" ${o.ph ? `placeholder="${o.ph}"` : ''} ${o.mode ? `inputmode="${o.mode}"` : ''}
        ${o.max ? `maxlength="${o.max}"` : ''} ${err ? 'aria-invalid="true"' : ''} aria-describedby="err-${name}"/>
      <small class="err" id="err-${name}">${err || ''}</small>
    </label>`;
}

function stepBlock(n, title, summary, body) {
  const state = co.step === n ? 'open' : co.step > n ? 'done' : 'todo';
  return `
    <section class="co-step ${state}" aria-labelledby="step-${n}">
      <header class="co-step-head">
        <span class="co-num">${state === 'done' ? ICONS.check : n}</span>
        <div><h2 id="step-${n}">${title}</h2>${state === 'done' ? `<p class="muted small">${summary}</p>` : ''}</div>
        ${state === 'done' ? `<button class="linkish" data-action="co-edit" data-step="${n}">Edit</button>` : ''}
      </header>
      ${state === 'open' ? `<div class="co-step-body">${body}</div>` : ''}
    </section>`;
}

function payMethods() {
  const list = [
    ['card', 'Card', 'Credit or debit'],
    ['bank', 'Bank transfer', 'Ships when cleared'],
  ];
  if (co.ship === 'pickup') list.push(['pickup', 'Pay at pickup', 'Card or cash in store']);
  return list;
}

function renderCheckout() {
  const app = $('#app');
  if (!cart.length) {
    app.innerHTML = `
      <section class="wrap checkout-empty empty">
        ${partSVG('crank', settings.accent)}
        <h1 class="display">Nothing to check out… yet.</h1>
        <p class="muted">Your cart is empty. Go find something shiny.</p>
        <button class="btn btn-lg" data-action="go-shop">Shop parts</button>
      </section>`;
    return;
  }
  if (co.pay === 'pickup' && co.ship !== 'pickup') co.pay = 'card';
  const c = co.contact;
  const t = totals();
  const countryName = (STORE.countries.find(([k]) => k === c.country) || [, c.country])[1];

  const step1 = `
    <div class="form-grid">
      ${field('email', 'Email', { type: 'email', auto: 'email', ph: 'you@trailmail.com' })}
      ${field('phone', 'Phone', { type: 'tel', auto: 'tel', opt: true, ph: 'For delivery updates' })}
      ${field('first', 'First name', { auto: 'given-name', half: true })}
      ${field('last', 'Last name', { auto: 'family-name', half: true })}
      ${field('address', 'Street address', { auto: 'address-line1' })}
      ${field('apt', 'Apt, suite, garage with 9 bikes in it', { auto: 'address-line2', opt: true })}
      ${field('city', 'City', { auto: 'address-level2', half: true })}
      ${field('region', 'State / Province', { auto: 'address-level1', half: true, opt: true })}
      ${field('postal', 'ZIP / Postal code', { auto: 'postal-code', half: true })}
      <label class="field half"><span>Country</span>
        <select name="country" data-co="contact" autocomplete="country">
          ${STORE.countries.map(([k, v]) => `<option value="${k}" ${c.country === k ? 'selected' : ''}>${v}</option>`).join('')}
        </select>
      </label>
    </div>
    <button class="btn btn-lg" data-action="co-next" data-step="1">Continue to delivery →</button>`;

  const step2 = `
    <div class="radio-cards">
      ${STORE.shipping.map((m) => `
        <label class="radio-card">
          <input type="radio" name="ship" value="${m.id}" data-co="ship" ${co.ship === m.id ? 'checked' : ''}/>
          <span class="rc-body"><strong>${m.name}</strong><small>${m.desc}</small><small class="eta">Arrives ${etaText(m)}</small></span>
          <span class="rc-price" data-ship-price="${m.id}">${shipLabel(m)}</span>
        </label>`).join('')}
    </div>
    <h3 class="co-sub">Add-ons</h3>
    <div class="radio-cards">
      ${STORE.addons.map((a) => `
        <label class="radio-card">
          <input type="checkbox" value="${a.id}" data-co="addon" ${co.addons[a.id] ? 'checked' : ''}/>
          <span class="rc-body"><strong>${a.label}</strong><small>${a.desc}</small></span>
          <span class="rc-price">+${money(a.price)}</span>
        </label>`).join('')}
    </div>
    <label class="field" id="giftNoteWrap" ${co.addons.gift ? '' : 'hidden'}>
      <span>Gift note</span>
      <textarea data-co="giftNote" rows="2" maxlength="200" placeholder="Happy birthday! Now you have no excuse to skip the black line.">${esc(co.giftNote)}</textarea>
    </label>
    <button class="btn btn-lg" data-action="co-next" data-step="2">Continue to payment →</button>`;

  const num = co.card.ccnum.replace(/\D/g, '');
  const step3 = `
    <div class="radio-cards pay-methods" role="radiogroup" aria-label="Payment method">
      ${payMethods().map(([k, l, d]) => `
        <label class="radio-card compact">
          <input type="radio" name="pay" value="${k}" data-co="pay" ${co.pay === k ? 'checked' : ''}/>
          <span class="rc-body"><strong>${l}</strong><small>${d}</small></span>
        </label>`).join('')}
    </div>

    <div data-pay-panel="card" ${co.pay === 'card' ? '' : 'hidden'}>
      <div class="cc-wrap">
        <div class="cc" id="cc">
          <div class="cc-inner">
            <div class="cc-face cc-front">
              <div class="cc-top"><span class="cc-chip"></span><span class="cc-brand" id="ccBrand">${brandLabel(cardBrand(num))}</span></div>
              <div class="cc-num" id="ccNum">${ccDisplay(num)}</div>
              <div class="cc-bottom">
                <span><small>Card holder</small><b id="ccName">${esc(co.card.ccname) || 'YOUR NAME'}</b></span>
                <span><small>Expires</small><b id="ccExp">${esc(co.card.ccexp) || 'MM/YY'}</b></span>
              </div>
            </div>
            <div class="cc-face cc-back">
              <div class="cc-strip"></div>
              <div class="cc-sig"><span id="ccCvc">${co.card.cccvc ? esc(co.card.cccvc) : '•••'}</span></div>
              <p>${esc(settings.storeName)} · demo card preview</p>
            </div>
          </div>
        </div>
        <div class="form-grid">
          ${field('ccnum', 'Card number', { group: 'card', auto: 'cc-number', mode: 'numeric', ph: '4242 4242 4242 4242', max: 23 })}
          ${field('ccname', 'Name on card', { group: 'card', auto: 'cc-name' })}
          ${field('ccexp', 'Expiry', { group: 'card', auto: 'cc-exp', mode: 'numeric', ph: 'MM/YY', half: true, max: 5 })}
          ${field('cccvc', 'Security code', { group: 'card', auto: 'cc-csc', mode: 'numeric', ph: '123', half: true, max: 4 })}
        </div>
      </div>
      <label class="check"><input type="checkbox" data-co="billingSame" ${co.billingSame ? 'checked' : ''}/><span>Billing address same as shipping</span></label>
      <div id="billing" ${co.billingSame ? 'hidden' : ''}>${field('billPostal', 'Billing ZIP / postal code', { group: 'bill', auto: 'billing postal-code' })}</div>
    </div>
    <p class="pay-note" data-pay-panel="bank" ${co.pay === 'bank' ? '' : 'hidden'}>We’ll email bank details after you place the order. Your parts ship as soon as the transfer clears (usually 1–2 business days).</p>
    <p class="pay-note" data-pay-panel="pickup" ${co.pay === 'pickup' ? '' : 'hidden'}>Pay when you collect. We’ll hold your parts for 7 days and can install them on the spot.</p>

    <p class="demo-note">${ICONS.lock} <span><b>Demo checkout.</b> Nothing is charged and card details never leave this page. Try <code>4242 4242 4242 4242</code> with any future expiry.</span></p>

    <label class="check ${co.errors.terms ? 'invalid' : ''}">
      <input type="checkbox" data-co="terms" ${co.terms ? 'checked' : ''} ${co.errors.terms ? 'aria-invalid="true"' : ''} aria-describedby="err-terms"/>
      <span>I agree to the 60-day returns policy and terms of sale.</span>
    </label>
    <small class="err" id="err-terms">${co.errors.terms || ''}</small>
    <button class="btn btn-lg btn-block place-btn" data-action="place-order">Place order · <span id="placeTotal">${money(t.total)}</span></button>`;

  const addonNames = STORE.addons.filter((a) => co.addons[a.id]).map((a) => a.label);
  const labels = ['Contact', 'Delivery', 'Payment', 'Send it'];

  app.innerHTML = `
    <section class="wrap checkout">
      <button class="linkish back" data-action="go-shop">← Keep shopping</button>
      <div class="checkout-head">
        <h1 class="display">Checkout</h1>
        <ol class="trail-steps" aria-label="Checkout progress">
          ${labels.map((l, i) => `<li class="${i + 1 < co.step ? 'done' : i + 1 === co.step ? 'current' : ''}"><span>${l}</span></li>`).join('')}
        </ol>
      </div>
      <div class="checkout-grid">
        <div class="co-steps">
          ${stepBlock(1, 'Contact & shipping', `${esc(c.first)} ${esc(c.last)} · ${esc(c.email)}<br>${esc(c.address)}, ${esc(c.city)} ${esc(c.postal)}, ${esc(countryName)}`, step1)}
          ${stepBlock(2, 'Delivery', `${t.method.name} · ${shipLabel(t.method)}${addonNames.length ? ' · ' + addonNames.join(', ') : ''}`, step2)}
          ${stepBlock(3, 'Payment', '', step3)}
        </div>
        <aside class="summary" id="summary" aria-label="Order summary">${summaryHTML()}</aside>
      </div>
    </section>`;
}

function summaryHTML() {
  const t = totals();
  const promo = co.promo && STORE.promos[co.promo];
  return `
    <div class="summary-card">
      <h3>Order summary <span class="muted">(${cartCount()})</span></h3>
      <ul class="sum-items">
        ${cart.map((i) => {
          const p = byId(i.id);
          return `<li>
            <span class="sum-media">${partSVG(p.icon, SWATCHES[i.color].hex)}<b>${i.qty}</b></span>
            <span class="sum-info"><strong>${esc(p.name)}</strong><small>${esc(optsText(i))}</small></span>
            <span class="sum-price">${money(unitPrice(p, i.opts) * i.qty)}</span>
          </li>`;
        }).join('')}
      </ul>
      ${promo
        ? `<div class="promo-on"><span><b>${co.promo}</b> — ${promo.label}${t.sub < (promo.min || 0) ? ` <em>(spend ${money(promo.min - t.sub)} more to activate)</em>` : ''}</span>
           <button class="icon-btn sm" data-action="remove-promo" aria-label="Remove promo code">&times;</button></div>`
        : `<form class="promo" data-form="promo">
             <label class="sr-only" for="promoInput">Promo code</label>
             <input id="promoInput" placeholder="Promo code" autocomplete="off" />
             <button class="btn btn-sm btn-ghost">Apply</button>
           </form>
           <p class="promo-hint">${co.promoMsg ? `<span class="err-text">${esc(co.promoMsg)}</span>` : 'Psst — try <code>SENDIT10</code> or <code>FREESHIP</code>'}</p>`}
      <dl class="totals">
        <div><dt>Subtotal</dt><dd>${money(t.sub)}</dd></div>
        ${t.discount ? `<div class="discount"><dt>Discount</dt><dd>−${money(t.discount)}</dd></div>` : ''}
        <div><dt>Shipping <small>${t.method.name}</small></dt><dd>${t.ship ? money(t.ship) : 'Free'}</dd></div>
        ${t.addons ? `<div><dt>Add-ons</dt><dd>${money(t.addons)}</dd></div>` : ''}
        <div><dt>Tax <small>${t.taxRate ? `est. ${Math.round(t.taxRate * 100)}%` : 'none'}</small></dt><dd>${money(t.tax)}</dd></div>
        <div class="grand"><dt>Total</dt><dd>${money(t.total)} <small>${settings.currency}</small></dd></div>
      </dl>
      <ul class="trust">
        <li>${ICONS.lock} Encrypted checkout</li>
        <li>${ICONS.return} 60-day returns</li>
        <li>${ICONS.truck} Ships in 24h</li>
      </ul>
    </div>`;
}

function refreshTotals() {
  const s = $('#summary');
  if (s) s.innerHTML = summaryHTML();
  const t = totals();
  if ($('#placeTotal')) $('#placeTotal').textContent = money(t.total);
  STORE.shipping.forEach((m) => {
    const el = $(`[data-ship-price="${m.id}"]`);
    if (el) el.textContent = shipLabel(m);
  });
}

function applyPromo(code) {
  code = code.trim().toUpperCase();
  if (!code) return;
  const promo = STORE.promos[code];
  if (!promo) {
    co.promoMsg = `“${code}” isn’t a valid code.`;
  } else {
    co.promo = code;
    co.promoMsg = '';
    toast(`Promo <b>${code}</b> applied`);
  }
  refreshTotals();
}

/* ---- card helpers ---- */

function cardBrand(n) {
  if (/^3[47]/.test(n)) return 'amex';
  if (/^4/.test(n)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'mastercard';
  if (/^6(011|5)/.test(n)) return 'discover';
  return '';
}
const brandLabel = (b) => ({ amex: 'AMEX', visa: 'VISA', mastercard: 'MASTERCARD', discover: 'DISCOVER' })[b] || 'CARD';

function luhn(n) {
  let sum = 0;
  let dbl = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let d = +n[i];
    if (dbl && (d *= 2) > 9) d -= 9;
    sum += d;
    dbl = !dbl;
  }
  return sum % 10 === 0;
}

function fmtCard(v) {
  const d = v.replace(/\D/g, '').slice(0, 19);
  if (cardBrand(d) === 'amex') {
    const a = d.slice(0, 15);
    return [a.slice(0, 4), a.slice(4, 10), a.slice(10)].filter(Boolean).join(' ');
  }
  return d.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function ccDisplay(num) {
  const mask = '•••• •••• •••• ••••';
  if (!num) return mask;
  const f = fmtCard(num);
  return f + mask.slice(f.length);
}

function updateCardPreview() {
  const num = co.card.ccnum.replace(/\D/g, '');
  if (!$('#cc')) return;
  $('#ccNum').textContent = ccDisplay(num);
  $('#ccBrand').textContent = brandLabel(cardBrand(num));
  $('#ccName').textContent = co.card.ccname || 'YOUR NAME';
  $('#ccExp').textContent = co.card.ccexp || 'MM/YY';
  $('#ccCvc').textContent = co.card.cccvc || '•••';
}

/* ---- validation ---- */

function validate(step) {
  const e = {};
  const c = co.contact;
  if (step === 1) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email.trim())) e.email = 'Enter a valid email so we can send tracking.';
    if (c.phone.trim() && !/^[+\d\s().-]{7,}$/.test(c.phone.trim())) e.phone = 'That phone number looks off.';
    if (!c.first.trim()) e.first = 'Required';
    if (!c.last.trim()) e.last = 'Required';
    if (!c.address.trim()) e.address = 'Where should we send your parts?';
    if (!c.city.trim()) e.city = 'Required';
    if (!c.postal.trim()) e.postal = 'Required';
    else if (c.country === 'US' && !/^\d{5}(-\d{4})?$/.test(c.postal.trim())) e.postal = 'US ZIP codes are 5 digits';
  }
  if (step === 3) {
    if (co.pay === 'card') {
      const n = co.card.ccnum.replace(/\D/g, '');
      if (n.length < 13 || !luhn(n)) e.ccnum = 'That card number doesn’t look right.';
      if (!co.card.ccname.trim()) e.ccname = 'Name as it appears on the card';
      const m = co.card.ccexp.match(/^(\d{2})\/(\d{2})$/);
      if (!m || +m[1] < 1 || +m[1] > 12) e.ccexp = 'Use MM/YY';
      else if (new Date(2000 + +m[2], +m[1]) <= new Date()) e.ccexp = 'This card has expired';
      const len = cardBrand(n) === 'amex' ? 4 : 3;
      if (!new RegExp(`^\\d{${len}}$`).test(co.card.cccvc)) e.cccvc = `${len} digits`;
      if (!co.billingSame && !co.billPostal.trim()) e.billPostal = 'Required';
    }
    if (!co.terms) e.terms = 'Please accept the terms to place your order.';
  }
  return e;
}

function showErrors(errors) {
  co.errors = errors;
  renderCheckout();
  const first = $('[aria-invalid="true"]');
  if (first) {
    first.focus();
    first.scrollIntoView({ block: 'center', behavior: settings.motion ? 'smooth' : 'instant' });
  }
}

function coNext(step) {
  const errors = validate(step);
  if (Object.keys(errors).length) return showErrors(errors);
  co.errors = {};
  co.step = step + 1;
  renderCheckout();
  const next = $(`#step-${co.step}`);
  if (next) {
    next.closest('.co-step').scrollIntoView({ block: 'start', behavior: settings.motion ? 'smooth' : 'instant' });
    const input = $('.co-step.open input, .co-step.open select');
    if (input) input.focus({ preventScroll: true });
  }
}

function clearErr(input) {
  const name = input.name || input.dataset.co;
  if (!co.errors[name]) return;
  delete co.errors[name];
  const wrap = input.closest('.field, .check');
  if (wrap) wrap.classList.remove('invalid');
  const msg = $('#err-' + name);
  if (msg) msg.textContent = '';
  input.removeAttribute('aria-invalid');
}

function coInput(t) {
  const g = t.dataset.co;
  if (g === 'contact') {
    co.contact[t.name] = t.value;
    storage.set('contact', co.contact);
    clearErr(t);
    if (t.name === 'country') refreshTotals();
  } else if (g === 'card') {
    if (t.name === 'ccnum') t.value = fmtCard(t.value);
    if (t.name === 'ccexp') {
      const d = t.value.replace(/\D/g, '').slice(0, 4);
      t.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
    }
    if (t.name === 'cccvc') t.value = t.value.replace(/\D/g, '').slice(0, 4);
    if (t.name === 'ccname') t.value = t.value.toUpperCase();
    co.card[t.name] = t.value;
    clearErr(t);
    updateCardPreview();
  } else if (g === 'bill') {
    co.billPostal = t.value;
    clearErr(t);
  } else if (g === 'giftNote') {
    co.giftNote = t.value;
  }
}

function coChange(t) {
  const g = t.dataset.co;
  if (g === 'ship') {
    co.ship = t.value;
    if (co.ship !== 'pickup' && co.pay === 'pickup') co.pay = 'card';
    refreshTotals();
  } else if (g === 'addon') {
    co.addons[t.value] = t.checked;
    if (t.value === 'gift') $('#giftNoteWrap').hidden = !t.checked;
    refreshTotals();
  } else if (g === 'pay') {
    co.pay = t.value;
    $$('[data-pay-panel]').forEach((p) => (p.hidden = p.dataset.payPanel !== co.pay));
  } else if (g === 'billingSame') {
    co.billingSame = t.checked;
    $('#billing').hidden = t.checked;
  } else if (g === 'terms') {
    co.terms = t.checked;
    clearErr(t);
  }
}

function placeOrder(btn) {
  const errors = validate(3);
  if (Object.keys(errors).length) return showErrors(errors);
  btn.disabled = true;
  btn.classList.add('loading');
  btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Dropping in…';

  setTimeout(() => {
    const t = totals();
    const num = co.card.ccnum.replace(/\D/g, '');
    const id = 'LL-' + (Date.now().toString(36) + Math.random().toString(36).slice(2, 4)).toUpperCase().slice(-7);
    const order = {
      id,
      date: new Date().toISOString(),
      items: cart.map((i) => {
        const p = byId(i.id);
        return { name: p.name, icon: p.icon, color: i.color, opts: i.opts, qty: i.qty, unit: unitPrice(p, i.opts) };
      }),
      totals: { sub: t.sub, discount: t.discount, ship: t.ship, addons: t.addons, tax: t.tax, total: t.total },
      ship: t.method.id,
      shipName: t.method.name,
      eta: etaText(t.method),
      contact: { ...co.contact },
      pay: co.pay === 'card' ? `${brandLabel(cardBrand(num))} ending ${num.slice(-4)}` : co.pay === 'bank' ? 'Bank transfer' : 'Pay at pickup',
      promo: co.promo,
      giftNote: co.addons.gift ? co.giftNote : '',
    };
    const orders = storage.get('orders', []);
    orders.unshift(order);
    storage.set('orders', orders.slice(0, 20));

    cart = [];
    saveCart();
    renderCart();
    Object.assign(co, {
      step: 1, errors: {}, addons: {}, giftNote: '', pay: 'card', terms: false, promo: null, promoMsg: '',
      card: { ccnum: '', ccname: '', ccexp: '', cccvc: '' }, billingSame: true, billPostal: '',
    });
    location.hash = '#/order/' + encodeURIComponent(id);
  }, 1300);
}

/* =========================== CONFIRMATION =========================== */

function renderOrder(id, quiet) {
  const o = storage.get('orders', []).find((x) => x.id === id);
  const app = $('#app');
  if (!o) {
    app.innerHTML = `
      <section class="wrap empty checkout-empty">
        ${partSVG('derailleur', settings.accent)}
        <h1 class="display">Order not found</h1>
        <p class="muted">We couldn’t find order “${esc(id)}” on this device.</p>
        <button class="btn" data-action="go-shop">Back to the shop</button>
      </section>`;
    return;
  }
  const c = o.contact;
  const country = (STORE.countries.find(([k]) => k === c.country) || [, c.country])[1];
  app.innerHTML = `
    <section class="wrap confirm">
      <div class="confirm-hero">
        <div class="check-badge">${ICONS.check}</div>
        <p class="eyebrow">Order ${esc(o.id)}</p>
        <h1 class="display">Locked in, ${esc(c.first)}.</h1>
        <p class="lede">A confirmation is on its way to <b>${esc(c.email)}</b>.
          ${o.ship === 'pickup' ? 'Your parts will be waiting at the workshop' : 'Your parts are being packed'} — ETA <b>${esc(o.eta)}</b>.</p>
        <ol class="trail-steps confirm-track">
          <li class="done"><span>Ordered</span></li>
          <li class="current"><span>Packing</span></li>
          <li><span>${o.ship === 'pickup' ? 'Ready' : 'Shipped'}</span></li>
          <li><span>Shredding</span></li>
        </ol>
      </div>
      <div class="confirm-grid">
        <div class="summary-card">
          <h3>What’s in the box</h3>
          <ul class="sum-items">
            ${o.items.map((i) => `<li>
              <span class="sum-media">${partSVG(i.icon, SWATCHES[i.color]?.hex || '#888')}<b>${i.qty}</b></span>
              <span class="sum-info"><strong>${esc(i.name)}</strong><small>${esc(optsText(i))}</small></span>
              <span class="sum-price">${money(i.unit * i.qty)}</span></li>`).join('')}
          </ul>
          <dl class="totals">
            <div><dt>Subtotal</dt><dd>${money(o.totals.sub)}</dd></div>
            ${o.totals.discount ? `<div class="discount"><dt>Discount ${o.promo ? `<small>${esc(o.promo)}</small>` : ''}</dt><dd>−${money(o.totals.discount)}</dd></div>` : ''}
            <div><dt>Shipping</dt><dd>${o.totals.ship ? money(o.totals.ship) : 'Free'}</dd></div>
            ${o.totals.addons ? `<div><dt>Add-ons</dt><dd>${money(o.totals.addons)}</dd></div>` : ''}
            <div><dt>Tax</dt><dd>${money(o.totals.tax)}</dd></div>
            <div class="grand"><dt>Total</dt><dd>${money(o.totals.total)}</dd></div>
          </dl>
        </div>
        <div class="summary-card details-card">
          <h3>Delivery</h3>
          <p><b>${esc(c.first)} ${esc(c.last)}</b><br>${esc(c.address)}${c.apt ? ', ' + esc(c.apt) : ''}<br>${esc(c.city)}${c.region ? ', ' + esc(c.region) : ''} ${esc(c.postal)}<br>${esc(country)}</p>
          <h3>Method</h3><p>${esc(o.shipName)}</p>
          <h3>Payment</h3><p>${esc(o.pay)}</p>
          ${o.giftNote ? `<h3>Gift note</h3><p class="gift-note">“${esc(o.giftNote)}”</p>` : ''}
          <p class="muted small">Placed ${new Date(o.date).toLocaleString()}</p>
        </div>
      </div>
      <div class="confirm-actions">
        <button class="btn btn-lg" data-action="go-shop">Keep shopping</button>
        <button class="btn btn-lg btn-ghost" data-action="print">Print receipt</button>
      </div>
    </section>`;
  if (!quiet) mudSplash();
}

function mudSplash() {
  if (!settings.motion || reduceMotion.matches) return;
  const colors = ['#5a3d26', '#7a5434', '#3d2a1b', '#9a6b3f', settings.accent];
  const layer = document.createElement('div');
  layer.className = 'mud-layer';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 70; i++) {
    const s = document.createElement('span');
    const size = 6 + Math.random() * 18;
    s.style.cssText = `left:${Math.random() * 100}%;width:${size}px;height:${size * (0.7 + Math.random() * 0.5)}px;background:${colors[i % colors.length]};animation-delay:${Math.random() * 0.6}s;animation-duration:${1.6 + Math.random() * 1.6}s;--drift:${(Math.random() - 0.5) * 200}px;--spin:${Math.random() * 720}deg`;
    layer.append(s);
  }
  document.body.append(layer);
  setTimeout(() => layer.remove(), 4000);
}

/* ============================== EVENTS ============================== */

document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-action]');
  if (!t) return;
  const { action, id } = t.dataset;

  switch (action) {
    case 'open-product': openProduct(id); break;
    case 'quick-add': {
      const p = byId(id);
      addToCart(id, defaultOpts(p), p.colors[0], 1);
      break;
    }
    case 'fav': toggleFav(id, t); break;
    case 'open-cart': openPanel($('#cartDrawer')); break;
    case 'open-customizer': openPanel($('#customizer')); break;
    case 'close-panels': closePanels(); break;
    case 'cart-qty': changeQty(t.dataset.key, +t.dataset.d); break;
    case 'cart-remove': removeItem(t.dataset.key); break;
    case 'go-checkout': closePanels(true); location.hash = '#/checkout'; break;
    case 'go-shop': goShop('#shop'); break;
    case 'go-signs': goShop('#signs'); break;
    case 'disc-sign':
      toggleSet(filters.disc, t.dataset.disc);
      syncFilterUI();
      scrollToEl('#shop');
      break;
    case 'filter-cat':
      filters.cats = new Set([t.dataset.cat]);
      if (currentRoute === 'shop') syncFilterUI();
      goShop('#shop');
      break;
    case 'clear-filters': resetFilters(); break;
    case 'remove-chip': {
      const { type, value } = t.dataset;
      if (type === 'cats' || type === 'disc') filters[type].delete(value);
      else if (type === 'wheel') filters.wheel = '';
      else if (type === 'maxPrice') filters.maxPrice = MAX_PRICE;
      else if (type === 'saved') filters.saved = false;
      else if (type === 'q') filters.q = '';
      syncFilterUI();
      break;
    }
    case 'set-view': setSetting('view', t.dataset.value); syncCustomizer(); break;
    case 'hide-announce': setSetting('showAnnouncement', false); syncCustomizer(); break;
    case 'close-dialog': dialogEl.close(); break;
    case 'dlg-qty': dlg.qty = clamp(dlg.qty + +t.dataset.d, 1, 20); updateDialog(); break;
    case 'dlg-add': addToCart(dlg.id, { ...dlg.opts }, dlg.color, dlg.qty); dialogEl.close(); break;
    case 'preset': choosePreset(t.dataset.preset); break;
    case 'export-config': exportConfig(); break;
    case 'reset-config':
      if (confirm('Reset every customisation back to the defaults?')) {
        settings = { ...DEFAULTS };
        storage.set('settings', settings);
        applySettings();
        syncCustomizer();
        rerender();
      }
      break;
    case 'co-next': coNext(+t.dataset.step); break;
    case 'co-edit': co.step = +t.dataset.step; co.errors = {}; renderCheckout(); break;
    case 'remove-promo': co.promo = null; co.promoMsg = ''; refreshTotals(); break;
    case 'place-order': placeOrder(t); break;
    case 'print': window.print(); break;
  }
});

document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.id === 'search') {
    filters.q = t.value;
    if (currentRoute !== 'shop') {
      pendingScroll = '#shop';
      location.hash = '#/';
    } else renderGrid();
    return;
  }
  if (t.dataset.set && !['radio', 'checkbox', 'file'].includes(t.type)) {
    setSetting(t.dataset.set, t.type === 'range' ? +t.value : t.value);
    return;
  }
  if (t.dataset.filter === 'maxPrice') {
    filters.maxPrice = +t.value;
    $('#priceOut').textContent = money(filters.maxPrice);
    renderGrid();
    return;
  }
  if (t.dataset.co && !['radio', 'checkbox'].includes(t.type)) coInput(t);
});

document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.set) {
    if (t.type === 'checkbox') setSetting(t.dataset.set, t.checked);
    else if (t.type === 'radio' && t.checked) setSetting(t.dataset.set, t.value);
    return;
  }
  if (t.id === 'importConfig') {
    importConfig(t.files[0]);
    t.value = '';
    return;
  }
  const f = t.dataset.filter;
  if (f === 'cats' || f === 'disc') {
    t.checked ? filters[f].add(t.value) : filters[f].delete(t.value);
    syncFilterUI();
  } else if (f === 'wheel') {
    filters.wheel = t.value;
    renderGrid();
  } else if (f === 'saved') {
    filters.saved = t.checked;
    renderGrid();
  } else if (t.id === 'sort') {
    filters.sort = t.value;
    renderGrid();
  } else if (t.dataset.dlg === 'color') {
    dlg.color = t.value;
    updateDialog();
  } else if (t.dataset.dlg === 'opt') {
    dlg.opts[t.dataset.key] = t.value;
    updateDialog();
  } else if (t.dataset.co && ['radio', 'checkbox'].includes(t.type)) {
    coChange(t);
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.matches('[data-form="promo"]')) {
    e.preventDefault();
    applyPromo($('#promoInput').value);
  }
});

/* Hovering a colour dot previews that finish on the card. */
document.addEventListener('mouseover', (e) => {
  const dot = e.target.closest('.dot[data-color]');
  if (!dot) return;
  const p = byId(dot.dataset.id);
  const media = dot.closest('.card')?.querySelector('.card-media');
  if (p && media) media.innerHTML = partSVG(p.icon, SWATCHES[dot.dataset.color].hex, 'swap');
});

document.addEventListener('focusin', (e) => {
  if (e.target.name === 'cccvc') $('#cc')?.classList.add('flipped');
});
document.addEventListener('focusout', (e) => {
  if (e.target.name === 'cccvc') $('#cc')?.classList.remove('flipped');
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('.drawer.open')) closePanels();
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (e.key === '/' && !typing && !dialogEl.open) {
    e.preventDefault();
    $('#search').focus();
  }
});

window.addEventListener('hashchange', route);
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => settings.mode === 'auto' && applySettings());

/* ================================ INIT ================================ */

function renderFooter() {
  $('#footerCats').innerHTML = Object.entries(CATEGORIES)
    .map(([k, v]) => `<li><button class="linkish" data-action="filter-cat" data-cat="${k}">${v}</button></li>`)
    .join('');
  $('#footerLegend').innerHTML = Object.entries(DISCIPLINES)
    .map(([k, d]) => `<li>${signSVG(k, 14)} ${d.full}</li>`)
    .join('');
  $('#year').textContent = new Date().getFullYear();
}

renderPresets();
renderFooter();
buildTopo();
applySettings();
syncCustomizer();
renderCart();
route();
