/* Atlas Harvest — icons, data, and UI building blocks */

/* ---------- Icons (24px grid, stroke) ---------- */
const ICONS = {
  home: '<path d="M3.5 10.5 12 3.5l8.5 7V19a1.5 1.5 0 0 1-1.5 1.5h-4v-6h-6v6H5A1.5 1.5 0 0 1 3.5 19z"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
  sprout: '<path d="M12 21v-8.5"/><path d="M12 12.5C12 8 15 5 20 5c0 4.5-3 7.5-8 7.5z"/><path d="M12 14.5c0-3.3-2.6-6-7-6 0 3.6 2.6 6 7 6z"/>',
  inbox: '<path d="M21.5 12.5h-5.5l-2 3h-4l-2-3H2.5"/><path d="M5.5 5.2 2.5 12.5V18a2 2 0 0 0 2 2h15a2 2 0 0 0 2-2v-5.5l-3-7.3A2 2 0 0 0 16.7 4H7.3a2 2 0 0 0-1.8 1.2z"/>',
  box: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-3.8 3.7-6.5 7.5-6.5s6.9 2.7 7.5 6.5"/>',
  chevR: '<path d="m9.5 5.5 6.5 6.5-6.5 6.5"/>',
  chevL: '<path d="M15 5 8 12l7 7"/>',
  chevD: '<path d="m6 9.5 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.2 9.5"/>',
  star: '<path d="M12 3.6l2.55 5.2 5.7.83-4.13 4.03.98 5.69L12 16.66l-5.1 2.69.98-5.69L3.75 9.63l5.7-.83z"/>',
  starF: '<path fill="currentColor" stroke="none" d="M12 3.1a.9.9 0 0 1 .81.5l2.36 4.78 5.27.77a.9.9 0 0 1 .5 1.54l-3.81 3.72.9 5.25a.9.9 0 0 1-1.31.95L12 18.13l-4.72 2.48a.9.9 0 0 1-1.31-.95l.9-5.25-3.81-3.72a.9.9 0 0 1 .5-1.54l5.27-.77 2.36-4.78A.9.9 0 0 1 12 3.1z"/>',
  pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  sliders: '<path d="M3.5 7h10M18 7h2.5M3.5 17h3M10.5 17h10"/><circle cx="15.8" cy="7" r="2.2"/><circle cx="8.3" cy="17" r="2.2"/>',
  truck: '<path d="M14 16.5V6H2.5v10.5H4M14 9.5h4l3.5 3.8v3.2H20M8 16.5h8"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="17" r="2"/>',
  bell: '<path d="M6 9a6 6 0 1 1 12 0c0 6.5 2.5 8 2.5 8h-17S6 15.5 6 9z"/><path d="M10.2 20.5a2 2 0 0 0 3.6 0"/>',
  trend: '<path d="m3 16.5 6-6 4 4 7.5-7.5"/><path d="M15 7h5.5v5.5"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.3 2.3 4.2-4.6"/>',
  badge: '<path fill="currentColor" stroke="none" d="M12 1.8l2.3 1.7 2.85-.15.9 2.7 2.35 1.6-.85 2.75.85 2.75-2.35 1.6-.9 2.7-2.85-.15L12 19.2l-2.3-1.7-2.85.15-.9-2.7-2.35-1.6.85-2.75-.85-2.75 2.35-1.6.9-2.7 2.85.15z"/><path stroke="#fff" stroke-width="2" d="m8.5 10.6 2.4 2.4 4.6-4.8"/>',
  cart: '<circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17.5" cy="19.5" r="1.4"/><path d="M2.5 3.5h2.6l2.4 11.4a1.5 1.5 0 0 0 1.5 1.1h8.3a1.5 1.5 0 0 0 1.5-1.2l1.6-7.3H6"/>',
  sparkles: '<path d="M11 3.5 12.7 8l4.5 1.7-4.5 1.7L11 16l-1.7-4.6L4.8 9.7 9.3 8z"/><path d="M18.5 14.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
  phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
  call: '<path d="M5 3.5h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.6 6.6l1.4-2.3 4.5 1.8V19a1.5 1.5 0 0 1-1.6 1.5C10.4 20 4 13.6 3.5 5.1A1.5 1.5 0 0 1 5 3.5z"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.3 2.4 3.5 5.2 3.5 8.5s-1.2 6.1-3.5 8.5c-2.3-2.4-3.5-5.2-3.5-8.5s1.2-6.1 3.5-8.5z"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.8v.1"/>',
  arrowR: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
  message: '<path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1.1-4.3A8.5 8.5 0 1 1 20.5 12z"/>',
  edit: '<path d="M4 20h4L19.2 8.8a2.1 2.1 0 0 0 0-3l-1-1a2.1 2.1 0 0 0-3 0L4 16z"/><path d="m13.5 6.5 4 4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12.5a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5L18.5 7M9 7V4.5A1 1 0 0 1 10 3.5h4a1 1 0 0 1 1 1V7"/>',
  columns: '<rect x="3.5" y="4.5" width="7" height="15" rx="2"/><rect x="13.5" y="4.5" width="7" height="15" rx="2"/>',
  rain: '<path d="M7 15.5a4.5 4.5 0 1 1 1.2-8.8A6 6 0 0 1 19.6 9a3.6 3.6 0 0 1-.6 6.5"/><path d="m8.5 18-1 2.5M12.5 17l-1 3M16.5 18l-1 2.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
  drop: '<path d="M12 3.5s6 6.3 6 10.8a6 6 0 0 1-12 0C6 9.8 12 3.5 12 3.5z"/>',
  tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.6 8.6a1.5 1.5 0 0 1 0 2.1l-6.6 6.6a1.5 1.5 0 0 1-2.1 0z"/><circle cx="8" cy="8" r="1.4"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2.5"/><path d="M3 10h18M16 15h1.5M7 3.5h10"/>',
  cash: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><circle cx="12" cy="12" r="2.5"/><path d="M6 9.5v5M18 9.5v5"/>',
  store: '<path d="M4.5 10.5V20h15v-9.5"/><path d="M3 7.5 5 4h14l2 3.5v1a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0z"/><path d="M10 20v-5h4v5"/>',
  lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>',
  logout: '<path d="M14.5 4H18a1.5 1.5 0 0 1 1.5 1.5v13A1.5 1.5 0 0 1 18 20h-3.5M10 16.5 5.5 12 10 7.5M5.5 12H15"/>',
  swap: '<path d="M7 4 3.5 7.5 7 11M3.5 7.5h14M17 13l3.5 3.5L17 20M20.5 16.5h-14"/>',
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  leaf: '<path d="M5 19.5C5 10.5 10.5 5 19.5 4.5 19.5 13.5 14 19 5 19.5z"/><path d="M5 19.5c2.5-4 5.5-7 9.5-9"/>',
  doc: '<path d="M14 3.5H7A1.5 1.5 0 0 0 5.5 5v14A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3.5V8h4.5M9 13h6M9 16.5h4"/>',
  refresh: '<path d="M19.5 11.5A7.5 7.5 0 1 0 17.3 17"/><path d="M20 4.5v6.5h-6.5"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
  more: '<circle cx="5.5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="18.5" cy="12" r="1.3" fill="currentColor"/>',
  egg: '<path d="M12 3.5c3.4 0 6 5.8 6 10a6 6 0 0 1-12 0c0-4.2 2.6-10 6-10z"/>',
  flask: '<path d="M9 3.5h6M10 3.5v5.5l-5 9.5a1.5 1.5 0 0 0 1.3 2.2h11.4a1.5 1.5 0 0 0 1.3-2.2L14 9V3.5M7.5 15h9"/>',
  camera: '<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.5l1.5-2.5h6L16.5 7H19a1.5 1.5 0 0 1 1.5 1.5V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z"/><circle cx="12" cy="13" r="3.5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
  scale: '<path d="M12 4v16M7 20h10M5 7.5h14M5 7.5l-2.5 6a3 3 0 0 0 5 0zM19 7.5l-2.5 6a3 3 0 0 0 5 0z"/>',
  location: '<path d="M20.5 3.5 3.5 10.5l7 2.5 2.5 7z"/>',
  hand: '<path d="M7 11.5V6a1.5 1.5 0 0 1 3 0v4.5M10 10V4.5a1.5 1.5 0 0 1 3 0V10M13 10V5.5a1.5 1.5 0 0 1 3 0V11M16 9a1.5 1.5 0 0 1 3 0v4.5a7 7 0 0 1-7 7h-.6a6 6 0 0 1-4.6-2.2L4 14.5a1.6 1.6 0 0 1 2.4-2.1L7 13"/>',
  layers: '<path d="m12 3.5 9 4.8-9 4.8-9-4.8z"/><path d="m3 12.5 9 4.8 9-4.8M3 16.5l9 4.8 9-4.8"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  mic: '<rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>',
  arrowUp: '<path d="M12 19V5.5M6 11.5l6-6 6 6"/>',
  repeat: '<path d="M17 3.5 20.5 7 17 10.5"/><path d="M3.5 12V10A3 3 0 0 1 6.5 7h14M7 20.5 3.5 17 7 13.5"/><path d="M20.5 12v2a3 3 0 0 1-3 3h-14"/>',
};
function icon(name, size = 24, extra = '') {
  return `<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${size <= 16 ? 2.1 : 1.85}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${ICONS[name] || ''}</svg>`;
}

/* ---------- Formatting ---------- */
const fmt = {
  mad: (v, d = 2) => `${Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d })} MAD`,
  n: (v, d = 0) => Number(v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }),
  qty: (kg) => kg >= 1000 ? `${fmt.n(kg / 1000, kg % 1000 === 0 ? 0 : 1)} t` : `${fmt.n(kg)} kg`,
  range: (a, b, d = 2) => `${fmt.n(a, d)}–${fmt.n(b, d)}`,
};
const P = (obj) => `data-params='${JSON.stringify(obj).replace(/'/g, '&#39;')}'`;
let _uid = 0;
const uid = () => `u${++_uid}`;

/* ---------- Data ---------- */
const CROPS = {
  potato:     { name: 'Potatoes',     ar: 'البطاطا',   emoji: '🥔', bg: '#F3E9D9', price: [4.2, 5.1], last: 4.6,  trend: -3, season: 'Feb – Apr', cat: 'veg' },
  tomato:     { name: 'Tomatoes',     ar: 'الطماطم',   emoji: '🍅', bg: '#FBE2DC', price: [4.4, 6.0], last: 5.3,  trend: 6,  season: 'Dec – May', cat: 'veg' },
  carrot:     { name: 'Carrots',      ar: 'الخيزو',    emoji: '🥕', bg: '#FDE7D4', price: [3.4, 4.4], last: 3.9,  trend: 4,  season: 'Jan – Apr', cat: 'veg' },
  onion:      { name: 'Onions',       ar: 'البصل',     emoji: '🧅', bg: '#F4E4EE', price: [2.9, 4.0], last: 3.4,  trend: 2,  season: 'Mar – Jun', cat: 'veg' },
  apple:      { name: 'Apples',       ar: 'التفاح',    emoji: '🍎', bg: '#FCE0E0', price: [7.5, 10.5], last: 9.0, trend: 5,  season: 'Aug – Oct', cat: 'fruit' },
  pepper:     { name: 'Peppers',      ar: 'الفلفل',    emoji: '🫑', bg: '#E2F0DB', price: [6.5, 8.8], last: 7.4,  trend: -5, season: 'Nov – Apr', cat: 'veg' },
  zucchini:   { name: 'Zucchini',     ar: 'القرع',     emoji: '🥒', bg: '#E3EFDD', price: [3.8, 5.4], last: 4.5,  trend: 1,  season: 'Dec – May', cat: 'veg' },
  orange:     { name: 'Oranges',      ar: 'الليمون',   emoji: '🍊', bg: '#FDEAD1', price: [3.5, 5.2], last: 4.4,  trend: 8,  season: 'Nov – Mar', cat: 'fruit' },
  strawberry: { name: 'Strawberries', ar: 'الفريز',    emoji: '🍓', bg: '#FCE0E4', price: [12, 16.5], last: 14.2, trend: 3,  season: 'Jan – May', cat: 'fruit' },
  olive:      { name: 'Olives',       ar: 'الزيتون',   emoji: '🫒', bg: '#E7ECD8', price: [9.5, 13], last: 11.2,  trend: -2, season: 'Oct – Dec', cat: 'fruit' },
  mint:       { name: 'Mint',         ar: 'النعناع',   emoji: '🌿', bg: '#DFF0E3', price: [8, 12], last: 10,      trend: 9,  season: 'All year',  cat: 'herb' },
  eggs:       { name: 'Eggs',         ar: 'البيض',     emoji: '🥚', bg: '#F6EFE2', price: [1.2, 1.6], last: 1.4,  trend: 0,  season: 'All year',  cat: 'egg', unit: 'egg' },
};
const REGIONS = [
  { id: 'all', name: 'All Morocco', f: 1 },
  { id: 'fes', name: 'Fès-Meknès', f: 1.0 },
  { id: 'souss', name: 'Souss-Massa', f: 0.9 },
  { id: 'marrakech', name: 'Marrakech-Safi', f: 0.96 },
  { id: 'rabat', name: 'Rabat-Salé-Kénitra', f: 1.04 },
  { id: 'oriental', name: 'Oriental', f: 1.07 },
  { id: 'beni', name: 'Béni Mellal-Khénifra', f: 0.95 },
];

const FARMS = {
  azrou: {
    name: 'Ferme Azrou Verte', farmer: 'Youssef Benali', town: 'Azrou', region: 'Fès-Meknès', km: 17,
    rating: 4.9, reviews: 128, deals: 214, since: 2024, verified: true, bio: false, art: 0,
    methods: ['Drip irrigation', 'Crop rotation', 'Low pesticide', 'Hand-harvested'],
    crops: { potato: [4.6, 50000, 'Feb 10 – Mar 5'], carrot: [3.9, 31000, 'Jan 20 – Feb 28'], onion: [3.3, 20000, 'Mar 15 – Apr 10'], apple: [9.0, 56000, 'Aug 20 – Oct 15'] },
  },
  saiss: {
    name: 'Jardins du Saïss', farmer: 'Omar Tazi', town: 'Meknès', region: 'Fès-Meknès', km: 74,
    rating: 4.7, reviews: 51, deals: 96, since: 2024, verified: true, bio: true, cert: 'Organic certified · valid until Jun 2027', art: 2,
    methods: ['Certified organic', 'Compost only', 'Natural sprays', 'Drip irrigation'],
    crops: { potato: [5.0, 18000, 'Feb 1 – Mar 15'], tomato: [5.4, 22000, 'Dec 10 – Apr 30'], carrot: [4.2, 9000, 'Jan 5 – Mar 1'], strawberry: [15.5, 4000, 'Feb 1 – May 15'], mint: [9.5, 1500, 'All year'] },
  },
  tadla: {
    name: 'Domaine Tadla', farmer: 'Hassan Amrani', town: 'Béni Mellal', region: 'Béni Mellal-Khénifra', km: 188,
    rating: 4.6, reviews: 87, deals: 151, since: 2025, verified: true, bio: false, art: 1,
    methods: ['Sprinkler irrigation', 'Integrated pest control', 'Cold storage'],
    crops: { potato: [4.3, 64000, 'Feb 20 – Apr 1'], onion: [3.0, 40000, 'Mar 1 – Apr 20'], orange: [4.1, 90000, 'Nov 15 – Mar 1'], olive: [10.8, 25000, 'Oct 15 – Dec 20'] },
  },
  souss: {
    name: 'Coopérative Souss Bio', farmer: 'Fatima Zahra Idrissi', town: 'Chtouka Aït Baha', region: 'Souss-Massa', km: 612,
    rating: 4.8, reviews: 342, deals: 820, since: 2024, verified: true, bio: true, cert: 'Organic certified · valid until Mar 2027', art: 3,
    methods: ['Certified organic', 'Greenhouse', 'Women-led cooperative', 'Solar pumping'],
    crops: { tomato: [5.6, 120000, 'Dec 1 – May 31'], pepper: [7.2, 40000, 'Nov 20 – Apr 15'], zucchini: [4.3, 30000, 'Dec 15 – May 1'], strawberry: [14.0, 15000, 'Jan 10 – May 10'], orange: [4.0, 60000, 'Dec 1 – Mar 15'] },
  },
  ourir: {
    name: 'Ferme Aït Ourir', farmer: 'Khadija Ouazzani', town: 'Al Haouz', region: 'Marrakech-Safi', km: 421,
    rating: 4.5, reviews: 33, deals: 41, since: 2026, verified: false, bio: false, art: 4,
    methods: ['Rain-fed', 'Family farm', 'Traditional seeds'],
    crops: { tomato: [4.9, 15000, 'Jan 5 – Apr 20'], zucchini: [4.0, 8000, 'Jan 1 – Apr 1'], olive: [10.2, 12000, 'Oct 20 – Dec 15'], mint: [8.5, 2500, 'All year'] },
  },
};

const BUYERS = {
  daratlas: { name: 'Restaurant Dar Atlas', type: 'Restaurant', city: 'Ifrane', km: 17, rating: 4.8, reviews: 36, deals: 58, onTime: 98, since: 2024, verified: true, contact: 'Salma Benjelloun' },
  baraka:   { name: 'Épicerie Al Baraka', type: 'Grocery store', city: 'Fès', km: 82, rating: 4.6, reviews: 22, deals: 31, onTime: 95, since: 2025, verified: true },
  cedres:   { name: 'Hôtel Les Cèdres', type: 'Hotel', city: 'Ifrane', km: 19, rating: 4.9, reviews: 41, deals: 73, onTime: 100, since: 2024, verified: true },
  lycee:    { name: 'Cantine Lycée Tarik', type: 'School canteen', city: 'Azrou', km: 3, rating: 4.4, reviews: 12, deals: 15, onTime: 92, since: 2025, verified: false },
};

const FIELDS = [
  { id: 'f1', crop: 'potato', name: 'River plot', ha: 2.0, planted: 'Oct 12, 2026', harvest: 'Feb 10 – Mar 5', progress: 0.38, yield: [46, 54], irrigation: 'Drip' },
  { id: 'f2', crop: 'carrot', name: 'South terrace', ha: 1.2, planted: 'Sep 28, 2026', harvest: 'Jan 20 – Feb 28', progress: 0.55, yield: [28, 34], irrigation: 'Drip' },
  { id: 'f3', crop: 'onion', name: 'Upper field', ha: 0.8, planted: 'Nov 3, 2026', harvest: 'Mar 15 – Apr 10', progress: 0.16, yield: [18, 22], irrigation: 'Rain-fed' },
  { id: 'f4', crop: 'apple', name: 'North orchard', ha: 3.5, planted: 'Mar 2019', harvest: 'Aug 20 – Oct 15, 2027', progress: 0.05, yield: [52, 60], irrigation: 'Drip' },
];

/* ---------- Visual building blocks ---------- */
function cropTile(id, size = 44, radius) {
  const c = CROPS[id];
  const r = radius ?? Math.round(size * 0.3);
  return `<span class="crop" style="width:${size}px;height:${size}px;border-radius:${r}px;background:${c.bg};font-size:${Math.round(size * 0.56)}px">${c.emoji}</span>`;
}
const AV_COLORS = ['#1E7A52', '#C65F36', '#2E6BD6', '#8A5CC9', '#B98514', '#2C8C8C', '#C2477A'];
function avatar(name, size = 40) {
  const initials = name.split(/\s+/).filter(w => /^[A-ZÀ-Ý]/.test(w)).slice(0, 2).map(w => w[0]).join('') || name[0];
  let h = 0; for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const c = AV_COLORS[h % AV_COLORS.length];
  return `<span class="avatar" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.38)}px;background:linear-gradient(145deg, ${c}, ${shade(c, -18)})">${initials}</span>`;
}
function shade(hex, pct) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (pct / 100) * 255)));
  return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
}
function stars(r, size = 14) {
  let s = '';
  for (let i = 1; i <= 5; i++) s += `<span class="${r >= i - 0.25 ? '' : 'off'}">${icon('starF', size)}</span>`;
  return `<span class="stars">${s}</span>`;
}
const verified = (label = 'Verified') => `<span class="verified">${icon('badge', 15)}${label}</span>`;
const verifiedIcon = (s = 16) => `<span class="verified" title="Verified">${icon('badge', s)}</span>`;
const bioTag = () => `<span class="bio">${icon('leaf', 13)}BIO</span>`;

function logo(size = 40) {
  const i = uid();
  return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" role="img" aria-label="Atlas Harvest"><defs><linearGradient id="bg${i}" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#33A872"/><stop offset=".55" stop-color="#1A7349"/><stop offset="1" stop-color="#0B432B"/></linearGradient><radialGradient id="hl${i}" cx=".25" cy="-.05" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><radialGradient id="sun${i}" cx=".5" cy=".35" r=".65"><stop offset="0" stop-color="#FFE3A1"/><stop offset=".7" stop-color="#F7B84B"/><stop offset="1" stop-color="#EE9F2F"/></radialGradient><linearGradient id="mt${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#E9F4EE"/></linearGradient></defs><rect width="48" height="48" rx="10.8" fill="url(#bg${i})"/><rect width="48" height="48" rx="10.8" fill="url(#hl${i})"/><rect x=".4" y=".4" width="47.2" height="47.2" rx="10.4" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width=".8"/><circle cx="24" cy="18.5" r="8.8" fill="url(#sun${i})"/><path d="M8.6 36.6 L20.2 21.6 Q24 16.8 27.8 21.6 L39.4 36.6 Q40.6 38.6 38.2 38.6 H9.8 Q7.4 38.6 8.6 36.6 Z" fill="url(#mt${i})"/><path d="M13.6 31.6 Q24 27.8 34.4 31.6 M10.9 35.4 Q24 31.2 37.1 35.4" stroke="#1C7A4F" stroke-width="2.1" fill="none" stroke-linecap="round"/></svg>`;
}

/* Landscape art for farms — deterministic per seed */
const ART = [
  { sky: ['#CFE7F3', '#F3EBD9'], sun: '#F6C760', mtn: '#9DB7A9', snow: '#F7F7F2', h1: '#7FB069', h2: '#4E8F4A', row: '#2F6B33' },
  { sky: ['#F7D9B5', '#FBEEDC'], sun: '#F29B4B', mtn: '#C9A27E', snow: '#F5E7D6', h1: '#C8B25A', h2: '#9C8A35', row: '#6E5F1F' },
  { sky: ['#D6E9E0', '#F1F1E6'], sun: '#F4D06F', mtn: '#8FA79A', snow: '#EEF2EE', h1: '#93B86A', h2: '#5C8E3E', row: '#3B6A26' },
  { sky: ['#F5D4C4', '#FAEBDF'], sun: '#EE8D5B', mtn: '#C48C72', snow: '#F7E3D8', h1: '#D49A5A', h2: '#A86A35', row: '#7A4720' },
  { sky: ['#E3E6F0', '#F6EFE4'], sun: '#F3C26B', mtn: '#A7A2B5', snow: '#F2F0F6', h1: '#A9B66B', h2: '#76883E', row: '#4F5E22' },
];
function farmArt(seed = 0) {
  const p = ART[seed % ART.length];
  const id = uid();
  const o = (seed * 37) % 60;
  return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.sky[0]}"/><stop offset="1" stop-color="${p.sky[1]}"/></linearGradient>
      <linearGradient id="h${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.h2}"/><stop offset="1" stop-color="${shade(p.h2, -10)}"/></linearGradient>
    </defs>
    <rect width="400" height="220" fill="url(#s${id})"/>
    <circle cx="${300 - o * 2}" cy="${52 + o / 4}" r="22" fill="${p.sun}" opacity=".95"/>
    <path d="M0 128 L${50 + o} 78 L${88 + o} 100 L${150 + o} 52 L${205 + o} 98 L${255 + o / 2} 66 L${318} 104 L${362} 84 L400 98 V220 H0Z" fill="${p.mtn}"/>
    <path d="M${150 + o} 52 L${165 + o} 64 L${158 + o} 66 L${150 + o} 60 L${142 + o} 67 L${136 + o} 63 Z" fill="${p.snow}"/>
    <path d="M${255 + o / 2} 66 L${266 + o / 2} 75 L${259 + o / 2} 76 L${252 + o / 2} 72 L${246 + o / 2} 74Z" fill="${p.snow}"/>
    <path d="M0 146 C 80 118, 170 156, 250 130 S 360 122, 400 136 V220 H0Z" fill="${p.h1}"/>
    <path d="M0 172 C 110 146, 230 182, 400 154 V220 H0Z" fill="url(#h${id})"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M-10 ${184 + i * 9} C 110 ${160 + i * 10}, 240 ${194 + i * 8}, 410 ${166 + i * 10}" stroke="${p.row}" stroke-width="2" fill="none" opacity="${0.22 + i * 0.04}"/>`).join('')}
    <g fill="${shade(p.h2, -18)}" opacity=".9">
      <circle cx="${60 + o}" cy="150" r="7"/><circle cx="${72 + o}" cy="147" r="6"/><rect x="${65 + o}" y="152" width="2.5" height="8"/>
      <circle cx="${330 - o}" cy="140" r="6"/><rect x="${329 - o}" y="144" width="2" height="7"/>
    </g>
  </svg>`;
}
/* ---------- Charts ---------- */
function priceSeries(cropId, f = 1) {
  const c = CROPS[cropId];
  const [lo, hi] = c.price.map(v => v * f);
  const mid = (lo + hi) / 2, w = (hi - lo) / 2;
  const labels = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];
  const actual = [mid * 1.07, mid * 1.02, mid * 0.95, c.last * f, null, null, null, null, null];
  const shape = [0, 0, 0, 0, 0.02, -0.03, -0.06, -0.02, 0.04];
  const spread = [0, 0, 0, 0.35, 0.7, 0.85, 1, 1.05, 1.12];
  const bandLo = labels.map((_, i) => i < 3 ? null : mid * (1 + shape[i]) - w * spread[i]);
  const bandHi = labels.map((_, i) => i < 3 ? null : mid * (1 + shape[i]) + w * spread[i]);
  bandLo[3] = actual[3]; bandHi[3] = actual[3];
  const median = labels.map((_, i) => i < 3 ? null : (i === 3 ? actual[3] : mid * (1 + shape[i])));
  return { labels, actual, bandLo, bandHi, median, today: 3 };
}

function niceScale(lo, hi, target = 4) {
  const span = (hi - lo) || 1;
  const raw = span / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const step = [1, 2, 2.5, 5, 10].map(m => m * mag).find(st => st >= raw) || 10 * mag;
  let min = Math.floor((lo - span * 0.08) / step) * step;
  let max = Math.ceil((hi + span * 0.08) / step) * step;
  return { min: +min.toFixed(6), max: +max.toFixed(6), step };
}
function lineChart({ labels, bandLo, bandHi, median, actual, today = null, w = 343, h = 176, unit = '', highlight = null, accuracy = false }) {
  const pl = 34, pr = 10, pt = 14, pb = 24;
  const all = [...bandLo, ...bandHi, ...actual].filter(v => v != null);
  const { min, max, step } = niceScale(Math.min(...all), Math.max(...all));
  const X = i => pl + (i * (w - pl - pr)) / (labels.length - 1);
  const Y = v => pt + (1 - (v - min) / (max - min)) * (h - pt - pb);
  const dec = step < 0.1 ? 2 : step < 1 ? (Math.abs(step * 10 - Math.round(step * 10)) > 1e-6 ? 2 : 1) : 0;
  let g = '';
  for (let v = min; v <= max + 1e-9; v += step) {
    const y = Y(v);
    g += `<line x1="${pl}" x2="${w - pr}" y1="${y}" y2="${y}" stroke="rgba(18,26,21,${v === min ? '.14' : '.06'})" stroke-width="1"/>`;
    if (v > min) g += `<text x="${pl - 6}" y="${y + 3.5}" text-anchor="end">${v.toFixed(dec)}</text>`;
  }
  labels.forEach((l, i) => { g += `<text x="${X(i)}" y="${h - 6}" text-anchor="middle" ${i === today ? 'style="fill:var(--label);font-weight:600"' : ''}>${l}</text>`; });
  // band
  const idx = labels.map((_, i) => i).filter(i => bandLo[i] != null);
  let band = '';
  if (idx.length) {
    const top = idx.map((i, k) => `${k ? 'L' : 'M'}${X(i)},${Y(bandHi[i])}`).join(' ');
    const bot = idx.slice().reverse().map(i => `L${X(i)},${Y(bandLo[i])}`).join(' ');
    band = `<path d="${top} ${bot} Z" fill="rgba(30,122,82,.14)"/>
      <path d="${top}" fill="none" stroke="rgba(30,122,82,.35)" stroke-width="1"/>
      <path d="${idx.map((i, k) => `${k ? 'L' : 'M'}${X(i)},${Y(bandLo[i])}`).join(' ')}" fill="none" stroke="rgba(30,122,82,.35)" stroke-width="1"/>`;
  }
  let med = '';
  if (median) {
    const mi = labels.map((_, i) => i).filter(i => median[i] != null);
    med = `<path d="${mi.map((i, k) => `${k ? 'L' : 'M'}${X(i)},${Y(median[i])}`).join(' ')}" fill="none" stroke="var(--brand)" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>`;
  }
  const ai = labels.map((_, i) => i).filter(i => actual[i] != null);
  const line = `<path d="${ai.map((i, k) => `${k ? 'L' : 'M'}${X(i)},${Y(actual[i])}`).join(' ')}" fill="none" stroke="var(--label)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`;
  let dots = '';
  ai.forEach(i => {
    const inside = bandLo[i] == null || (actual[i] >= bandLo[i] - 1e-6 && actual[i] <= bandHi[i] + 1e-6);
    if (accuracy) dots += `<circle cx="${X(i)}" cy="${Y(actual[i])}" r="4" fill="${inside ? 'var(--brand)' : 'var(--terra)'}" stroke="#fff" stroke-width="2"/>`;
  });
  let todayEl = '';
  if (today != null) {
    const x = X(today), y = Y(actual[today]);
    todayEl = `<line x1="${x}" x2="${x}" y1="${pt - 4}" y2="${h - pb}" stroke="rgba(18,26,21,.25)" stroke-dasharray="2 3"/>
      <circle cx="${x}" cy="${y}" r="8" fill="rgba(18,26,21,.1)"/><circle cx="${x}" cy="${y}" r="4.5" fill="var(--label)" stroke="#fff" stroke-width="2"/>
      <rect x="${x - 20}" y="${pt - 12}" width="40" height="16" rx="8" fill="var(--label)"/><text x="${x}" y="${pt - 1}" text-anchor="middle" style="fill:#fff;font-weight:600;font-size:10px">Today</text>`;
  }
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img">${g}${band}${med}${line}${dots}${todayEl}</svg>`;
}

function barChart({ values, labels, w = 343, h = 150, hi = null, fmtV = v => v, color = 'var(--brand)' }) {
  const pt = 20, pb = 22;
  const max = Math.max(...values) * 1.1;
  const bw = (w / values.length) * 0.56;
  let s = '';
  values.forEach((v, i) => {
    const cx = (w / values.length) * (i + 0.5);
    const bh = Math.max(4, (v / max) * (h - pt - pb));
    const y = h - pb - bh;
    const on = hi == null || hi === i;
    s += `<rect x="${cx - bw / 2}" y="${y}" width="${bw}" height="${bh}" rx="7" fill="${on ? color : 'rgba(30,122,82,.22)'}"/>`;
    s += `<text x="${cx}" y="${y - 6}" text-anchor="middle" style="fill:${on ? 'var(--label)' : 'var(--label-3)'};font-weight:600">${fmtV(v)}</text>`;
    s += `<text x="${cx}" y="${h - 6}" text-anchor="middle">${labels[i]}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${w} ${h}">${s}</svg>`;
}

function spark(values, w = 120, h = 34, color = 'var(--brand)') {
  const min = Math.min(...values), max = Math.max(...values);
  const X = i => (i * w) / (values.length - 1);
  const Y = v => 3 + (1 - (v - min) / (max - min || 1)) * (h - 6);
  const d = values.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const id = uid();
  return `<svg width="100%" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" style="overflow:visible">
    <defs><linearGradient id="sp${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${color}" stop-opacity=".22"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></linearGradient></defs>
    <path d="${d} L${w},${h} L0,${h} Z" fill="url(#sp${id})"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke"/>
  </svg>`;
}
function sparkFor(cropId) {
  const c = CROPS[cropId]; const m = (c.price[0] + c.price[1]) / 2;
  const k = c.trend / 100;
  return [m * (1 - k * 1.2), m * (1 - k * 0.6 + 0.02), m * (1 - k * 0.8), m * (1 - k * 0.2 - 0.01), m * (1 + k * 0.3), m * (1 + k * 0.6 + 0.01), m * (1 + k)];
}

function ring(pct, size = 64, stroke = 7, color = 'var(--brand)', label = '') {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  return `<div class="ring" style="width:${size}px;height:${size}px">
    <svg width="${size}" height="${size}" style="transform:rotate(-90deg)">
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--fill-2)" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="${stroke}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}"/>
    </svg><div class="rv">${label}</div></div>`;
}

function yieldBar(lo, hi, max) {
  return `<div class="ybar"><i style="width:${(hi / max) * 100}%;opacity:.35"></i><i style="width:${(lo / max) * 100}%"></i></div>`;
}
function rangeBar(lo, hi, min, max, mark) {
  const L = ((lo - min) / (max - min)) * 100, R = ((hi - min) / (max - min)) * 100;
  const M = mark != null ? ((mark - min) / (max - min)) * 100 : null;
  return `<div class="rangebar"><div class="fill" style="left:${L}%;width:${R - L}%"></div>${M != null ? `<div class="mark" style="left:${M}%"></div>` : ''}</div>`;
}

/* ---------- Layout helpers ---------- */
function nav({ title = '', back = '', right = '', left = '', inline = false, solid = false } = {}) {
  return `<header class="nav ${inline ? 'inline' : ''} ${solid ? 'solid' : ''}"><div class="nav-bar">
    <div class="nav-l">${back ? `<button class="nav-back" data-back aria-label="Back">${icon('chevL', 28)}<span>${back}</span></button>` : ''}${left}</div>
    <div class="nav-title">${title}</div>
    <div class="nav-r">${right}</div>
  </div></header>`;
}
const TABS = {
  farmer: [
    { id: 'farmerHome', label: 'Home', icon: 'home' },
    { id: 'myCrops', label: 'My farm', icon: 'sprout', also: ['myProducts'] },
    { id: 'requests', label: 'Requests', icon: 'inbox', badge: () => state.newRequests || '' },
    { id: 'deals', label: 'Deals', icon: 'box' },
    { id: 'account', label: 'Account', icon: 'user' },
  ],
  buyer: [
    { id: 'buyerHome', label: 'Explore', icon: 'search' },
    { id: 'buyerRequests', label: 'Requests', icon: 'inbox' },
    { id: 'cart', label: 'Cart', icon: 'cart', badge: () => state.cart.length || '' },
    { id: 'myOrders', label: 'Orders', icon: 'box' },
    { id: 'account', label: 'Account', icon: 'user' },
  ],
};
function tabbar(role, active) {
  const orb = active === 'cart' ? '' : `<button class="ai-orb" data-go="assistant" aria-label="Ask Atlas Assistant">${icon('sparkles', 24)}</button>`;
  return `${orb}<nav class="tabbar">${TABS[role].map(t => {
    const on = t.id === active || (t.also || []).includes(active);
    const b = t.badge ? t.badge() : '';
    return `<button class="tab ${on ? 'on' : ''}" data-tab="${t.id}" aria-label="${t.label}">${icon(t.icon, 26, on ? 'stroke-width="2.25"' : '')}${b ? `<span class="tbadge">${b}</span>` : ''}<span>${t.label}</span></button>`;
  }).join('')}</nav>`;
}
const cta = (inner, meta = '') => `<div class="cta-bar">${meta}${inner}</div>`;
const sectionH = (title, more = '', moreAttrs = '') => `<div class="section-h"><h2>${title}</h2>${more ? `<button class="more" ${moreAttrs}>${more}</button>` : ''}</div>`;
const seg = (items, active, action, cls = '') => {
  const i = Math.max(0, items.findIndex(([v]) => v === active));
  return `<div class="seg ${cls}" role="tablist" style="--n:${items.length}"><span class="seg-thumb" style="transform:translateX(${i * 100}%)"></span>${items.map(([v, l]) => `<button role="tab" aria-selected="${v === active}" class="${v === active ? 'on' : ''}" data-act="${action}" data-v="${v}">${l}</button>`).join('')}</div>`;
};
/* One consistent list card: single-line title & subtitle, optional trailing + footer */
function itemCard({ lead = '', title, sub = '', trailing = '', foot = '', attrs = '', cls = '' }) {
  const tag = attrs ? 'button' : 'div';
  return `<${tag} class="card item ${attrs ? 'tap' : ''} ${cls}" ${attrs}>
    <div class="item-row">${lead}<div class="grow"><div class="item-t">${title}</div>${sub ? `<div class="item-s">${sub}</div>` : ''}</div>${trailing}</div>
    ${foot ? `<div class="item-foot">${foot}</div>` : ''}</${tag}>`;
}
