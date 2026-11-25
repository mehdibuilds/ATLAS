/* Atlas Harvest — screens */

const state = {
  role: 'guest',
  lang: 'ar',
  region: 'fes',
  priceQuery: '',
  signupRole: 'farmer',
  codeSent: false,
  code: '',
  setupCrops: ['potato', 'carrot', 'onion'],
  yieldCrop: 'potato',
  farmTab: 'crops',
  productCat: 'all',
  listed: { p1: true, p2: true, p3: true, p4: true, p5: true, p6: false },
  newRequests: 3,
  reqTab: 'new',
  offerSent: [],
  offer: { mode: 'all', qty: 800, price: 4.6, day: 1, pay: 'delivery', confirm: true },
  dealStep: 1,
  dealTab: 'upcoming',
  addCrop: { crop: 'potato', ha: 2, irrigation: 'Drip', methods: ['Low pesticide'] },
  addProduct: { cat: 'veg', unit: 'kg' },
  rating: 0, ratingTags: [],
  searchQ: '',
  avail: { crop: 'potato', qty: 800, period: 'Dec 15 – 31' },
  compare: ['azrou', 'saiss'],
  farmFilter: { maxKm: 200, bio: false, verified: true },
  reserve: { week: 1, qty: 500 },
  cart: [
    { farm: 'azrou', crop: 'potato', qty: 200, price: 4.6 },
    { farm: 'saiss', crop: 'tomato', qty: 50, price: 5.4 },
    { farm: 'saiss', crop: 'mint', qty: 5, price: 9.5 },
    { farm: 'souss', crop: 'strawberry', qty: 10, price: 14.0 },
  ],
  delivery: { day: 1, slot: 0 },
  payMethod: 'cod',
  ordersTab: 'upcoming',
  offers: {
    o1: { farm: 'souss', qty: 300, of: 300, price: 5.6, date: 'Tue, Dec 8', pay: 'Pay on delivery', status: '' },
    o2: { farm: 'saiss', qty: 200, of: 300, price: 5.2, date: 'Sun, Dec 6', pay: '50% now · 50% on delivery', status: '' },
    o3: { farm: 'ourir', qty: 300, of: 300, price: 4.9, date: 'Sat, Dec 12', pay: 'Pay on delivery', status: '' },
  },
  postReq: { crop: 'tomato', qty: 300, unit: 'kg', period: 'December', weekly: true },
  resv: { qty: 500, week: 1, cancelled: false },
};

const DAYS = [['Thu', 26, 'Nov'], ['Fri', 27, 'Nov'], ['Sat', 28, 'Nov'], ['Mon', 30, 'Nov'], ['Tue', 1, 'Dec'], ['Wed', 2, 'Dec'], ['Thu', 3, 'Dec']];
const OFFER_DAYS = [['Mon', 14, 'Dec'], ['Tue', 15, 'Dec'], ['Wed', 16, 'Dec'], ['Thu', 17, 'Dec'], ['Fri', 18, 'Dec'], ['Sat', 19, 'Dec']];
const SLOTS = [['Morning', '8 – 11 AM'], ['Midday', '11 AM – 2 PM'], ['Afternoon', '2 – 5 PM'], ['Evening', '5 – 8 PM']];
const PAY_TERMS = [
  ['delivery', 'Pay on delivery', 'Cash or transfer when the buyer receives the produce', 'cash'],
  ['split', '50% now, 50% on delivery', 'Half when the offer is accepted', 'wallet'],
  ['advance', 'Full payment before delivery', 'Buyer pays when accepting', 'lock'],
];
const RES_WEEKS = ['Week of Feb 8', 'Week of Feb 15', 'Week of Feb 22', 'Week of Mar 1'];

const regionF = () => (REGIONS.find(r => r.id === state.region) || REGIONS[0]).f;
const regionName = () => (REGIONS.find(r => r.id === state.region) || REGIONS[0]).name;

const WELCOME = {
  ar: { dir: 'rtl', title: 'أطلس هارفست', sub: 'الغلة ديال الفلاح، نيشان ليك. شوف الأثمنة قبل الحصاد، حجز اللي بغيتي، وبيع بلا وسيط.', create: 'سجّل فابور', browse: 'شوف الأثمنة بلا حساب', login: 'عندي حساب · دخول', free: 'فابور للفلاحة والمشترين' },
  fr: { dir: 'ltr', title: 'Atlas Harvest', sub: 'Les récoltes des fermes marocaines, directement chez vous. Prix prévus, réservation avant récolte, vente sans intermédiaire.', create: 'Créer un compte gratuit', browse: 'Voir les prix sans compte', login: 'J’ai déjà un compte · Connexion', free: 'Gratuit pour agriculteurs et acheteurs' },
  en: { dir: 'ltr', title: 'Atlas Harvest', sub: 'Harvests from Moroccan farms, straight to you. See predicted prices, reserve before harvest, sell without middlemen.', create: 'Create free account', browse: 'See prices — no account needed', login: 'I have an account · Log in', free: 'Free for farmers and buyers' },
};

/* Small shared fragments */
function cropPriceRow(id, f = 1, attrs = '') {
  const c = CROPS[id];
  const [lo, hi] = c.price.map(v => v * f);
  const u = c.unit === 'egg' ? 'MAD/egg' : 'MAD/kg';
  return `<button class="row tap" ${attrs}>
    ${cropTile(id, 44)}
    <div class="grow"><div class="t" style="font-weight:600">${c.name}</div><div class="s">Harvest ${c.season}</div></div>
    <div style="text-align:right"><div class="num" style="font-weight:650;font-size:16px;letter-spacing:-.01em">${fmt.range(lo, hi)}</div>
      <div class="hstack" style="justify-content:flex-end;gap:6px"><span class="tiny">${u}</span><span class="trend ${c.trend >= 0 ? 'up' : 'down'}">${c.trend >= 0 ? '▲' : '▼'} ${Math.abs(c.trend)}%</span></div></div>
  </button>`;
}
function summaryCard(rows, total) {
  return `<div class="card">${rows.map(([k, v]) => `<div class="kv"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}${total ? `<div class="kv total"><span class="k" style="color:var(--label);font-weight:600">${total[0]}</span><span class="v">${total[1]}</span></div>` : ''}</div>`;
}
function farmCropRow(fid, cid) {
  const f = FARMS[fid]; const [price, qty, win] = f.crops[cid];
  return { f, price, qty, win };
}
function ratingScreen({ who, sub, back }) {
  const tags = state.role === 'farmer'
    ? ['Paid on time', 'Clear order', 'Friendly', 'Easy pickup', 'Would deal again']
    : ['Fresh produce', 'On time', 'Good packaging', 'Accurate quantity', 'Would buy again'];
  const labels = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent'];
  return {
    nav: nav({ title: 'Rate', back, inline: true }),
    body: `
      <div style="text-align:center;padding-top:18px">
        ${avatar(who, 76)}
        <h1 style="font-size:24px;font-weight:700;letter-spacing:-.02em;margin:14px 0 4px">How was ${who}?</h1>
        <p class="muted" style="margin:0 0 24px;font-size:15px">${sub}</p>
        <div class="rate-stars">${[1, 2, 3, 4, 5].map(i => `<button class="${state.rating >= i ? 'on' : ''}" data-act="rate" data-v="${i}" aria-label="${i} stars">${icon('starF', 44)}</button>`).join('')}</div>
        <div style="height:22px;margin-top:10px;font-weight:600;color:var(--label-2)">${labels[state.rating] || 'Tap a star'}</div>
      </div>
      <div class="overline">What went well?</div>
      <div class="chips wrap">${tags.map(t => `<button class="chip green ${state.ratingTags.includes(t) ? 'on' : ''}" data-act="rateTag" data-v="${t}">${t}</button>`).join('')}</div>
      <div class="overline">Comment <span style="text-transform:none;font-weight:500">(optional)</span></div>
      <textarea class="input" placeholder="Share details that help others…"></textarea>
      <p class="foot">Ratings are public and only possible after a completed deal.</p>`,
    footer: cta(`<button class="btn btn-primary" ${state.rating ? '' : 'disabled'} data-act="submitRating">Submit rating</button>`),
    contentCls: 'no-tab',
  };
}

/* =========================================================
   SCREEN DEFINITIONS
   ========================================================= */
const SCREENS = {};
const def = (id, meta, render) => { SCREENS[id] = { id, ...meta, render }; };

/* ---------------- Guest & onboarding ---------------- */

def('welcome', { flow: 'guest', title: 'Welcome', status: 'light',
  desc: 'The app opens in Arabic with Darija-friendly wording, and offers French and English. People can browse prices with no account, or sign up for free.',
  reqs: ['NFRx1', 'UN9', 'UN11'] }, () => {
  const L = WELCOME[state.lang];
  return {
    cls: 'no-nav',
    body: `<div class="welcome" dir="${L.dir}">
      <div class="welcome-art">${atlasArt()}</div>
      <div class="welcome-body">
        ${logo(52)}
        <h1 class="welcome-title">${L.title}</h1>
        ${state.lang === 'ar' ? '<div class="latin" style="margin:-6px 0 10px">Atlas Harvest</div>' : ''}
        <p class="welcome-sub">${L.sub}</p>
        <div class="lang-seg" dir="ltr">
          <button class="ar ${state.lang === 'ar' ? 'on' : ''}" data-act="lang" data-v="ar">العربية</button>
          <button class="${state.lang === 'fr' ? 'on' : ''}" data-act="lang" data-v="fr">Français</button>
          <button class="${state.lang === 'en' ? 'on' : ''}" data-act="lang" data-v="en">English</button>
        </div>
        <button class="btn btn-light" data-go="signupRole">${L.create}</button>
        <button class="btn btn-glass" data-go="guestPrices" data-act="asGuest">${icon('eye', 20)}${L.browse}</button>
        <button class="link" data-act="login">${L.login}</button>
      </div>
    </div>`,
    contentCls: 'flush no-tab',
  };
});

def('guestPrices', { flow: 'guest', title: 'Market prices (guest)', parent: 'welcome',
  desc: 'Anyone can check crop prices without signing up. Each predicted range shows its region and period, in MAD per kg. A short accuracy summary helps people trust the numbers.',
  reqs: ['FRx2', 'FRx4', 'FRx9', 'NFRx6', 'UN8', 'UN9'] }, () => {
  const f = regionF();
  const q = state.priceQuery.trim().toLowerCase();
  const ids = Object.keys(CROPS).filter(id => !q || CROPS[id].name.toLowerCase().includes(q) || CROPS[id].ar.includes(q));
  return {
    nav: nav({ title: 'Market prices', back: 'Welcome', right: `<button class="btn btn-primary btn-sm" data-go="signupRole">Sign up</button>` }),
    body: `
      <h1 class="large-title">Market prices</h1>
      <p class="lede">Predicted price ranges for the next harvest. No account needed.</p>
      <div class="search">${icon('search', 18)}<input type="search" placeholder="Search a crop — tomatoes, البطاطا…" value="${state.priceQuery}" data-input="priceQuery" aria-label="Search crops"></div>
      <div class="chips mt12">${REGIONS.map(r => `<button class="chip ${r.id === state.region ? 'on' : ''}" data-act="region" data-v="${r.id}">${r.id === 'all' ? icon('globe', 16) : ''}${r.name}</button>`).join('')}</div>
      <button class="card tap mt16 hstack" style="width:100%;text-align:left;gap:14px" data-go="accuracy">
        ${ring(0.875, 58, 6, 'var(--brand)', '<span style="font-size:15px">88%</span>')}
        <div class="grow"><div style="font-weight:650;font-size:15.5px;letter-spacing:-.01em">How accurate are we?</div>
        <div class="muted" style="font-size:13.5px;line-height:18px;margin-top:2px">Real prices fell inside our predicted range in 88% of months last season.</div></div>
        <span style="color:var(--label-3)">${icon('chevR', 20)}</span>
      </button>
      <div class="overline">${regionName()} · Dec 2026 – Apr 2027</div>
      <div class="list" data-list="prices">${ids.length ? ids.map(id => cropPriceRow(id, f, `data-go="cropPrice" ${P({ crop: id })}`)).join('') : `<div class="empty"><div class="emo">🔍</div><div>No crop matches “${state.priceQuery}”</div></div>`}</div>
      <p class="foot">Prices in Moroccan dirhams (MAD). Every prediction shows its period and region. Updated daily at 6:00.</p>
      <div class="card mt20" style="background:var(--brand-deep);color:#fff">
        <div style="font-weight:700;font-size:17px;letter-spacing:-.01em">Want to reserve before harvest?</div>
        <div style="font-size:14px;color:rgba(255,255,255,.75);margin:4px 0 14px;line-height:19px">Create a free account in under a minute — just your phone number.</div>
        <button class="btn btn-light btn-md" data-go="signupRole">Create free account</button>
      </div>`,
    contentCls: 'no-tab',
  };
});

def('cropPrice', { flow: 'guest', title: 'Crop price detail', parent: 'guestPrices', params: { crop: 'tomato' },
  desc: 'Crop details and the predicted price band, compared with past market prices, plus what drives the forecast. Available without registering.',
  reqs: ['FRx2', 'FRx4', 'FRx9', 'NFRx6', 'UN8', 'UN9'] }, ({ crop = 'tomato' }) => {
  const c = CROPS[crop], f = regionF();
  const s = priceSeries(crop, f);
  const [lo, hi] = c.price.map(v => v * f);
  return {
    nav: nav({ title: c.name, back: 'Prices', right: `<button class="nav-circle" aria-label="Share">${icon('refresh', 18)}</button>` }),
    body: `
      <div class="crop-hero">${cropTile(crop, 64)}<div><h1>${c.name}</h1><div class="ar">${c.ar} · Harvest ${c.season}</div></div></div>
      <div class="card">
        <div class="hstack" style="justify-content:space-between"><span class="pill green">${icon('sparkles', 13)}Predicted range</span><span class="tiny">${regionName()}</span></div>
        <div class="big-price mt12">${fmt.range(lo, hi)} <small>MAD/kg</small></div>
        <div class="muted" style="font-size:14px;margin-top:2px">For Dec 2026 – Apr 2027 · today’s market <b style="color:var(--label)">${fmt.n(c.last * f, 2)} MAD</b></div>
        <div class="mt16">${lineChart(s)}</div>
        <div class="legend"><span><i style="background:var(--label)"></i>Market price</span><span><i style="background:rgba(30,122,82,.25)"></i>Predicted range</span><span><i style="background:none;border-top:2px dashed var(--brand);height:0;width:14px;border-radius:0"></i>Most likely</span></div>
      </div>
      ${sectionH('Why this range')}
      <div class="card" style="padding:6px 16px">
        <div class="factor"><div class="fi" style="background:var(--sky-soft);color:var(--sky)">${icon('rain', 20)}</div><div class="grow"><div class="ft">Rainfall 12% above average</div><div class="fs">Better yields expected → lower prices</div></div><span class="trend down">▼</span></div>
        <div class="factor"><div class="fi" style="background:var(--saffron-soft);color:#A86F12">${icon('layers', 20)}</div><div class="grow"><div class="ft">Planted area +4% vs 2025</div><div class="fs">More supply in Feb – Mar</div></div><span class="trend down">▼</span></div>
        <div class="factor"><div class="fi" style="background:var(--terra-soft);color:var(--terra)">${icon('store', 20)}</div><div class="grow"><div class="ft">Hotel & restaurant demand rising</div><div class="fs">Tourism season in Fès & Marrakech</div></div><span class="trend up">▲</span></div>
      </div>
      <button class="card tap mt12 hstack" style="width:100%;text-align:left;gap:12px" data-go="accuracy" ${P({ crop })}>
        <div class="row-icon" style="background:var(--brand)">${icon('target', 18)}</div>
        <div class="grow"><div style="font-weight:600">Past predictions vs real prices</div><div class="muted" style="font-size:13px">7 of 8 months inside the range</div></div>
        <span style="color:var(--label-3)">${icon('chevR', 20)}</span>
      </button>
      ${sectionH('Other regions')}
      <div class="list">${REGIONS.filter(r => r.id !== 'all' && r.id !== state.region).slice(0, 4).map(r => `
        <div class="row"><div class="grow"><div class="t" style="font-size:16px">${r.name}</div></div><div class="v num" style="font-size:15px;color:var(--label);font-weight:600">${fmt.range(c.price[0] * r.f, c.price[1] * r.f)} <span class="tiny">MAD/kg</span></div></div>`).join('')}
      </div>`,
    footer: cta(`<button class="btn btn-primary" data-go="signupRole">Create free account to reserve</button>`),
    contentCls: 'no-tab',
  };
});

def('accuracy', { flow: 'guest', title: 'Prediction accuracy', parent: 'cropPrice', params: { crop: 'tomato' },
  desc: 'Past predictions shown next to real market prices, month by month, so farmers and buyers can judge for themselves how reliable the forecasts are.',
  reqs: ['FRx6', 'UN10'] }, ({ crop = 'tomato' }) => {
  const c = CROPS[crop];
  const labels = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const m = (c.price[0] + c.price[1]) / 2;
  const pred = [0.98, 0.94, 0.9, 0.93, 1.0, 1.05, 1.03, 1.0].map(k => m * k);
  const lo = pred.map(v => v * 0.88), hi = pred.map(v => v * 1.12);
  const act = [1.02, 0.91, 0.86, 1.07, 1.04, 1.09, 1.0, 0.97].map((k, i) => m * k);
  act[3] = hi[3] * 1.04; // one miss, shown honestly
  const inside = act.filter((v, i) => v >= lo[i] && v <= hi[i]).length;
  return {
    nav: nav({ title: 'Accuracy', back: c.name }),
    body: `
      <h1 class="large-title">Prediction accuracy</h1>
      <p class="lede">We publish every past prediction next to the real market price. Judge for yourself.</p>
      <div class="chips">${['tomato', 'potato', 'onion', 'carrot', 'orange'].map(id => `<button class="chip ${id === crop ? 'on' : ''}" data-act="replaceParams" ${P({ crop: id })}><span class="emo">${CROPS[id].emoji}</span>${CROPS[id].name}</button>`).join('')}</div>
      <div class="tiles mt16">
        <div class="tile"><div class="ti" style="background:var(--brand-soft);color:var(--brand)">${icon('target', 20)}</div><div class="tv">${inside} of 8</div><div class="tl">months inside the predicted range</div></div>
        <div class="tile"><div class="ti" style="background:var(--sky-soft);color:var(--sky)">${icon('scale', 20)}</div><div class="tv">±6.1%</div><div class="tl">average error vs. the real price</div></div>
      </div>
      <div class="card mt12">
        <div class="hstack" style="justify-content:space-between"><div style="font-weight:650">${c.name} · ${regionName()}</div><span class="tiny">Apr – Nov 2026</span></div>
        <div class="mt12">${lineChart({ labels, bandLo: lo, bandHi: hi, median: pred, actual: act, accuracy: true })}</div>
        <div class="legend"><span><i style="background:rgba(30,122,82,.25)"></i>Predicted range</span><span><i style="background:var(--brand);border-radius:50%;width:8px"></i>Inside</span><span><i style="background:var(--terra);border-radius:50%;width:8px"></i>Outside</span></div>
      </div>
      ${sectionH('Month by month')}
      <div class="card">
        <table class="acc-table"><thead><tr><th>Month</th><th>Predicted</th><th>Real</th><th></th></tr></thead><tbody>
        ${labels.map((l, i) => { const ok = act[i] >= lo[i] && act[i] <= hi[i]; return `<tr><td style="font-weight:600">${l}</td><td class="muted">${fmt.range(lo[i], hi[i])}</td><td style="font-weight:600">${fmt.n(act[i], 2)}</td><td>${ok ? `<span class="pill green">${icon('check', 12)}In range</span>` : `<span class="pill terra">+${Math.round((act[i] / hi[i] - 1) * 100)}% above</span>`}</td></tr>`; }).reverse().join('')}
        </tbody></table>
      </div>
      <div class="note mt16">${icon('info', 18)}<div>July’s heat wave cut supply faster than our model expected. We now include temperature alerts from the national weather service.</div></div>`,
    contentCls: 'no-tab',
  };
});

def('signupRole', { flow: 'guest', title: 'Sign up — choose role', parent: 'welcome',
  desc: 'Free sign-up starts with one simple choice: farmer or buyer. Big, clear cards say what each person gets.',
  reqs: ['FRx1', 'UN11', 'NFRx1'] }, () => ({
  nav: nav({ title: 'Create account', back: 'Back' }),
  body: `
    <h1 class="large-title">Create your free account</h1>
    <p class="lede">How will you use Atlas Harvest? You can add the other role later.</p>
    <button class="role-card ${state.signupRole === 'farmer' ? 'on' : ''}" data-act="signupRole" data-v="farmer">
      <div class="ri" style="background:var(--brand-soft)">👨🏽‍🌾</div>
      <div class="grow"><h3>I’m a farmer</h3><p>I grow crops and want to sell them.</p>
        <ul><li>${icon('check', 16)}See your predicted harvest</li><li>${icon('check', 16)}Get buyer requests on your phone</li><li>${icon('check', 16)}Sell on your terms</li></ul></div>
      <span class="radio ${state.signupRole === 'farmer' ? 'on' : ''}"></span>
    </button>
    <button class="role-card ${state.signupRole === 'buyer' ? 'on' : ''}" data-act="signupRole" data-v="buyer">
      <div class="ri" style="background:var(--saffron-soft)">🧑🏽‍🍳</div>
      <div class="grow"><h3>I’m a buyer</h3><p>Restaurant, shop, hotel, or family.</p>
        <ul><li>${icon('check', 16)}Reserve produce before harvest</li><li>${icon('check', 16)}Compare farms side by side</li><li>${icon('check', 16)}One order from several farms</li></ul></div>
      <span class="radio ${state.signupRole === 'buyer' ? 'on' : ''}"></span>
    </button>
    <p class="foot center mt16">${icon('lock', 13, 'style="display:inline;vertical-align:-2px"')} Free forever · No card needed · Your data stays private</p>`,
  footer: cta(`<button class="btn btn-primary" data-go="verifyPhone">Continue</button>`),
  contentCls: 'no-tab',
}));

def('verifyPhone', { flow: 'guest', title: 'Phone verification', parent: 'signupRole',
  desc: 'One verified phone number is the only sign-up credential. A 6-digit SMS code keeps accounts real, and data is encrypted.',
  reqs: ['FRx1', 'NFRx4', 'UN11'] }, () => {
  const farmer = state.signupRole === 'farmer';
  const digits = state.code.padEnd(6, ' ').split('');
  return {
    nav: nav({ title: 'Verify phone', back: 'Back' }),
    body: `
      <div class="steps">${farmer ? '<i class="on"></i><i></i>' : '<i class="on"></i>'}</div>
      <h1 class="large-title">${state.codeSent ? 'Enter the code' : 'Your phone number'}</h1>
      <p class="lede">${state.codeSent ? 'We sent a 6-digit code by SMS to <b style="color:var(--label)">+212 6 61 24 87 30</b>.' : 'We’ll text you a code. No password to remember.'}</p>
      <div class="field">
        <label>Mobile number</label>
        <div class="input-wrap"><span style="font-size:22px">🇲🇦</span><span style="font-weight:600">+212</span><span style="width:1px;height:24px;background:var(--sep)"></span><input type="tel" inputmode="tel" value="6 61 24 87 30" aria-label="Phone number"></div>
      </div>
      ${state.codeSent ? `
        <div class="field">
          <label>Verification code</label>
          <div class="otp">${digits.map((d, i) => `<div class="box ${d.trim() ? 'fill' : ''} ${i === state.code.length ? 'cur' : ''}">${d.trim()}</div>`).join('')}
            <input type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" value="${state.code}" data-input="code" aria-label="Verification code"></div>
        </div>
        <div class="hstack" style="justify-content:space-between;margin:4px 4px 0"><span class="tiny">Resend code in 0:42</span><button class="tiny" style="color:var(--brand);font-weight:600" data-act="autofill">Paste code from SMS</button></div>` : `
        <div class="note gray">${icon('shield', 18)}<div>Your number is encrypted and only shown to people you make a deal with.</div></div>`}
    `,
    footer: cta(state.codeSent
      ? `<button class="btn btn-primary" data-act="verify">Verify & continue</button>`
      : `<button class="btn btn-primary" data-act="sendCode">Send code</button>`),
    contentCls: 'no-tab',
  };
});

def('farmerSetup', { flow: 'guest', title: 'Farmer setup', parent: 'verifyPhone',
  desc: 'Farmers give only their location and crops, nothing more. Big tappable crop tiles work for people with low literacy.',
  reqs: ['FRx1', 'FRx7', 'NFRx1', 'UN11'] }, () => ({
  nav: nav({ title: 'Your farm', back: 'Back' }),
  body: `
    <div class="steps"><i class="on"></i><i class="on"></i></div>
    <h1 class="large-title">Your farm</h1>
    <p class="lede">Two quick questions. That’s all we need.</p>
    <div class="flabel">Where is your farm?</div>
    <div class="list">
      <button class="row ico" data-sheet="region"><div class="row-icon" style="background:var(--terra)">${icon('pin', 18)}</div><div class="grow"><div class="t">Fès-Meknès</div><div class="s">Region</div></div><span class="chev">${icon('chevR', 20)}</span></button>
      <button class="row ico"><div class="row-icon" style="background:var(--saffron)">${icon('home', 18)}</div><div class="grow"><div class="t">Azrou</div><div class="s">Town or commune</div></div><span class="chev">${icon('chevR', 20)}</span></button>
    </div>
    <button class="btn btn-plain" style="height:40px;margin-top:4px;justify-content:flex-start;padding:0 4px" data-act="toast" data-v="Location found · Azrou">${icon('location', 18)}Use my current location</button>
    <div class="flabel" style="margin-top:14px">What do you grow? <span style="font-weight:500;color:var(--label-3)">· ${state.setupCrops.length} selected</span></div>
    <div class="crop-grid">${['potato', 'tomato', 'carrot', 'onion', 'apple', 'olive', 'orange', 'zucchini', 'mint', 'strawberry', 'pepper', 'eggs'].map(id => `
      <button class="crop-pick ${state.setupCrops.includes(id) ? 'on' : ''}" data-act="setupCrop" data-v="${id}"><span class="tick">${icon('check', 13)}</span><span class="emo">${CROPS[id].emoji}</span>${CROPS[id].name}</button>`).join('')}
    </div>`,
  footer: cta(`<button class="btn btn-primary" ${state.setupCrops.length ? '' : 'disabled'} data-act="finishSetup">Finish — ${state.setupCrops.length} crop${state.setupCrops.length === 1 ? '' : 's'}</button>`),
  contentCls: 'no-tab',
}));

/* ---------------- Farmer ---------------- */

def('farmerHome', { flow: 'farmer', title: 'Farmer home', role: 'farmer',
  desc: 'Everything a farmer needs at a glance: predicted yield for the season, demand already coming in from pre-orders and requests, and price outlook for their crops.',
  reqs: ['FRx3', 'FRx4', 'FRx16', 'FRx23', 'UN13', 'UN14'] }, () => {
  const crops = FIELDS.slice(0, 3);
  return {
    nav: nav({ title: 'Home', right: `<button class="nav-circle" data-tab="requests" aria-label="Notifications">${icon('bell', 20)}${state.newRequests ? '<span style="position:absolute;top:7px;right:8px;width:9px;height:9px;border-radius:50%;background:var(--red);box-shadow:0 0 0 2px #fff"></span>' : ''}</button>` }),
    body: `
      <div class="greeting"><div><div class="hi">Wednesday, Nov 25</div><div class="name">Salam, Youssef</div></div>${avatar('Youssef Benali', 46)}</div>
      <button class="hero" style="display:block;width:100%;text-align:left" data-go="yieldDetail" ${P({ crop: 'potato' })}>
        <div class="eyebrow">${icon('sparkles', 15)}Predicted harvest · Winter 2027</div>
        <div class="big">92–110 <small>tonnes</small></div>
        <div class="meta">3 crops · 4.0 ha · Fès-Meknès · Jan – Apr 2027</div>
        <div style="margin-top:12px">${crops.map(fl => `<div class="hero-crop"><span style="font-size:20px">${CROPS[fl.crop].emoji}</span><span class="nm">${CROPS[fl.crop].name}</span><div class="grow">${rangeBar(fl.yield[0], fl.yield[1], 0, 60)}</div><span class="vl">${fl.yield[0]}–${fl.yield[1]} t</span></div>`).join('')}</div>
      </button>
      ${sectionH('This week')}
      <div class="tiles">
        <button class="tile" data-go="preorders"><div class="ti" style="background:var(--brand-soft);color:var(--brand)">${icon('calendar', 19)}</div><div class="tv">2.1 t</div><div class="tl">pre-ordered for Nov 30 – Dec 6</div></button>
        <button class="tile" data-tab="requests"><div class="ti" style="background:var(--sky-soft);color:var(--sky)">${icon('inbox', 19)}</div><div class="tv">${state.newRequests} new</div><div class="tl">buyer requests for your crops</div></button>
      </div>
      ${sectionH('Buyers want your crops', 'See all', 'data-tab="requests"')}
      <button class="card tap req-card" data-go="requestDetail">
        <div class="req-top">${avatar('Restaurant Dar Atlas', 38)}<div class="grow"><div class="who">Restaurant Dar Atlas ${verifiedIcon(15)}</div><div class="when">Ifrane · 17 km · 12 min ago</div></div><span class="new-dot"></span></div>
        <div class="req-body">${cropTile('potato', 40)}<div class="grow"><div class="rq">800 kg potatoes</div><div class="rs">Dec 15 – 31 · pays on delivery</div></div><span class="btn btn-primary btn-sm" style="pointer-events:none">Offer</span></div>
      </button>
      ${sectionH('Price outlook', regionName())}
      <div class="hscroll">${['potato', 'carrot', 'onion', 'apple'].map(id => { const c = CROPS[id]; return `
        <button class="price-card press" data-go="yieldDetail" ${P({ crop: id })}>
          <div class="hstack" style="justify-content:space-between">${cropTile(id, 34)}<span class="trend ${c.trend >= 0 ? 'up' : 'down'}">${c.trend >= 0 ? '▲' : '▼'} ${Math.abs(c.trend)}%</span></div>
          <div class="pn">${c.name}</div><div class="pr">${fmt.range(c.price[0], c.price[1])}</div><div class="pu">MAD/kg · next 3 months</div>
          <div class="mt8">${spark(sparkFor(id), 120, 30, c.trend >= 0 ? 'var(--brand)' : 'var(--terra)')}</div>
        </button>`; }).join('')}
      </div>
      ${sectionH('Quick actions')}
      <div class="list">
        <button class="row ico" data-go="addCrop"><div class="row-icon" style="background:var(--brand)">${icon('sprout', 18)}</div><div class="grow"><div class="t">Add crop or land</div></div><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico" data-go="addProduct"><div class="row-icon" style="background:var(--saffron)">${icon('tag', 18)}</div><div class="grow"><div class="t">List a product for sale</div></div><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico" data-go="accuracy" ${P({ crop: 'potato' })}><div class="row-icon" style="background:var(--sky)">${icon('target', 18)}</div><div class="grow"><div class="t">How accurate are predictions?</div></div><span class="chev">${icon('chevR', 20)}</span></button>
      </div>`,
    tab: tabbar('farmer', 'farmerHome'),
  };
});

def('yieldDetail', { flow: 'farmer', title: 'Yield prediction', parent: 'farmerHome', role: 'farmer', params: { crop: 'potato' },
  desc: 'The predicted yield for each crop before the season, with its period and region, expected income from the price forecast, the factors behind it, and last season’s accuracy.',
  reqs: ['FRx3', 'FRx4', 'FRx6', 'NFRx6', 'UN13', 'UN8'] }, ({ crop = 'potato' }) => {
  const fl = FIELDS.find(x => x.crop === crop) || FIELDS[0];
  const c = CROPS[fl.crop];
  const exp = Math.round((fl.yield[0] + fl.yield[1]) / 2);
  const inc = [fl.yield[0] * 1000 * c.price[0], fl.yield[1] * 1000 * c.price[1]];
  return {
    nav: nav({ title: c.name, back: 'Home' }),
    body: `
      <div class="chips" style="margin-bottom:16px">${FIELDS.map(x => `<button class="chip ${x.crop === fl.crop ? 'on' : ''}" data-act="replaceParams" ${P({ crop: x.crop })}><span class="emo">${CROPS[x.crop].emoji}</span>${CROPS[x.crop].name}</button>`).join('')}</div>
      <div class="crop-hero">${cropTile(fl.crop, 60)}<div><h1>${c.name}</h1><div class="muted" style="font-size:14px">${fl.name} · ${fl.ha} ha · ${fl.irrigation}</div></div></div>
      <div class="card">
        <span class="pill green">${icon('sparkles', 13)}Predicted yield</span>
        <div class="big-price mt12">${fl.yield[0]}–${fl.yield[1]} <small>tonnes</small></div>
        <div class="muted" style="font-size:14px;margin-top:2px">Most likely <b style="color:var(--label)">${exp} t</b> · harvest ${fl.harvest} · Fès-Meknès</div>
        <div class="mt16">${rangeBar(fl.yield[0], fl.yield[1], fl.yield[0] * 0.7, fl.yield[1] * 1.2, exp)}</div>
        <div class="hstack mt8" style="justify-content:space-between"><span class="tiny">Low</span><span class="tiny">High</span></div>
        <div class="divider"></div>
        <div class="kv"><span class="k">Predicted price</span><span class="v">${fmt.range(c.price[0], c.price[1])} MAD/kg</span></div>
        <div class="kv"><span class="k">Expected income</span><span class="v">${fmt.n(inc[0] / 1000, 0)}k – ${fmt.n(inc[1] / 1000, 0)}k MAD</span></div>
        <div class="kv"><span class="k">Growth</span><span class="v">${Math.round(fl.progress * 100)}% to harvest</span></div>
      </div>
      ${sectionH('What shapes this prediction')}
      <div class="card" style="padding:6px 16px">
        <div class="factor"><div class="fi" style="background:var(--sky-soft);color:var(--sky)">${icon('rain', 20)}</div><div class="grow"><div class="ft">Good autumn rain</div><div class="fs">142 mm since Sep · 12% above normal</div></div><span class="pill green">+6%</span></div>
        <div class="factor"><div class="fi" style="background:var(--brand-soft);color:var(--brand)">${icon('drop', 20)}</div><div class="grow"><div class="ft">Drip irrigation</div><div class="fs">Steady water through dry spells</div></div><span class="pill green">+4%</span></div>
        <div class="factor"><div class="fi" style="background:var(--terra-soft);color:var(--terra)">${icon('sun', 20)}</div><div class="grow"><div class="ft">Frost risk in January</div><div class="fs">Azrou is at 1,250 m altitude</div></div><span class="pill terra">−5%</span></div>
      </div>
      ${sectionH('Last season')}
      <div class="card hstack" style="gap:14px">
        ${ring(1, 54, 6, 'var(--brand)', icon('check', 22))}
        <div class="grow"><div style="font-weight:650">Predicted 41–49 t · harvested 47 t</div><div class="muted" style="font-size:13.5px;margin-top:2px">The real yield landed inside the range.</div></div>
      </div>
      ${sectionH('Demand already in')}
      <div class="tiles">
        <button class="tile" data-go="preorders"><div class="tv">1.3 t</div><div class="tl">pre-ordered for next week</div></button>
        <button class="tile" data-tab="requests"><div class="tv">2.3 t</div><div class="tl">in open buyer requests</div></button>
      </div>`,
    footer: cta(`<div class="btn-row"><button class="btn btn-secondary" data-go="addCrop" ${P({ edit: fl.id })}>${icon('edit', 18)}Update land</button><button class="btn btn-primary" data-tab="requests">See requests</button></div>`),
    contentCls: 'no-tab',
  };
});

def('myCrops', { flow: 'farmer', title: 'My crops & land', role: 'farmer',
  desc: 'Farmers add and update their crops and planted land. Each field shows its area, planting date, growth progress, and expected yield.',
  reqs: ['FRx7', 'FRx3', 'UN13', 'UN16'] }, () => ({
  nav: nav({ title: 'My farm', right: `<button class="nav-circle" data-go="addCrop" aria-label="Add crop">${icon('plus', 20)}</button>` }),
  body: `
    <h1 class="large-title">My farm</h1>
    <div style="margin:6px 0 16px">${seg([['crops', 'Crops & land'], ['products', 'Products for sale']], 'crops', 'farmTab', 'lg')}</div>
    <div class="tiles" style="grid-template-columns:repeat(3,1fr);gap:10px">
      <div class="tile" style="padding:12px"><div class="tv" style="font-size:22px">4</div><div class="tl">crops</div></div>
      <div class="tile" style="padding:12px"><div class="tv" style="font-size:22px">7.5</div><div class="tl">hectares</div></div>
      <div class="tile" style="padding:12px"><div class="tv" style="font-size:22px">144 t</div><div class="tl">expected</div></div>
    </div>
    <div class="overline">Fields</div>
    ${FIELDS.map(fl => { const c = CROPS[fl.crop]; return `
      <button class="card tap" style="display:block;width:100%;text-align:left" data-go="addCrop" ${P({ edit: fl.id })}>
        <div class="hstack" style="gap:12px">${cropTile(fl.crop, 48)}
          <div class="grow"><div style="font-size:17px;font-weight:650;letter-spacing:-.01em">${c.name}</div><div class="muted" style="font-size:13.5px">${fl.name} · ${fl.ha} ha · planted ${fl.planted}</div></div>
          <span style="color:var(--label-3)">${icon('chevR', 20)}</span></div>
        <div class="mt12"><div class="hstack" style="justify-content:space-between;font-size:13px;margin-bottom:6px"><span class="muted">Harvest ${fl.harvest}</span><b class="num">${fl.yield[0]}–${fl.yield[1]} t</b></div>
        <div class="meter"><i style="width:${Math.max(4, fl.progress * 100)}%"></i></div></div>
      </button>`; }).join('')}
    <button class="card tap mt12" style="width:100%;border:1.5px dashed rgba(18,26,21,.18);box-shadow:none;background:transparent;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--brand);font-weight:600;height:60px" data-go="addCrop">${icon('plus', 20)}Add crop or field</button>`,
  tab: tabbar('farmer', 'myCrops'),
}));

def('addCrop', { flow: 'farmer', title: 'Add / edit crop', parent: 'myCrops', role: 'farmer',
  desc: 'A short form to add a crop and its planted land. Steppers and chips mean almost no typing. Saving updates the yield prediction.',
  reqs: ['FRx7', 'FRx3', 'NFRx1'] }, ({ edit }) => {
  const fl = FIELDS.find(f => f.id === edit);
  const a = state.addCrop;
  const crop = fl && !a.touched ? fl.crop : a.crop;
  const ha = fl && !a.touched ? fl.ha : a.ha;
  return {
    nav: nav({ title: fl ? 'Edit crop' : 'Add crop', back: 'Back', inline: true }),
    body: `
      <div class="flabel" style="margin-top:6px">Crop</div>
      <div class="chips">${['potato', 'carrot', 'onion', 'apple', 'tomato', 'olive', 'zucchini', 'mint'].map(id => `<button class="chip lg ${id === crop ? 'on' : ''}" data-act="acCrop" data-v="${id}"><span class="emo">${CROPS[id].emoji}</span>${CROPS[id].name}</button>`).join('')}</div>
      <div class="field mt16"><label>Field name</label><input class="input" value="${fl ? fl.name : 'East plot'}"></div>
      <div class="flabel">Planted area</div>
      <div class="card hstack" style="justify-content:space-between;padding:12px 12px 12px 16px">
        <div><div class="num" style="font-size:22px;font-weight:700;letter-spacing:-.02em">${fmt.n(ha, 1)} ha</div><div class="tiny">≈ ${fmt.n(ha * 10000)} m²</div></div>
        <div class="stepper"><button data-act="acHa" data-v="-0.5" aria-label="Less">${icon('minus', 18)}</button><span class="val">${fmt.n(ha, 1)}</span><button data-act="acHa" data-v="0.5" aria-label="More">${icon('plus', 18)}</button></div>
      </div>
      <div class="list mt16">
        <button class="row ico"><div class="row-icon" style="background:var(--brand)">${icon('calendar', 18)}</div><div class="grow"><div class="t">Planting date</div></div><span class="v">${fl ? fl.planted : 'Nov 25, 2026'}</span><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico"><div class="row-icon" style="background:var(--saffron)">${icon('clock', 18)}</div><div class="grow"><div class="t">Expected harvest</div></div><span class="v">${fl ? fl.harvest.split(',')[0] : 'Mar – Apr'}</span><span class="chev">${icon('chevR', 20)}</span></button>
      </div>
      <div class="flabel mt16">Watering</div>
      ${seg([['Rain-fed', 'Rain-fed'], ['Drip', 'Drip'], ['Sprinkler', 'Sprinkler']], a.irrigation, 'acIrr', 'lg')}
      <div class="flabel mt16">Growing methods <span style="font-weight:500;color:var(--label-3)">· shown on your farm profile</span></div>
      <div class="chips wrap">${['Low pesticide', 'Crop rotation', 'Compost', 'Greenhouse', 'Hand-harvested'].map(m => `<button class="chip green ${a.methods.includes(m) ? 'on' : ''}" data-act="acMethod" data-v="${m}">${m}</button>`).join('')}</div>
      <div class="note mt16">${icon('sparkles', 18)}<div>Your yield prediction updates as soon as you save. Prices and yields always show their period and region.</div></div>
      ${fl ? `<button class="btn btn-plain mt8" style="color:var(--red)">${icon('trash', 18)}Remove this field</button>` : ''}`,
    footer: cta(`<button class="btn btn-primary" data-act="saveCrop">${fl ? 'Save changes' : 'Save crop'}</button>`),
    contentCls: 'no-tab',
  };
});

const PRODUCTS = [
  { id: 'p1', cat: 'veg', crop: 'potato', name: 'Potatoes', price: '4.50 MAD/kg', stock: '2.4 t available' },
  { id: 'p2', cat: 'veg', crop: 'carrot', name: 'Carrots', price: '3.90 MAD/kg', stock: '800 kg available' },
  { id: 'p3', cat: 'veg', crop: 'onion', name: 'Red onions', price: '3.40 MAD/kg', stock: '600 kg available' },
  { id: 'p4', cat: 'egg', emoji: '🥚', bg: '#F6EFE2', name: 'Free-range eggs', price: '42 MAD/tray', stock: '60 trays of 30' },
  { id: 'p5', cat: 'fert', emoji: '🪴', bg: '#EDE5DA', name: 'Composted manure', price: '1.20 MAD/kg', stock: '3 t available' },
  { id: 'p6', cat: 'spray', emoji: '🧴', bg: '#E2EEE6', name: 'Neem natural spray', price: '65 MAD/L', stock: '40 L available' },
];
def('myProducts', { flow: 'farmer', title: 'My products', role: 'farmer',
  desc: 'Farmers list vegetables, eggs, fertilizers, and natural sprays, each with a price and quantity, and manage them all from the phone. The bio label only appears with a valid certificate.',
  reqs: ['FRx8', 'NFRx8', 'UN16'] }, () => {
  const items = PRODUCTS.filter(p => state.productCat === 'all' || p.cat === state.productCat);
  return {
    nav: nav({ title: 'My farm', right: `<button class="nav-circle" data-go="addProduct" aria-label="Add product">${icon('plus', 20)}</button>` }),
    body: `
      <h1 class="large-title">My farm</h1>
      <div style="margin:6px 0 16px">${seg([['crops', 'Crops & land'], ['products', 'Products for sale']], 'products', 'farmTab', 'lg')}</div>
      <div class="chips">${[['all', 'All', ''], ['veg', 'Vegetables', '🥕'], ['egg', 'Eggs', '🥚'], ['fert', 'Fertilizers', '🪴'], ['spray', 'Natural sprays', '🧴']].map(([v, l, e]) => `<button class="chip ${state.productCat === v ? 'on' : ''}" data-act="productCat" data-v="${v}">${e ? `<span class="emo">${e}</span>` : ''}${l}</button>`).join('')}</div>
      <div class="list mt16">${items.map(p => `
        <div class="prod">
          ${p.crop ? cropTile(p.crop, 48) : `<span class="crop" style="width:48px;height:48px;border-radius:14px;background:${p.bg};font-size:26px">${p.emoji}</span>`}
          <div class="grow"><div class="pn">${p.name}</div><div class="ps">${p.price} · ${p.stock}</div></div>
          <button class="switch ${state.listed[p.id] ? 'on' : ''}" data-act="toggleListed" data-v="${p.id}" aria-label="Listed"></button>
        </div>`).join('')}
      </div>
      <p class="foot">Switched-off products stay saved but are hidden from buyers.</p>
      <div class="note gold mt16">${icon('leaf', 18)}<div><b>Want the BIO label?</b> Upload a valid organic certificate. Our team checks it within 48 hours.</div></div>`,
    tab: tabbar('farmer', 'myProducts'),
  };
});

def('addProduct', { flow: 'farmer', title: 'List a product', parent: 'myProducts', role: 'farmer',
  desc: 'List a product in four fields: category, name, price, and quantity. A live preview shows exactly what buyers will see. The BIO label is locked without a certificate.',
  reqs: ['FRx8', 'NFRx8', 'NFRx6', 'UN16'] }, () => {
  const a = state.addProduct;
  const unit = { veg: 'kg', egg: 'tray', fert: 'kg', spray: 'L' }[a.cat];
  const name = { veg: 'Carrots', egg: 'Free-range eggs', fert: 'Composted manure', spray: 'Neem natural spray' }[a.cat];
  const emo = { veg: '🥕', egg: '🥚', fert: '🪴', spray: '🧴' }[a.cat];
  const price = { veg: '3.90', egg: '42.00', fert: '1.20', spray: '65.00' }[a.cat];
  return {
    nav: nav({ title: 'New product', back: 'Back', inline: true }),
    body: `
      <div class="flabel" style="margin-top:6px">Category</div>
      <div class="cat-grid">${[['veg', '🥕', 'Vegetables'], ['egg', '🥚', 'Eggs'], ['fert', '🪴', 'Fertilizer'], ['spray', '🧴', 'Natural spray']].map(([v, e, l]) => `<button class="cat ${a.cat === v ? 'on' : ''}" data-act="apCat" data-v="${v}"><span class="emo">${e}</span>${l}</button>`).join('')}</div>
      <div class="field mt16"><label>Product name</label><input class="input" value="${name}"></div>
      <div class="hstack" style="gap:10px;align-items:flex-start">
        <div class="field grow"><label>Price</label><div class="input-wrap"><input inputmode="decimal" value="${price}"><span class="unit">MAD/${unit}</span></div></div>
        <div class="field grow"><label>Available</label><div class="input-wrap"><input inputmode="numeric" value="${a.cat === 'egg' ? 60 : a.cat === 'spray' ? 40 : 800}"><span class="unit">${unit}</span></div></div>
      </div>
      <div class="flabel">Photo</div>
      <button class="upload" style="width:100%">${icon('camera', 26)}<span>Take or add a photo</span></button>
      <div class="list mt16">
        <div class="row ico" style="opacity:.75"><div class="row-icon" style="background:#7FA34A">${icon('leaf', 18)}</div><div class="grow"><div class="t">BIO label</div><div class="s">Needs a valid organic certificate</div></div>${icon('lock', 18)}</div>
        <button class="row ico"><div class="row-icon" style="background:var(--sky)">${icon('doc', 18)}</div><div class="grow"><div class="t" style="color:var(--brand)">Upload certificate</div></div><span class="chev">${icon('chevR', 20)}</span></button>
      </div>
      <div class="overline">Preview — how buyers see it</div>
      <div class="card hstack" style="gap:12px">
        <span class="crop" style="width:52px;height:52px;border-radius:15px;background:var(--saffron-soft);font-size:28px">${emo}</span>
        <div class="grow"><div style="font-weight:650">${name}</div><div class="muted" style="font-size:13px">Ferme Azrou Verte · Azrou ${verifiedIcon(13)}</div></div>
        <div style="text-align:right"><div class="num" style="font-weight:700">${price}</div><div class="tiny">MAD/${unit}</div></div>
      </div>`,
    footer: cta(`<button class="btn btn-primary" data-act="saveProduct">List product</button>`),
    contentCls: 'no-tab',
  };
});

const REQS = [
  { id: 'r1', buyer: 'daratlas', crop: 'potato', qty: 800, period: 'Dec 15 – 31', when: '12 min ago', isNew: true },
  { id: 'r2', buyer: 'baraka', crop: 'carrot', qty: 1500, period: 'Jan 5 – 20, 2027', when: '2 h ago', isNew: true },
  { id: 'r3', buyer: 'cedres', crop: 'apple', qty: 600, period: 'Dec 1 – 10', when: 'Yesterday', isNew: true },
  { id: 'r4', buyer: 'lycee', crop: 'onion', qty: 300, period: 'Dec 7 – 11', when: 'Mon', isNew: false, offered: true },
];
def('requests', { flow: 'farmer', title: 'Buyer requests', role: 'farmer',
  desc: 'Farmers are notified when a buyer asks for one of their crops, and see the request details at a glance. Knowing demand early helps them plan the harvest.',
  reqs: ['FRx16', 'FRx13', 'UN14', 'UN6'] }, () => {
  const list = REQS.filter(r => state.reqTab === 'all' || (state.reqTab === 'new' ? r.isNew && !state.offerSent.includes(r.id) : (r.offered || state.offerSent.includes(r.id))));
  return {
    nav: nav({ title: 'Requests', right: `<button class="nav-circle" aria-label="Filter">${icon('sliders', 19)}</button>` }),
    body: `
      <h1 class="large-title">Requests</h1>
      <p class="lede">Buyers looking for crops you grow.</p>
      ${seg([['new', `New${state.newRequests ? ` (${state.newRequests})` : ''}`], ['offered', 'Offered'], ['all', 'All']], state.reqTab, 'reqTab', 'lg')}
      <div class="mt16"></div>
      ${list.length ? list.map(r => { const b = BUYERS[r.buyer]; const sent = r.offered || state.offerSent.includes(r.id); return `
        <button class="card tap req-card" data-go="requestDetail" ${P({ id: r.id })}>
          <div class="req-top">${avatar(b.name, 38)}<div class="grow"><div class="who">${b.name} ${b.verified ? verifiedIcon(15) : ''}</div><div class="when">${b.city} · ${b.km} km · ${r.when}</div></div>${sent ? `<span class="pill green">${icon('check', 12)}Offer sent</span>` : r.isNew ? '<span class="new-dot"></span>' : ''}</div>
          <div class="req-body">${cropTile(r.crop, 40)}<div class="grow"><div class="rq">${fmt.qty(r.qty)} ${CROPS[r.crop].name.toLowerCase()}</div><div class="rs">${r.period}</div></div><span style="color:var(--label-3)">${icon('chevR', 20)}</span></div>
        </button>`; }).join('') : `<div class="empty"><div class="emo">📭</div><div style="font-weight:600;color:var(--label);margin-top:8px">All caught up</div><div style="font-size:14px;margin-top:4px">New requests for your crops will appear here.</div></div>`}`,
    tab: tabbar('farmer', 'requests'),
  };
});

def('requestDetail', { flow: 'farmer', title: 'Request detail', parent: 'requests', role: 'farmer', params: { id: 'r1' },
  desc: 'Full request details (crop, quantity, period, delivery place, and payment preference) next to the farmer’s own predicted supply. The buyer’s profile and ratings are one tap away.',
  reqs: ['FRx16', 'FRx14', 'FRx13', 'UN7', 'UN14'] }, ({ id = 'r1' }) => {
  const r = REQS.find(x => x.id === id) || REQS[0]; const b = BUYERS[r.buyer]; const c = CROPS[r.crop];
  const sent = r.offered || state.offerSent.includes(r.id);
  return {
    nav: nav({ title: 'Request', back: 'Requests', inline: true }),
    body: `
      <button class="card tap hstack" style="width:100%;text-align:left;gap:12px;margin-top:6px" data-go="buyerProfile" ${P({ id: r.buyer })}>
        ${avatar(b.name, 48)}
        <div class="grow"><div style="font-weight:650;font-size:16.5px;display:flex;gap:5px;align-items:center">${b.name} ${b.verified ? verifiedIcon(16) : ''}</div>
        <div class="hstack" style="gap:6px;margin-top:2px;font-size:13.5px">${stars(b.rating, 13)}<b class="num">${b.rating}</b><span class="muted">· ${b.deals} deals · ${b.onTime}% paid on time</span></div></div>
        <span style="color:var(--label-3)">${icon('chevR', 20)}</span>
      </button>
      <div class="card" style="text-align:center;padding:22px 16px">
        ${cropTile(r.crop, 72, 22)}
        <div class="bigval mt12">${fmt.qty(r.qty)}</div>
        <div style="font-size:17px;font-weight:600">${c.name}</div>
        <div class="muted" style="font-size:14px;margin-top:2px">Requested ${r.when}</div>
      </div>
      <div class="list mt12">
        <div class="row ico"><div class="row-icon" style="background:var(--brand)">${icon('calendar', 18)}</div><div class="grow"><div class="s">Needed</div><div class="t">${r.period}</div></div></div>
        <div class="row ico"><div class="row-icon" style="background:var(--terra)">${icon('pin', 18)}</div><div class="grow"><div class="s">Deliver to</div><div class="t">${b.city} · ${b.km} km from you</div></div></div>
        <div class="row ico"><div class="row-icon" style="background:var(--saffron)">${icon('cash', 18)}</div><div class="grow"><div class="s">Payment</div><div class="t">Prefers pay on delivery</div></div></div>
      </div>
      <div class="card mt12"><div class="hstack" style="gap:8px;margin-bottom:6px">${icon('message', 17)}<b style="font-size:14px">Note from buyer</b></div>
        <div style="font-size:15px;line-height:21px;color:var(--label-2)">“Medium-size ${c.name.toLowerCase()}, washed, in 25 kg bags please. Weekly deliveries welcome if quality is good.”</div></div>
      <div class="note mt12">${icon('checkCircle', 18)}<div><b>You can supply this.</b> Predicted harvest 46–54 t (Feb – Mar) and 2.4 t in stock now.</div></div>`,
    footer: cta(sent
      ? `<button class="btn btn-secondary" disabled>${icon('check', 18)}Offer sent — waiting for buyer</button>`
      : `<div class="btn-row"><button class="btn btn-tinted" style="flex:.6" data-act="declineReq">Decline</button><button class="btn btn-primary" data-go="makeOffer" ${P({ id: r.id })}>Make an offer</button></div>`),
    contentCls: 'no-tab',
  };
});

def('buyerProfile', { flow: 'farmer', title: 'Buyer profile', parent: 'requestDetail', role: 'farmer', params: { id: 'daratlas' },
  desc: 'Buyer profiles show the Verified badge given by an administrator, overall rating, payment reliability, and comments from farmers. This helps both sides trust each other.',
  reqs: ['FRx14', 'FRx13', 'FRx25', 'UN7'] }, ({ id = 'daratlas' }) => {
  const b = BUYERS[id];
  return {
    nav: nav({ title: b.name, back: 'Request' }),
    body: `
      <div style="text-align:center;padding:4px 0 6px">
        ${avatar(b.name, 84)}
        <h1 style="font-size:26px;font-weight:750;letter-spacing:-.02em;margin:12px 0 2px">${b.name}</h1>
        <div class="muted" style="font-size:15px">${b.type} · ${b.city}</div>
        <div class="mt8">${b.verified ? `<span class="pill blue">${icon('badge', 13)}Verified by Atlas Harvest · Oct 2025</span>` : '<span class="pill gray">Verification pending</span>'}</div>
      </div>
      <div class="card mt16 stat-row">
        <div><div class="sv">${b.rating}</div><div class="sk">rating</div></div>
        <div><div class="sv">${b.deals}</div><div class="sk">deals</div></div>
        <div><div class="sv">${b.onTime}%</div><div class="sk">paid on time</div></div>
        <div><div class="sv">${b.since}</div><div class="sk">member since</div></div>
      </div>
      ${sectionH('Ratings from farmers')}
      <div class="card hstack" style="gap:18px">
        <div style="text-align:center"><div style="font-size:44px;font-weight:750;letter-spacing:-.03em;line-height:1">${b.rating}</div><div class="mt8">${stars(b.rating, 13)}</div><div class="tiny mt8">${b.reviews} ratings</div></div>
        <div class="bars grow">${[[5, 86], [4, 10], [3, 3], [2, 1], [1, 0]].map(([s, p]) => `<div class="br"><span style="width:8px">${s}</span><div class="meter"><i style="width:${p}%"></i></div></div>`).join('')}</div>
      </div>
      <div class="chips wrap mt12"><span class="pill green">Pays on time · 31</span><span class="pill green">Clear orders · 24</span><span class="pill green">Friendly · 19</span></div>
      <div class="card mt12" style="padding:2px 16px">
        ${[['Hassan Amrani', 5, 'Nov 12', 'Paid in cash the same day. Very clear about sizes and bags. Will work with them again.'], ['Omar Tazi', 5, 'Oct 30', 'Regular weekly orders all summer, always on time.'], ['Fatima Zahra Idrissi', 4, 'Oct 2', 'Good buyer. Asked to change the delivery day once, but told us early.']].map(([n, s, d, t]) => `
          <div class="review"><div class="rh">${avatar(n, 34)}<div class="grow"><div class="rn">${n}</div><div class="rd">${d} · completed deal</div></div>${stars(s, 12)}</div><p>${t}</p></div>`).join('')}
      </div>`,
    contentCls: 'no-tab',
  };
});

def('makeOffer', { flow: 'farmer', title: 'Make an offer', parent: 'requestDetail', role: 'farmer', params: { id: 'r1' },
  desc: 'Farmers offer all or part of a crop on their own terms: their price, delivery date, and payment terms, including pay on delivery. The total updates as they adjust.',
  reqs: ['FRx17', 'NFRx6', 'UN15'] }, ({ id = 'r1' }) => {
  const r = REQS.find(x => x.id === id) || REQS[0]; const c = CROPS[r.crop]; const o = state.offer;
  const qty = o.mode === 'all' ? r.qty : o.qty;
  const pct = ((o.qty - 100) / (r.qty - 100)) * 100;
  return {
    nav: nav({ title: 'Your offer', back: 'Request', inline: true }),
    body: `
      <div class="card hstack" style="gap:12px;margin-top:6px">${cropTile(r.crop, 44)}<div class="grow"><div style="font-weight:600">${BUYERS[r.buyer].name}</div><div class="muted" style="font-size:13.5px">wants ${fmt.qty(r.qty)} ${c.name.toLowerCase()} · ${r.period}</div></div></div>
      <div class="overline">How much can you offer?</div>
      ${seg([['all', `All ${fmt.qty(r.qty)}`], ['part', 'Part of it']], o.mode, 'offerMode', 'lg')}
      ${o.mode === 'part' ? `<div class="card mt12"><div class="bigval" data-bind="offerQty">${fmt.n(o.qty)} <small>kg</small></div>
        <input type="range" class="range mt12" min="100" max="${r.qty}" step="50" value="${o.qty}" style="--pct:${pct}%" data-input="offerQty" aria-label="Quantity">
        <div class="hstack" style="justify-content:space-between"><span class="tiny">100 kg</span><span class="tiny">${fmt.qty(r.qty)}</span></div></div>` : ''}
      <div class="overline">Your price</div>
      <div class="card">
        <div class="sec-row"><div><div class="num" style="font-size:28px;font-weight:750;letter-spacing:-.025em" data-bind="offerPrice">${fmt.n(o.price, 2)}</div><div class="tiny">MAD per kg</div></div>
        <div class="stepper"><button data-act="offerPrice" data-v="-0.1" aria-label="Lower">${icon('minus', 18)}</button><button data-act="offerPrice" data-v="0.1" aria-label="Higher">${icon('plus', 18)}</button></div></div>
        <div class="mt12">${rangeBar(c.price[0], c.price[1], c.price[0] - 1, c.price[1] + 1, o.price)}</div>
        <div class="hstack mt8" style="justify-content:space-between;font-size:12.5px"><span class="muted">Predicted ${fmt.range(c.price[0], c.price[1])}</span><span class="muted">Market today ${fmt.n(c.last, 2)}</span></div>
      </div>
      <div class="overline">Delivery date</div>
      <div class="days">${OFFER_DAYS.map((d, i) => `<button class="day ${o.day === i ? 'on' : ''}" data-act="offerDay" data-v="${i}"><span class="dw">${d[0]}</span><span class="dn">${d[1]}</span><span class="dm">${d[2]}</span></button>`).join('')}</div>
      <div class="overline">Payment terms</div>
      <div class="list">${PAY_TERMS.map(([v, t, s, ic]) => `<button class="row ${o.pay === v ? 'on' : ''}" data-act="offerPay" data-v="${v}"><div class="grow"><div class="t" style="font-size:16px;font-weight:600">${t}</div><div class="s">${s}</div></div><span class="radio ${o.pay === v ? 'on' : ''}"></span></button>`).join('')}</div>`,
    footer: cta(`<button class="btn btn-primary" data-go="offerReview" ${P({ id: r.id })}>Review offer</button>`,
      `<div class="cta-meta"><span>${fmt.qty(qty)} × ${fmt.n(o.price, 2)} MAD</span><b data-bind="offerTotal">${fmt.mad(qty * o.price, 0)}</b></div>`),
    contentCls: 'no-tab',
  };
});

def('offerReview', { flow: 'farmer', title: 'Offer summary', parent: 'makeOffer', role: 'farmer', params: { id: 'r1' },
  desc: 'One clear summary of farm, crop, quantity, price, date, and payment terms before the offer is sent. Nothing is sent without this confirmation.',
  reqs: ['FRx21', 'FRx17', 'UN12'] }, ({ id = 'r1' }) => {
  const r = REQS.find(x => x.id === id) || REQS[0]; const c = CROPS[r.crop]; const o = state.offer; const b = BUYERS[r.buyer];
  const qty = o.mode === 'all' ? r.qty : o.qty;
  const d = OFFER_DAYS[o.day];
  return {
    nav: nav({ title: 'Review offer', back: 'Edit', inline: true }),
    body: `
      <div style="text-align:center;padding:10px 0 18px">${cropTile(r.crop, 64, 20)}<h1 style="font-size:24px;font-weight:750;letter-spacing:-.02em;margin:12px 0 2px">Check your offer</h1><div class="muted">The buyer sees exactly this.</div></div>
      ${summaryCard([
        ['From', 'Ferme Azrou Verte'],
        ['To', b.name],
        ['Crop', c.name],
        ['Quantity', `${fmt.qty(qty)}${o.mode === 'part' ? ` <span class="tiny">of ${fmt.qty(r.qty)}</span>` : ''}`],
        ['Price', `${fmt.n(o.price, 2)} MAD/kg`],
        ['Delivery', `${d[0]}, ${d[2]} ${d[1]} · ${b.city}`],
        ['Payment', PAY_TERMS.find(p => p[0] === o.pay)[1]],
      ], ['Total', fmt.mad(qty * o.price, 0)])}
      <button class="card tap hstack mt12" style="width:100%;text-align:left;gap:12px" data-act="toggleConfirm">
        <span class="check ${o.confirm ? 'on' : ''}">${o.confirm ? icon('check', 16) : ''}</span>
        <div class="grow" style="font-size:15px;line-height:20px">I can deliver this quantity on this date.</div>
      </button>
      <p class="foot center mt16">The buyer can accept or decline. You’ll get a notification either way.</p>`,
    footer: cta(`<button class="btn btn-primary" ${o.confirm ? '' : 'disabled'} data-act="sendOffer" data-v="${r.id}">${icon('arrowR', 18)}Send offer</button>`),
    contentCls: 'no-tab',
  };
});

def('preorders', { flow: 'farmer', title: 'Pre-orders this week', parent: 'farmerHome', role: 'farmer',
  desc: 'Total pre-ordered quantity of each product for the coming week, broken down by day and by product, with a harvest plan.',
  reqs: ['FRx23', 'UN14'] }, () => ({
  nav: nav({ title: 'Pre-orders', back: 'Home' }),
  body: `
    <h1 class="large-title">Pre-orders</h1>
    <p class="lede">Coming week · Mon, Nov 30 – Sun, Dec 6</p>
    <div class="hero" style="padding:18px 18px 12px">
      <div class="eyebrow">${icon('calendar', 15)}Total pre-ordered</div>
      <div class="big">2.1 <small>tonnes · 11 buyers</small></div>
      <div class="meta">≈ 9,240 MAD expected, paid on delivery</div>
    </div>
    <div class="card mt12">
      <div style="font-weight:650;margin-bottom:6px">By delivery day <span class="tiny">· kg</span></div>
      ${barChart({ values: [420, 180, 510, 260, 390, 300, 40], labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], hi: 2 })}
    </div>
    ${sectionH('By product')}
    <div class="list">${[['potato', 1300, 6, 2400], ['carrot', 420, 3, 800], ['onion', 300, 2, 600]].map(([id, q, n, s]) => `
      <div class="prod">${cropTile(id, 44)}<div class="grow"><div class="pn">${CROPS[id].name}</div><div class="ps">${n} buyers · ${fmt.qty(s)} in stock</div><div class="meter mt8"><i style="width:${(q / s) * 100}%"></i></div></div><div class="pp" style="min-width:64px">${fmt.qty(q)}</div></div>`).join('')}
      <div class="prod"><span class="crop" style="width:44px;height:44px;border-radius:13px;background:#F6EFE2;font-size:24px">🥚</span><div class="grow"><div class="pn">Free-range eggs</div><div class="ps">4 buyers · 60 trays in stock</div><div class="meter mt8"><i style="width:66%"></i></div></div><div class="pp" style="min-width:64px">40 trays</div></div>
    </div>
    <div class="note mt16">${icon('sprout', 18)}<div><b>Harvest plan:</b> pick 1.4 t of potatoes by Tuesday evening to cover Wednesday’s peak with a 5% buffer.</div></div>`,
  contentCls: 'no-tab',
}));

const DEALS = [
  { id: 'd1', buyer: 'daratlas', crop: 'potato', qty: 500, price: 4.6, date: 'Wed, Dec 2', status: 'Deliver Dec 2', tone: 'blue', up: true },
  { id: 'd2', buyer: 'baraka', crop: 'carrot', qty: 300, price: 3.9, date: 'Fri, Nov 27', status: 'Awaiting payment', tone: 'gold', up: true },
  { id: 'd3', buyer: 'lycee', crop: 'onion', qty: 300, price: 3.3, date: 'Nov 18', status: 'Rate buyer', tone: 'green', up: false },
  { id: 'd4', buyer: 'cedres', crop: 'apple', qty: 400, price: 9.2, date: 'Nov 10', status: 'Completed', tone: 'gray', up: false },
];
def('deals', { flow: 'farmer', title: 'Deals', role: 'farmer',
  desc: 'Every confirmed deal is saved in the account, with a clear status: deliver, awaiting payment, or rate the buyer.',
  reqs: ['FRx22', 'FRx24', 'FRx25'] }, () => {
  const list = DEALS.filter(d => (state.dealTab === 'upcoming') === d.up);
  return {
    nav: nav({ title: 'Deals' }),
    body: `
      <h1 class="large-title">Deals</h1>
      <div style="margin:6px 0 16px">${seg([['upcoming', 'Upcoming'], ['done', 'Completed']], state.dealTab, 'dealTab', 'lg')}</div>
      ${state.dealTab === 'upcoming' ? `<div class="card hstack" style="gap:14px;margin-bottom:12px"><div class="grow"><div class="tiny">To deliver this week</div><div style="font-size:22px;font-weight:750;letter-spacing:-.02em">800 kg · 3,470 MAD</div></div>${ring(0.35, 50, 6, 'var(--brand)', '<span style="font-size:12px">1/3</span>')}</div>` : ''}
      ${list.map(d => { const b = BUYERS[d.buyer]; return `
        <button class="card tap" style="display:block;width:100%;text-align:left" data-go="dealDetail" ${P({ id: d.id })}>
          <div class="hstack" style="gap:12px">${cropTile(d.crop, 46)}<div class="grow"><div style="font-weight:650;font-size:16px">${fmt.qty(d.qty)} ${CROPS[d.crop].name.toLowerCase()}</div><div class="muted" style="font-size:13.5px">${b.name} · ${d.date}</div></div><span class="pill ${d.tone}">${d.status}</span></div>
          <div class="hstack mt12" style="justify-content:space-between;padding-top:12px;border-top:.5px solid var(--sep);font-size:14px"><span class="muted">${fmt.n(d.price, 2)} MAD/kg · pay on delivery</span><b class="num">${fmt.mad(d.qty * d.price, 0)}</b></div>
        </button>`; }).join('')}`,
    tab: tabbar('farmer', 'deals'),
  };
});

def('dealDetail', { flow: 'farmer', title: 'Deal — confirm delivery & payment', parent: 'deals', role: 'farmer', params: { id: 'd1' },
  desc: 'A step-by-step timeline. The farmer confirms delivery, then confirms payment (for example cash on delivery), and is then invited to rate the buyer.',
  reqs: ['FRx24', 'FRx21', 'FRx25', 'UN15'] }, ({ id = 'd1' }) => {
  const d = DEALS.find(x => x.id === id) || DEALS[0]; const b = BUYERS[d.buyer]; const s = state.dealStep;
  const total = d.qty * d.price;
  const step = (n, t, sub, action = '') => `<div class="tl-step ${s > n ? 'done' : s === n ? 'cur' : ''}"><div class="tl-dot">${s > n ? icon('check', 15) : n + 1}</div><div class="grow"><div class="tt">${t}</div><div class="ts">${sub}</div>${s === n && action ? `<div class="mt12">${action}</div>` : ''}</div></div>`;
  return {
    nav: nav({ title: 'Deal', back: 'Deals', inline: true, right: `<button class="nav-circle" aria-label="Call">${icon('call', 18)}</button>` }),
    body: `
      <div class="card hstack" style="gap:12px;margin-top:6px">${cropTile(d.crop, 52)}<div class="grow"><div style="font-weight:700;font-size:18px;letter-spacing:-.015em">${fmt.qty(d.qty)} ${CROPS[d.crop].name.toLowerCase()}</div><div class="muted" style="font-size:14px">${b.name} ${verifiedIcon(14)}</div></div><div style="text-align:right"><div class="num" style="font-weight:750;font-size:18px">${fmt.n(total, 0)}</div><div class="tiny">MAD</div></div></div>
      <div class="overline">Progress</div>
      <div class="card timeline">
        ${step(0, 'Offer accepted', 'Tue, Nov 24 · 4.60 MAD/kg')}
        ${step(1, 'Delivery', `${d.date} · ${b.city}`, `<button class="btn btn-primary btn-md" data-act="dealNext">${icon('truck', 18)}Confirm delivered</button>`)}
        ${step(2, 'Payment', `${fmt.mad(total, 0)} · pay on delivery`, `<button class="btn btn-primary btn-md" data-act="dealNext">${icon('cash', 18)}Confirm payment received</button>`)}
        ${step(3, 'Rate the buyer', 'Help other farmers', `<button class="btn btn-secondary btn-md" data-go="rateBuyer" ${P({ id: d.buyer })}>${icon('star', 18)}Rate ${b.name}</button>`)}
      </div>
      ${s >= 4 ? `<div class="note mt12">${icon('checkCircle', 18)}<div><b>Deal complete.</b> Thank you! It’s saved in Completed.</div></div>` : ''}
      <div class="overline">Agreed terms</div>
      ${summaryCard([['Quantity', fmt.qty(d.qty)], ['Price', `${fmt.n(d.price, 2)} MAD/kg`], ['Delivery', `${d.date}, 8 – 11 AM`], ['Address', `${b.name}, ${b.city}`], ['Payment', 'Pay on delivery · cash']])}
      <div class="btn-row mt12"><button class="btn btn-tinted btn-md">${icon('message', 18)}Message</button><button class="btn btn-tinted btn-md">${icon('call', 18)}Call</button></div>`,
    contentCls: 'no-tab',
  };
});

def('rateBuyer', { flow: 'farmer', title: 'Rate buyer', parent: 'dealDetail', role: 'farmer', params: { id: 'daratlas' },
  desc: 'After a completed deal, farmers rate the buyer with stars, quick tags, and an optional comment. These ratings show on buyer profiles.',
  reqs: ['FRx25', 'FRx14', 'UN7'] }, ({ id = 'daratlas' }) => ratingScreen({ who: BUYERS[id].name, sub: '500 kg potatoes · delivered Dec 2', back: 'Deal' }));

/* ---------------- Buyer ---------------- */

def('buyerHome', { flow: 'buyer', title: 'Buyer explore', role: 'buyer',
  desc: 'The buyer home: search, a guided “check availability” tool driven by predictions, crops coming into season with price ranges, and nearby farms ranked fairly.',
  reqs: ['FRx9', 'FRx5', 'FRx4', 'NFRx9', 'UN1', 'UN3'] }, () => ({
  nav: nav({ title: 'Explore', right: `<button class="nav-circle" data-tab="cart" aria-label="Cart">${icon('cart', 19)}</button>` }),
  body: `
    <button class="hstack" style="gap:4px;margin:4px 4px 2px;font-size:14px;color:var(--label-2);font-weight:500" data-sheet="region">${icon('pin', 15)}Restaurant Dar Atlas · Ifrane${icon('chevD', 15)}</button>
    <h1 class="large-title">Find fresh produce</h1>
    <button class="search mt8" data-go="search">${icon('search', 18)}Search crops, farms…</button>
    <button class="hero mt16" style="display:block;width:100%;text-align:left;background:radial-gradient(120% 140% at 100% 0%, #3A8F6A 0%, #1C6B48 45%, #0E4430 100%)" data-sheet="availability">
      <div class="eyebrow">${icon('sparkles', 15)}Predicted availability</div>
      <div style="font-size:22px;font-weight:700;letter-spacing:-.02em;line-height:27px;margin:8px 0 6px">Will I find 800 kg of potatoes in late December?</div>
      <div class="meta" style="font-size:14px">Tell us the crop, period and quantity — we predict who can supply.</div>
      <span class="btn btn-light btn-sm mt12" style="pointer-events:none">Check availability ${icon('arrowR', 16)}</span>
    </button>
    <div class="chips mt16">${[['🥕', 'Vegetables'], ['🍊', 'Fruit'], ['🥚', 'Eggs'], ['🌿', 'Herbs'], ['🫒', 'Olives']].map(([e, l], i) => `<button class="chip ${i === 0 ? 'on' : ''}"><span class="emo">${e}</span>${l}</button>`).join('')}</div>
    ${sectionH('Coming into season')}
    <div class="list">${['potato', 'tomato', 'carrot', 'strawberry'].map(id => cropPriceRow(id, 1, `data-go="cropDetail" ${P({ crop: id })}`)).join('')}</div>
    ${sectionH('Farms near Ifrane', 'Map')}
    <div class="hscroll">${['azrou', 'saiss', 'tadla'].map(fid => { const f = FARMS[fid]; return `
      <button class="near-card press" data-go="farmProfile" ${P({ id: fid })}>
        <div class="cover">${farmArt(f.art)}</div>
        <div class="nb"><div style="font-weight:650;font-size:15.5px;display:flex;gap:5px;align-items:center">${f.name} ${f.verified ? verifiedIcon(14) : ''}</div>
        <div class="muted" style="font-size:13px;margin-top:2px">${f.town} · ${f.km} km</div>
        <div class="hstack mt8" style="gap:6px;font-size:13px">${icon('starF', 13, 'style="color:#E8A317"')}<b>${f.rating}</b><span class="muted">(${f.reviews})</span>${f.bio ? bioTag() : ''}</div></div>
      </button>`; }).join('')}
    </div>
    <p class="foot">${icon('info', 13, 'style="display:inline;vertical-align:-2px"')} Farms are ranked by distance and rating. No farm can pay to appear higher.</p>`,
  tab: tabbar('buyer', 'buyerHome'),
}));

def('search', { flow: 'buyer', title: 'Search crops', parent: 'buyerHome', role: 'buyer',
  desc: 'Search for a crop by name in English, French, or Arabic. Results show the current predicted price range right away.',
  reqs: ['FRx9', 'NFRx2', 'UN1'] }, () => {
  const q = state.searchQ.trim().toLowerCase();
  const ids = Object.keys(CROPS).filter(id => !q || CROPS[id].name.toLowerCase().includes(q) || CROPS[id].ar.includes(q) || id.includes(q));
  return {
    nav: `<header class="nav solid"><div style="display:flex;align-items:center;gap:10px;padding:2px 16px 8px">
      <div class="search" style="flex:1;min-width:0">${icon('search', 18)}<input type="search" placeholder="Crop name — tomato, طماطم…" value="${state.searchQ}" data-input="searchQ" data-autofocus aria-label="Search"></div>
      <button class="nav-btn" style="padding:0;flex-shrink:0" data-back>Cancel</button></div></header>`,
    body: `
      <div style="height:10px"></div>
      ${!q ? `<div class="overline">Recent</div><div class="chips wrap">${['Potatoes', 'Mint', 'Tomatoes bio'].map(t => `<button class="chip">${icon('clock', 15)}${t}</button>`).join('')}</div>
      <div class="overline">Popular this week</div>` : `<div class="overline">${ids.length} result${ids.length === 1 ? '' : 's'}</div>`}
      <div class="list">${ids.map(id => cropPriceRow(id, 1, `data-go="cropDetail" ${P({ crop: id })}`)).join('') || `<div class="empty"><div class="emo">🔍</div>No crop called “${state.searchQ}” yet</div>`}</div>
      <p class="foot center mt16">Results in under 3 seconds, even on 3G.</p>`,
    contentCls: 'no-tab',
  };
});

def('cropDetail', { flow: 'buyer', title: 'Crop detail & availability', parent: 'buyerHome', role: 'buyer', params: { crop: 'potato' },
  desc: 'Crop detail for buyers: the predicted price band and a predicted-availability check. Enter crop, period, and quantity to see how many farms are likely to have it.',
  reqs: ['FRx5', 'FRx4', 'FRx9', 'FRx12', 'UN3', 'UN8'] }, ({ crop = 'potato' }) => {
  const c = CROPS[crop]; const s = priceSeries(crop);
  const farms = Object.keys(FARMS).filter(f => FARMS[f].crops[crop]);
  const totalT = farms.reduce((a, f) => a + FARMS[f].crops[crop][1], 0) / 1000;
  return {
    nav: nav({ title: c.name, back: 'Explore', right: `<button class="nav-circle" aria-label="Save">${icon('heart', 19)}</button>` }),
    body: `
      <div class="crop-hero">${cropTile(crop, 64)}<div><h1>${c.name}</h1><div class="ar">${c.ar} · In season ${c.season}</div></div></div>
      <div class="card">
        <div class="hstack" style="justify-content:space-between"><span class="pill green">${icon('sparkles', 13)}Predicted availability</span><button class="tiny" style="color:var(--brand);font-weight:600" data-sheet="availability">Edit</button></div>
        <button class="hstack mt12" style="gap:8px;flex-wrap:wrap;width:100%" data-sheet="availability">
          <span class="chip">${icon('scale', 15)}${fmt.qty(state.avail.qty)}</span><span class="chip">${icon('calendar', 15)}${state.avail.period}</span><span class="chip">${icon('pin', 15)}Within 200 km</span>
        </button>
        <div style="font-size:22px;font-weight:750;letter-spacing:-.02em;margin-top:14px">High availability</div>
        <div class="muted" style="font-size:14px;line-height:19px">${farms.length} farms expect <b style="color:var(--label)">${fmt.n(totalT)} t</b> in your period — about ${fmt.n(totalT * 1000 / state.avail.qty)}× what you need.</div>
        <div class="avail-meter">${[1, 2, 3, 4, 5].map(i => `<i class="${i <= 4 ? 'on' : ''}"></i>`).join('')}</div>
      </div>
      <div class="card mt12">
        <div class="hstack" style="justify-content:space-between"><div><div class="tiny">Predicted price · Fès-Meknès</div><div class="big-price" style="font-size:28px">${fmt.range(c.price[0], c.price[1])} <small>MAD/kg</small></div></div><span class="trend ${c.trend >= 0 ? 'up' : 'down'}">${c.trend >= 0 ? '▲' : '▼'} ${Math.abs(c.trend)}%</span></div>
        <div class="mt12">${lineChart(s)}</div>
        <div class="legend"><span><i style="background:var(--label)"></i>Market</span><span><i style="background:rgba(30,122,82,.25)"></i>Predicted</span></div>
      </div>
      ${sectionH('About')}
      <div class="list">
        <div class="row"><div class="grow"><div class="s">Common varieties</div><div class="t" style="font-size:16px">Spunta, Désirée, Nicola</div></div></div>
        <div class="row"><div class="grow"><div class="s">Main regions</div><div class="t" style="font-size:16px">Fès-Meknès, Béni Mellal, Gharb</div></div></div>
        <div class="row"><div class="grow"><div class="s">Storage</div><div class="t" style="font-size:16px">Cool, dark, dry · up to 3 months</div></div></div>
      </div>`,
    footer: cta(`<div class="btn-row"><button class="btn btn-secondary" style="flex:.8" data-go="postRequest" ${P({ crop })}>Post request</button><button class="btn btn-primary" data-go="farmsList" ${P({ crop })}>See ${farms.length} farms</button></div>`),
    contentCls: 'no-tab',
  };
});

def('farmsList', { flow: 'buyer', title: 'Farms offering a crop', parent: 'cropDetail', role: 'buyer', params: { crop: 'potato' },
  desc: 'Farms offering a crop, filtered by location, expected quantity, and price. Ordering is transparent, with no paid placements. Buyers pick farms to compare side by side.',
  reqs: ['FRx10', 'FRx11', 'FRx13', 'NFRx9', 'NFRx8', 'UN1'] }, ({ crop = 'potato' }) => {
  const ff = state.farmFilter;
  const farms = Object.keys(FARMS).filter(f => FARMS[f].crops[crop]).sort((a, b) => FARMS[a].km - FARMS[b].km);
  const shown = farms.filter(f => FARMS[f].km <= ff.maxKm && (!ff.bio || FARMS[f].bio));
  const n = state.compare.filter(f => farms.includes(f)).length;
  return {
    nav: nav({ title: `${CROPS[crop].name} · ${shown.length} farms`, back: CROPS[crop].name, inline: true, right: `<button class="nav-circle" data-sheet="filters" aria-label="Filters">${icon('sliders', 19)}</button>` }),
    body: `
      <div class="chips" style="margin-top:6px">
        <button class="chip on" data-sheet="filters">${icon('pin', 15)}Within ${ff.maxKm} km</button>
        <button class="chip" data-sheet="filters">≥ 500 kg</button>
        <button class="chip" data-sheet="filters">≤ 5.00 MAD</button>
        <button class="chip ${ff.bio ? 'on' : ''}" data-act="toggleBio">${icon('leaf', 15)}Bio only</button>
      </div>
      <div class="hstack" style="justify-content:space-between;margin:14px 4px 10px"><span class="tiny">Sorted by distance · no paid placements</span><button class="tiny" style="color:var(--brand);font-weight:600" data-sheet="filters">Sort</button></div>
      ${shown.map(fid => { const { f, price, qty, win } = farmCropRow(fid, crop); const on = state.compare.includes(fid); return `
        <div class="card">
          <button class="farm-card" data-go="farmProfile" ${P({ id: fid, crop })}>
            <div class="farm-thumb">${farmArt(f.art)}</div>
            <div class="grow" style="min-width:0">
              <div class="fn">${f.name} ${f.verified ? verifiedIcon(15) : ''}</div>
              <div class="fl">${f.farmer} · ${f.town} · ${f.km} km</div>
              <div class="hstack mt8" style="gap:6px;font-size:13px">${icon('starF', 13, 'style="color:#E8A317"')}<b>${f.rating}</b><span class="muted">(${f.reviews})</span>${f.bio ? bioTag() : ''}</div>
            </div>
          </button>
          <div class="farm-stats">
            <div><div class="fs-v">${fmt.n(price, 2)}</div><div class="fs-k">MAD/kg</div></div>
            <div><div class="fs-v">${fmt.qty(qty)}</div><div class="fs-k">expected</div></div>
            <div><div class="fs-v" style="font-size:13.5px">${win.split(' – ')[0]}</div><div class="fs-k">harvest from</div></div>
          </div>
          <button class="hstack mt12" style="gap:10px;font-size:14.5px;font-weight:500" data-act="toggleCompare" data-v="${fid}"><span class="check ${on ? 'on' : ''}">${on ? icon('check', 15) : ''}</span>Compare</button>
        </div>`; }).join('')}
      ${shown.length < farms.length ? `<p class="foot center">${farms.length - shown.length} farm${farms.length - shown.length > 1 ? 's' : ''} hidden by filters</p>` : ''}`,
    footer: `<div class="compare-bar ${n >= 2 ? '' : 'hide'}"><div><div style="font-weight:650">${n} farms selected</div><div style="font-size:12.5px;opacity:.7">Compare price, quantity, harvest</div></div><button class="btn btn-light" data-go="compare" ${P({ crop })}>${icon('columns', 18)}Compare</button></div>`,
    contentCls: 'no-tab',
  };
});

def('compare', { flow: 'buyer', title: 'Compare farms', parent: 'farmsList', role: 'buyer', params: { crop: 'potato' },
  desc: 'Farms side by side: price, expected quantity, harvest period, distance, rating, methods, and certification. The best value in each row is highlighted.',
  reqs: ['FRx12', 'FRx11', 'NFRx8', 'UN1', 'UN2', 'UN3'] }, ({ crop = 'potato' }) => {
  let ids = state.compare.filter(f => FARMS[f].crops[crop]);
  if (ids.length < 2) ids = Object.keys(FARMS).filter(f => FARMS[f].crops[crop]).slice(0, 2);
  const rows = ids.map(f => farmCropRow(f, crop));
  const minP = Math.min(...rows.map(r => r.price)), maxQ = Math.max(...rows.map(r => r.qty)), minK = Math.min(...rows.map(r => r.f.km)), maxR = Math.max(...rows.map(r => r.f.rating));
  const cols = `grid-template-columns:repeat(${ids.length},1fr)`;
  const line = (label, fn) => `<div class="cmp-cell k">${label}</div>${rows.map(r => fn(r)).join('')}`;
  return {
    nav: nav({ title: 'Compare', back: 'Farms', inline: true }),
    body: `
      <div class="hstack" style="gap:10px;margin:8px 4px 14px">${cropTile(crop, 36)}<div><div style="font-weight:650">${CROPS[crop].name}</div><div class="tiny">${ids.length} farms · best values in green</div></div></div>
      <div class="cmp" style="${cols}">
        ${rows.map((r, i) => `<div class="cmp-head"><div class="ct">${farmArt(r.f.art)}</div><div class="cn">${r.f.name}</div><div class="mt8" style="display:flex;justify-content:center;gap:4px">${r.f.verified ? verifiedIcon(14) : ''}${r.f.bio ? bioTag() : ''}</div></div>`).join('')}
        ${line('Price per kg', r => `<div class="cmp-cell v ${r.price === minP ? 'best' : ''}">${fmt.n(r.price, 2)} MAD</div>`)}
        ${line('Expected quantity', r => `<div class="cmp-cell v ${r.qty === maxQ ? 'best' : ''}">${fmt.qty(r.qty)}</div>`)}
        ${line('Harvest period', r => `<div class="cmp-cell v" style="font-size:13px">${r.win}</div>`)}
        ${line('Distance', r => `<div class="cmp-cell v ${r.f.km === minK ? 'best' : ''}">${r.f.km} km</div>`)}
        ${line('Rating', r => `<div class="cmp-cell v ${r.f.rating === maxR ? 'best' : ''}">★ ${r.f.rating} <span class="tiny">(${r.f.reviews})</span></div>`)}
        ${line('Growing methods', r => `<div class="cmp-cell v" style="font-size:12.5px;font-weight:500;line-height:17px;color:var(--label-2)">${r.f.methods.slice(0, 3).join('<br>')}</div>`)}
        ${line('Organic certificate', r => `<div class="cmp-cell v">${r.f.bio ? '<span style="color:#4C7A19">Valid</span>' : '<span class="muted">—</span>'}</div>`)}
        ${line('Payment', r => `<div class="cmp-cell v" style="font-size:13px">On delivery</div>`)}
        ${rows.map((r, i) => `<div class="cmp-cell" style="border-top:.5px solid var(--sep)"><button class="btn btn-primary btn-md" style="font-size:15px" data-go="reserve" ${P({ farm: ids[i], crop })}>Reserve</button></div>`).join('')}
      </div>`,
    contentCls: 'no-tab',
  };
});

def('farmProfile', { flow: 'buyer', title: 'Farm profile', parent: 'farmsList', role: 'buyer', params: { id: 'azrou', crop: 'potato' },
  desc: 'Each farm’s profile shows the farmer’s name, location, growing methods, Verified badge, organic certificate when valid, upcoming harvests, products, and reviews.',
  reqs: ['FRx11', 'FRx13', 'FRx12', 'NFRx8', 'UN2', 'UN7'] }, ({ id = 'azrou', crop = 'potato' }) => {
  const f = FARMS[id];
  return {
    cls: 'over-image',
    nav: nav({ title: f.name, left: `<button class="nav-circle" data-back aria-label="Back">${icon('chevL', 22)}</button>`, right: `<button class="nav-circle" aria-label="Save">${icon('heart', 19)}</button>` }),
    body: `
      <div class="farm-cover">${farmArt(f.art)}</div>
      <div class="farm-head">${avatar(f.farmer, 84)}<div style="padding-bottom:6px">${f.verified ? `<span class="pill blue">${icon('badge', 13)}Verified farm</span>` : '<span class="pill gray">Not yet verified</span>'}</div></div>
      <h1 style="font-size:28px;font-weight:750;letter-spacing:-.025em;margin:12px 4px 2px">${f.name}</h1>
      <div class="muted" style="font-size:15px;margin:0 4px">${f.farmer} · ${f.town}, ${f.region}</div>
      <div class="card mt16 stat-row">
        <div><div class="sv">★ ${f.rating}</div><div class="sk">${f.reviews} reviews</div></div>
        <div><div class="sv">${f.deals}</div><div class="sk">deals</div></div>
        <div><div class="sv">${f.km} km</div><div class="sk">from you</div></div>
        <div><div class="sv">${f.since}</div><div class="sk">joined</div></div>
      </div>
      ${f.bio ? `<div class="note mt12" style="background:#EEF5E3;color:#3E6614">${icon('leaf', 18)}<div><b>Certified organic.</b> ${f.cert}. Products may carry the BIO label.</div></div>` : ''}
      ${sectionH('How they grow')}
      <div class="chips wrap">${f.methods.map(m => `<span class="chip" style="height:32px;font-size:14px">${icon(m.includes('rrigation') || m.includes('Rain') ? 'drop' : m.includes('organic') || m.includes('Compost') ? 'leaf' : 'sprout', 15)}${m}</span>`).join('')}</div>
      ${sectionH('Upcoming harvests')}
      <div class="list">${Object.entries(f.crops).map(([cid, [price, qty, win]]) => `
        <div class="prod">${cropTile(cid, 44)}<div class="grow"><div class="pn">${CROPS[cid].name}</div><div class="ps">${win} · ~${fmt.qty(qty)}</div></div>
        <div style="text-align:right"><div class="pp">${fmt.n(price, 2)}</div><div class="tiny">MAD/kg</div></div>
        <button class="btn btn-secondary btn-sm" style="margin-left:4px" data-go="reserve" ${P({ farm: id, crop: cid })}>Reserve</button></div>`).join('')}
      </div>
      ${sectionH('Reviews', 'See all')}
      <div class="card" style="padding:2px 16px">
        ${[['Restaurant Dar Atlas', 5, 'Nov 20', 'Potatoes arrived washed and sorted, exactly as agreed. Youssef called ahead of delivery.'], ['Épicerie Al Baraka', 5, 'Nov 3', 'Great carrots, fair price, paid on delivery without any problem.']].map(([n, s, d, t]) => `
          <div class="review"><div class="rh">${avatar(n, 34)}<div class="grow"><div class="rn">${n}</div><div class="rd">${d} · verified purchase</div></div>${stars(s, 12)}</div><p>${t}</p></div>`).join('')}
      </div>`,
    footer: cta(`<div class="btn-row"><button class="btn btn-tinted" style="flex:.35" aria-label="Call">${icon('call', 20)}</button><button class="btn btn-primary" data-go="reserve" ${P({ farm: id, crop: f.crops[crop] ? crop : Object.keys(f.crops)[0] })}>Reserve a harvest</button></div>`),
    contentCls: 'flush no-tab',
  };
});

def('reserve', { flow: 'buyer', title: 'Reserve / pre-order', parent: 'farmProfile', role: 'buyer', params: { farm: 'azrou', crop: 'potato' },
  desc: 'Buyers reserve or pre-order a quantity of a crop for a chosen week of the harvest window. Price, total, and free-cancellation terms are clear before adding it to the cart.',
  reqs: ['FRx19', 'NFRx6', 'UN4'] }, ({ farm = 'azrou', crop = 'potato' }) => {
  const f = FARMS[farm]; const [price, , win] = f.crops[crop] || Object.values(f.crops)[0]; const r = state.reserve;
  return {
    nav: nav({ title: 'Reserve', back: 'Back', inline: true }),
    body: `
      <div class="card hstack" style="gap:12px;margin-top:6px">${cropTile(crop, 52)}<div class="grow"><div style="font-weight:700;font-size:18px;letter-spacing:-.015em">${CROPS[crop].name}</div><div class="muted" style="font-size:13.5px">${f.name} ${f.verified ? verifiedIcon(13) : ''}</div></div><div style="text-align:right"><div class="num" style="font-weight:750;font-size:18px">${fmt.n(price, 2)}</div><div class="tiny">MAD/kg</div></div></div>
      <div class="overline">When? <span style="text-transform:none;font-weight:500">· harvest ${win}</span></div>
      <div class="slots">${RES_WEEKS.map((w, i) => `<button class="slot ${r.week === i ? 'on' : ''}" data-act="resWeek" data-v="${i}"><span class="sl">${w.replace('Week of ', '')}</span><span class="ss">${i === 0 ? 'Early harvest' : i === 3 ? 'Late harvest' : 'Peak harvest'}</span></button>`).join('')}</div>
      <div class="overline">How much?</div>
      <div class="card">
        <div class="sec-row"><div class="num" style="font-size:30px;font-weight:750;letter-spacing:-.025em">${fmt.qty(r.qty)}</div>
        <div class="stepper"><button data-act="resQty" data-v="-50" aria-label="Less">${icon('minus', 18)}</button><button data-act="resQty" data-v="50" aria-label="More">${icon('plus', 18)}</button></div></div>
        <div class="qty-presets">${[100, 250, 500, 1000].map(q => `<button class="chip ${r.qty === q ? 'on' : ''}" data-act="resQtySet" data-v="${q}">${fmt.qty(q)}</button>`).join('')}</div>
      </div>
      <div class="overline">Summary</div>
      ${summaryCard([['Price', `${fmt.n(price, 2)} MAD/kg · fixed by farmer`], ['Delivery', `${RES_WEEKS[r.week]}`], ['Payment', 'On delivery']], ['Estimated total', fmt.mad(r.qty * price, 0)])}
      <div class="note mt12">${icon('refresh', 18)}<div>Change or cancel free until 7 days before the delivery week.</div></div>`,
    footer: cta(`<button class="btn btn-primary" data-act="addReservation" ${P({ farm, crop, price })}>${icon('cart', 19)}Add reservation to cart</button>`),
    contentCls: 'no-tab',
  };
});

def('cart', { flow: 'buyer', title: 'Cart — several farms', role: 'buyer',
  desc: 'One cart for several farms. Buyers adjust quantities and choose one delivery date and time slot at checkout.',
  reqs: ['FRx20', 'UN5'] }, () => {
  const groups = {};
  state.cart.forEach((it, i) => { (groups[it.farm] = groups[it.farm] || []).push({ ...it, i }); });
  const sub = state.cart.reduce((a, it) => a + it.qty * it.price, 0);
  const delivery = Object.keys(groups).length * 15;
  return {
    nav: nav({ title: 'Cart' }),
    body: `
      <h1 class="large-title">Cart</h1>
      ${state.cart.length ? `
      <p class="lede">${state.cart.length} items from ${Object.keys(groups).length} farms · one delivery</p>
      ${Object.entries(groups).map(([fid, items]) => { const f = FARMS[fid]; return `
        <div class="card" style="padding:0;overflow:hidden">
          <div class="hstack" style="gap:10px;padding:12px 14px;border-bottom:.5px solid var(--sep)"><div style="width:30px;height:30px;border-radius:9px;overflow:hidden">${farmArt(f.art)}</div><div class="grow" style="font-weight:650;font-size:15px">${f.name}</div>${f.verified ? verifiedIcon(15) : ''}</div>
          ${items.map(it => `<div class="prod">${cropTile(it.crop, 42)}<div class="grow"><div class="pn" style="font-size:15px">${CROPS[it.crop].name}</div><div class="ps">${fmt.n(it.price, 2)} MAD/kg${it.week ? ` · <span class="pill gold" style="height:18px;font-size:11px">Reserved · ${it.week}</span>` : ''}</div></div>
            <div style="text-align:right"><div class="stepper sm"><button data-act="cartQty" data-v="${it.i}" data-d="-1" aria-label="Less">${icon(it.qty <= (it.qty >= 100 ? 50 : 5) ? 'trash' : 'minus', 15)}</button><span class="val">${fmt.qty(it.qty)}</span><button data-act="cartQty" data-v="${it.i}" data-d="1" aria-label="More">${icon('plus', 15)}</button></div>
            <div class="num" style="font-weight:650;font-size:14px;margin-top:6px">${fmt.mad(it.qty * it.price, 0)}</div></div></div>`).join('')}
        </div>`; }).join('')}
      <div class="overline">Delivery date</div>
      <div class="days">${DAYS.map((d, i) => `<button class="day ${state.delivery.day === i ? 'on' : ''} ${i === 2 ? 'off' : ''}" data-act="delDay" data-v="${i}"><span class="dw">${d[0]}</span><span class="dn">${d[1]}</span><span class="dm">${d[2]}</span></button>`).join('')}</div>
      <div class="overline">Time slot</div>
      <div class="slots">${SLOTS.map((s, i) => `<button class="slot ${state.delivery.slot === i ? 'on' : ''}" data-act="delSlot" data-v="${i}"><span class="sl">${s[0]}</span><span class="ss">${s[1]}</span></button>`).join('')}</div>
      <div class="card mt16">
        <div class="kv"><span class="k">Subtotal</span><span class="v">${fmt.mad(sub)}</span></div>
        <div class="kv"><span class="k">Delivery · ${Object.keys(groups).length} farms</span><span class="v">${fmt.mad(delivery)}</span></div>
        <div class="kv total"><span class="k" style="color:var(--label);font-weight:600">Total</span><span class="v">${fmt.mad(sub + delivery)}</span></div>
      </div>` : `<div class="empty" style="padding-top:80px"><div class="emo">🧺</div><div style="font-weight:650;color:var(--label);font-size:18px;margin-top:10px">Your cart is empty</div><div style="margin:6px 0 18px">Add produce or reserve a harvest.</div><button class="btn btn-primary btn-md" style="width:auto" data-tab="buyerHome">Explore produce</button></div>`}`,
    footer: state.cart.length ? `<div class="cta-bar above-tab"><button class="btn btn-primary" data-go="checkout">Review order · ${fmt.mad(sub + delivery, 0)}</button></div>` : '',
    tab: tabbar('buyer', 'cart'),
    contentCls: state.cart.length ? 'cart-pad' : '',
  };
});

def('checkout', { flow: 'buyer', title: 'Checkout summary', parent: 'cart', role: 'buyer',
  desc: 'Before confirming, one summary lists every farm, crop, quantity, price, the delivery date and slot, and payment terms. Pay on delivery is the default.',
  reqs: ['FRx21', 'FRx20', 'NFRx6', 'UN12', 'UN5'] }, () => {
  const sub = state.cart.reduce((a, it) => a + it.qty * it.price, 0);
  const farms = [...new Set(state.cart.map(i => i.farm))];
  const d = DAYS[state.delivery.day], s = SLOTS[state.delivery.slot];
  return {
    nav: nav({ title: 'Review & confirm', back: 'Cart', inline: true }),
    body: `
      <div class="overline" style="margin-top:8px">Delivery</div>
      <div class="list">
        <div class="row ico"><div class="row-icon" style="background:var(--brand)">${icon('calendar', 18)}</div><div class="grow"><div class="t">${d[0]}, ${d[2]} ${d[1]}</div><div class="s">${s[0]} · ${s[1]}</div></div><button class="nav-btn" style="font-size:15px" data-back>Change</button></div>
        <div class="row ico"><div class="row-icon" style="background:var(--terra)">${icon('pin', 18)}</div><div class="grow"><div class="t">Restaurant Dar Atlas</div><div class="s">Av. Hassan II, Ifrane 53000</div></div></div>
      </div>
      <div class="overline">Items</div>
      <div class="card" style="padding:4px 16px">
        ${farms.map(fid => `<div style="padding:10px 0 4px;font-size:13px;font-weight:650;color:var(--label-2)">${FARMS[fid].name}</div>${state.cart.filter(i => i.farm === fid).map(it => `<div class="kv" style="border-top:0;padding:6px 0"><span class="k">${CROPS[it.crop].name} · ${fmt.qty(it.qty)} × ${fmt.n(it.price, 2)}</span><span class="v">${fmt.mad(it.qty * it.price, 0)}</span></div>`).join('')}`).join('<div class="divider" style="margin:6px 0"></div>')}
      </div>
      <div class="overline">Payment</div>
      <div class="list">${[['cod', 'Pay on delivery', 'Cash or card to each farmer', 'cash'], ['transfer', 'Bank transfer', 'After you confirm the order', 'wallet']].map(([v, t, sub2, ic]) => `<button class="row ico ${state.payMethod === v ? 'on' : ''}" data-act="payMethod" data-v="${v}"><div class="row-icon" style="background:${v === 'cod' ? 'var(--saffron)' : 'var(--sky)'}">${icon(ic, 18)}</div><div class="grow"><div class="t">${t}</div><div class="s">${sub2}</div></div><span class="radio ${state.payMethod === v ? 'on' : ''}"></span></button>`).join('')}</div>
      <div class="card mt16">
        <div class="kv"><span class="k">Subtotal</span><span class="v">${fmt.mad(sub)}</span></div>
        <div class="kv"><span class="k">Delivery</span><span class="v">${fmt.mad(farms.length * 15)}</span></div>
        <div class="kv total"><span class="k" style="color:var(--label);font-weight:600">Total</span><span class="v">${fmt.mad(sub + farms.length * 15)}</span></div>
      </div>
      <p class="foot center mt12">${icon('lock', 13, 'style="display:inline;vertical-align:-2px"')} Your details are encrypted and only shared with these ${farms.length} farms.</p>`,
    footer: cta(`<button class="btn btn-primary" data-act="placeOrder">Confirm order</button>`),
    contentCls: 'no-tab',
  };
});

def('orderSuccess', { flow: 'buyer', title: 'Order confirmed', role: 'buyer', root: true,
  desc: 'Clear completion feedback. The confirmed order is saved in the account, where upcoming reservations can be changed or cancelled.',
  reqs: ['FRx22', 'UN12'] }, () => {
  const d = DAYS[state.delivery.day], s = SLOTS[state.delivery.slot];
  return {
    body: `
      <div class="success">
        <div class="success-ring"><svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></div>
        <h1>Order confirmed</h1>
        <p>Order #AH-2903 · ${d[0]}, ${d[2]} ${d[1]}<br>${s[0]}, ${s[1]}</p>
      </div>
      <div class="card mt24">
        <div class="timeline">
          <div class="tl-step done"><div class="tl-dot">${icon('check', 15)}</div><div><div class="tt">Confirmed</div><div class="ts">Each farm has been notified</div></div></div>
          <div class="tl-step cur"><div class="tl-dot">2</div><div><div class="tt">Preparing</div><div class="ts">Farmers harvest & pack your order</div></div></div>
          <div class="tl-step"><div class="tl-dot">3</div><div><div class="tt">Delivered & paid</div><div class="ts">Pay on delivery, then rate the farms</div></div></div>
        </div>
      </div>
      <div class="note mt12">${icon('bell', 18)}<div>We’ll send an SMS the evening before delivery.</div></div>`,
    footer: cta(`<button class="btn btn-primary" data-reset="myOrders">View my orders</button><button class="btn btn-plain mt8" data-reset="buyerHome">Back to explore</button>`),
    contentCls: 'no-tab',
  };
});

def('buyerRequests', { flow: 'buyer', title: 'My requests', role: 'buyer',
  desc: 'Buyers post what they need so farmers come to them. Each request shows how many offers have arrived.',
  reqs: ['FRx15', 'FRx18', 'UN6'] }, () => {
  const n = Object.values(state.offers).filter(o => o.status !== 'declined').length;
  return {
    nav: nav({ title: 'Requests', right: `<button class="nav-circle" data-go="postRequest" aria-label="New request">${icon('plus', 20)}</button>` }),
    body: `
      <h1 class="large-title">My requests</h1>
      <p class="lede">Post what you need — farmers send you offers.</p>
      <button class="card tap hstack" style="width:100%;text-align:left;gap:14px;background:var(--brand);color:#fff" data-go="postRequest">
        <div style="width:44px;height:44px;border-radius:14px;background:rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center">${icon('plus', 24)}</div>
        <div class="grow"><div style="font-weight:700;font-size:17px">Post a request</div><div style="font-size:13.5px;opacity:.8">Crop, quantity, period — 30 seconds</div></div>${icon('chevR', 20)}
      </button>
      <div class="overline">Open</div>
      <button class="card tap" style="display:block;width:100%;text-align:left" data-go="offers">
        <div class="hstack" style="gap:12px">${cropTile('tomato', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">Tomatoes · 300 kg / week</div><div class="muted" style="font-size:13.5px">December 2026 · weekly</div></div><span class="pill solid">${n} offers</span></div>
        <div class="hstack mt12" style="gap:-6px;padding-top:12px;border-top:.5px solid var(--sep)"><div class="hstack" style="gap:0">${['Coopérative Souss Bio', 'Jardins du Saïss', 'Ferme Aït Ourir'].map((nm, i) => `<span style="margin-left:${i ? -8 : 0}px;border-radius:50%;box-shadow:0 0 0 2px #fff;display:inline-flex">${avatar(nm, 26)}</span>`).join('')}</div><span class="muted" style="font-size:13.5px;margin-left:8px">Best price 4.90 MAD/kg</span><span class="spacer"></span><span style="color:var(--label-3)">${icon('chevR', 18)}</span></div>
      </button>
      <div class="card"><div class="hstack" style="gap:12px">${cropTile('mint', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">Mint · 40 kg</div><div class="muted" style="font-size:13.5px">Dec 10 – 20</div></div><span class="pill blue">1 offer</span></div></div>
      <div class="card"><div class="hstack" style="gap:12px">${cropTile('potato', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">Potatoes · 800 kg</div><div class="muted" style="font-size:13.5px">Dec 15 – 31 · sent to 9 farms</div></div><span class="pill gray">Waiting</span></div></div>
      <div class="overline">Closed</div>
      <div class="card" style="opacity:.7"><div class="hstack" style="gap:12px">${cropTile('carrot', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">Carrots · 200 kg</div><div class="muted" style="font-size:13.5px">Accepted · Ferme Azrou Verte</div></div><span class="pill green">${icon('check', 12)}Deal</span></div></div>`,
    tab: tabbar('buyer', 'buyerRequests'),
  };
});

def('postRequest', { flow: 'buyer', title: 'Post a request', parent: 'buyerRequests', role: 'buyer', params: { crop: 'tomato' },
  desc: 'Post the crop, quantity, and period needed. The form says how many matching farmers will be notified.',
  reqs: ['FRx15', 'FRx16', 'NFRx1', 'UN6'] }, () => {
  const p = state.postReq;
  return {
    nav: nav({ title: 'New request', back: 'Back', inline: true }),
    body: `
      <div class="flabel" style="margin-top:6px">What do you need?</div>
      <div class="chips">${['tomato', 'potato', 'onion', 'carrot', 'mint', 'pepper', 'orange', 'eggs'].map(id => `<button class="chip lg ${p.crop === id ? 'on' : ''}" data-act="prCrop" data-v="${id}"><span class="emo">${CROPS[id].emoji}</span>${CROPS[id].name}</button>`).join('')}</div>
      <div class="flabel mt16">How much?</div>
      <div class="card">
        <div class="sec-row"><div class="num" style="font-size:30px;font-weight:750;letter-spacing:-.025em">${fmt.n(p.qty)} <span style="font-size:17px;color:var(--label-2);font-weight:600">kg</span></div>
        <div class="stepper"><button data-act="prQty" data-v="-50" aria-label="Less">${icon('minus', 18)}</button><button data-act="prQty" data-v="50" aria-label="More">${icon('plus', 18)}</button></div></div>
        <div class="divider"></div>
        <button class="hstack" style="width:100%;justify-content:space-between" data-act="prWeekly"><div style="text-align:left"><div style="font-weight:600">Repeat every week</div><div class="tiny">Good for restaurants & shops</div></div><span class="switch ${p.weekly ? 'on' : ''}"></span></button>
      </div>
      <div class="flabel mt16">When?</div>
      <div class="chips">${['Next 2 weeks', 'December', 'January', 'Feb – Mar', 'Custom…'].map(t => `<button class="chip ${p.period === t ? 'on' : ''}" data-act="prPeriod" data-v="${t}">${t}</button>`).join('')}</div>
      <div class="list mt16">
        <button class="row ico"><div class="row-icon" style="background:var(--terra)">${icon('pin', 18)}</div><div class="grow"><div class="t">Deliver to</div></div><span class="v">Ifrane</span><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico"><div class="row-icon" style="background:var(--saffron)">${icon('tag', 18)}</div><div class="grow"><div class="t">Max price</div></div><span class="v">Optional</span><span class="chev">${icon('chevR', 20)}</span></button>
      </div>
      <div class="field mt16"><label>Note for farmers (optional)</label><textarea class="input" placeholder="Size, packaging, quality…"></textarea></div>
      <div class="note blue">${icon('bell', 18)}<div><b>23 farms</b> growing ${CROPS[p.crop].name.toLowerCase()} within 200 km will be notified right away.</div></div>`,
    footer: cta(`<button class="btn btn-primary" data-act="postRequest">Post request</button>`),
    contentCls: 'no-tab',
  };
});

def('offers', { flow: 'buyer', title: 'Offers received', parent: 'buyerRequests', role: 'buyer',
  desc: 'Farmers’ offers side by side, with price, quantity (all or part), delivery date, and payment terms. Buyers accept, which shows one summary to confirm, or decline.',
  reqs: ['FRx18', 'FRx21', 'FRx17', 'FRx13', 'UN12', 'UN7'] }, () => {
  const entries = Object.entries(state.offers);
  const live = entries.filter(([, o]) => o.status !== 'declined');
  const best = Math.min(...live.map(([, o]) => o.price));
  return {
    nav: nav({ title: 'Offers', back: 'Requests', inline: true }),
    body: `
      <div class="card hstack" style="gap:12px;margin-top:6px">${cropTile('tomato', 44)}<div class="grow"><div style="font-weight:650">Tomatoes · 300 kg / week</div><div class="muted" style="font-size:13.5px">December · deliver to Ifrane</div></div><span class="pill green">${live.length} offers</span></div>
      <div class="overline">Compare offers</div>
      ${entries.map(([id, o]) => { const f = FARMS[o.farm]; return `
        <div class="card offer-card ${o.status === 'accepted' ? 'accepted' : ''} ${o.status === 'declined' ? 'collapse-out' : ''}" data-offer="${id}" style="max-height:400px">
          <div class="hstack" style="gap:10px">${avatar(f.farmer, 40)}<div class="grow"><div style="font-weight:650;font-size:15.5px;display:flex;gap:5px;align-items:center">${f.name} ${f.verified ? verifiedIcon(14) : ''}</div><div class="muted" style="font-size:13px">★ ${f.rating} · ${f.town} · ${f.km} km</div></div>${f.bio ? bioTag() : ''}</div>
          <div class="ob">
            <div><div class="k">Price</div><div class="v num" style="${o.price === best ? 'color:var(--brand)' : ''}">${fmt.n(o.price, 2)} MAD/kg${o.price === best ? ' · best' : ''}</div></div>
            <div><div class="k">Quantity</div><div class="v">${o.qty === o.of ? `All ${o.qty} kg` : `${o.qty} of ${o.of} kg`}</div></div>
            <div><div class="k">Delivery</div><div class="v">${o.date}</div></div>
            <div><div class="k">Payment</div><div class="v" style="font-size:13.5px">${o.pay}</div></div>
          </div>
          ${!f.verified ? `<div class="note gold mt12" style="padding:8px 12px">${icon('info', 16)}<div>This farm isn’t verified yet.</div></div>` : ''}
          <div class="btn-row mt12">${o.status === 'accepted' ? `<button class="btn btn-secondary btn-md" disabled>${icon('check', 18)}Accepted — deal confirmed</button>` : `<button class="btn btn-tinted btn-md" data-act="declineOffer" data-v="${id}">Decline</button><button class="btn btn-primary btn-md" data-sheet="acceptOffer" ${P({ id })}>Accept</button>`}</div>
        </div>`; }).join('')}`,
    contentCls: 'no-tab',
  };
});

def('myOrders', { flow: 'buyer', title: 'Orders & reservations', role: 'buyer',
  desc: 'Confirmed deals and reservations are saved in the account. Upcoming reservations can be changed or cancelled. Past orders invite a rating.',
  reqs: ['FRx22', 'FRx25', 'UN4', 'UN5'] }, () => ({
  nav: nav({ title: 'Orders' }),
  body: `
    <h1 class="large-title">Orders</h1>
    <div style="margin:6px 0 16px">${seg([['upcoming', 'Upcoming'], ['past', 'Past']], state.ordersTab, 'ordersTab', 'lg')}</div>
    ${state.ordersTab === 'upcoming' ? `
      <div class="overline" style="margin-top:4px">Next delivery</div>
      <div class="card">
        <div class="hstack" style="justify-content:space-between"><div><div style="font-weight:700;font-size:17px">Thu, Nov 26 · 8 – 11 AM</div><div class="muted" style="font-size:13.5px">#AH-2903 · 3 farms · 4 items</div></div><span class="pill blue">Preparing</span></div>
        <div class="hstack mt12" style="gap:6px">${['potato', 'tomato', 'mint', 'strawberry'].map(c => cropTile(c, 34)).join('')}<span class="spacer"></span><b class="num">1,566 MAD</b></div>
      </div>
      <div class="overline">Reservations</div>
      ${state.resv.cancelled ? '' : `<button class="card tap" style="display:block;width:100%;text-align:left" data-go="reservationDetail">
        <div class="hstack" style="gap:12px">${cropTile('potato', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">${fmt.qty(state.resv.qty)} potatoes</div><div class="muted" style="font-size:13.5px">Ferme Azrou Verte · ${RES_WEEKS[state.resv.week]}</div></div><span class="pill gold">Reserved</span></div>
        <div class="hstack mt12" style="justify-content:space-between;padding-top:12px;border-top:.5px solid var(--sep);font-size:14px"><span class="muted">Free changes until Feb 8</span><span style="color:var(--brand);font-weight:600">Change or cancel</span></div>
      </button>`}
      <div class="card"><div class="hstack" style="gap:12px">${cropTile('carrot', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">300 kg carrots</div><div class="muted" style="font-size:13.5px">Jardins du Saïss · Week of Jan 18</div></div><span class="pill gold">Reserved</span></div></div>
      <div class="card"><div class="hstack" style="gap:12px">${cropTile('tomato', 46)}<div class="grow"><div style="font-weight:650;font-size:16px">300 kg tomatoes · weekly</div><div class="muted" style="font-size:13.5px">Coopérative Souss Bio · from Dec 8</div></div><span class="pill green">Deal</span></div></div>` : `
      ${[['#AH-2841', 'Nov 20', 'Ferme Azrou Verte', ['potato', 'carrot'], '2,140', false], ['#AH-2799', 'Nov 12', 'Jardins du Saïss', ['tomato', 'mint'], '865', true], ['#AH-2702', 'Oct 29', 'Domaine Tadla', ['orange'], '1,230', true]].map(([n, d, f, cs, t, rated]) => `
        <div class="card"><div class="hstack" style="justify-content:space-between"><div><div style="font-weight:650;font-size:16px">${f}</div><div class="muted" style="font-size:13.5px">${n} · delivered ${d}</div></div><b class="num">${t} MAD</b></div>
        <div class="hstack mt12" style="gap:6px">${cs.map(c => cropTile(c, 32)).join('')}<span class="spacer"></span>${rated ? `<span class="pill gray">${icon('starF', 11)} Rated 5</span>` : `<button class="btn btn-secondary btn-sm" data-go="rateFarm">${icon('star', 16)}Rate farm</button>`}</div></div>`).join('')}`}`,
  tab: tabbar('buyer', 'myOrders'),
}));

def('reservationDetail', { flow: 'buyer', title: 'Change / cancel reservation', parent: 'myOrders', role: 'buyer',
  desc: 'Buyers change the quantity or week of an upcoming reservation, or cancel it. The free-change deadline is stated clearly.',
  reqs: ['FRx22', 'FRx19', 'UN4'] }, () => {
  const r = state.resv; const price = 4.6;
  return {
    nav: nav({ title: 'Reservation', back: 'Orders', inline: true }),
    body: `
      <div class="card hstack" style="gap:12px;margin-top:6px">${cropTile('potato', 52)}<div class="grow"><div style="font-weight:700;font-size:18px">Potatoes</div><div class="muted" style="font-size:13.5px">Ferme Azrou Verte ${verifiedIcon(13)}</div></div><span class="pill gold">Reserved</span></div>
      <div class="card mt12 timeline">
        <div class="tl-step done"><div class="tl-dot">${icon('check', 15)}</div><div><div class="tt">Reserved</div><div class="ts">Nov 18 · farmer confirmed</div></div></div>
        <div class="tl-step cur"><div class="tl-dot">2</div><div><div class="tt">Growing</div><div class="ts">Predicted harvest Feb 10 – Mar 5</div></div></div>
        <div class="tl-step"><div class="tl-dot">3</div><div><div class="tt">Delivery</div><div class="ts">${RES_WEEKS[r.week]} · pay on delivery</div></div></div>
      </div>
      <div class="overline">Change week</div>
      <div class="slots">${RES_WEEKS.map((w, i) => `<button class="slot ${r.week === i ? 'on' : ''}" data-act="rvWeek" data-v="${i}"><span class="sl">${w.replace('Week of ', '')}</span><span class="ss">${w.split(' ')[0]}</span></button>`).join('')}</div>
      <div class="overline">Change quantity</div>
      <div class="card sec-row"><div><div class="num" style="font-size:26px;font-weight:750;letter-spacing:-.02em">${fmt.qty(r.qty)}</div><div class="tiny">${fmt.mad(r.qty * price, 0)} estimated</div></div>
        <div class="stepper"><button data-act="rvQty" data-v="-50" aria-label="Less">${icon('minus', 18)}</button><button data-act="rvQty" data-v="50" aria-label="More">${icon('plus', 18)}</button></div></div>
      <div class="note mt12">${icon('clock', 18)}<div>Free changes and cancellation until <b>Sun, Feb 8</b> — 7 days before delivery.</div></div>
      <button class="btn btn-danger mt20" data-sheet="cancelResv">Cancel reservation</button>`,
    footer: cta(`<button class="btn btn-primary" data-act="saveResv">Save changes</button>`),
    contentCls: 'no-tab',
  };
});

def('rateFarm', { flow: 'buyer', title: 'Rate farm', parent: 'myOrders', role: 'buyer',
  desc: 'After a completed order, customers rate the farm with stars, quick tags, and a comment, building trust for future buyers.',
  reqs: ['FRx25', 'UN7'] }, () => ratingScreen({ who: 'Ferme Azrou Verte', sub: 'Order #AH-2841 · delivered Nov 20', back: 'Orders' }));

/* ---------------- Shared ---------------- */
def('account', { flow: 'shared', title: 'Account & settings', role: 'farmer',
  desc: 'Profile with verification status, language (Arabic, French, English), privacy under Moroccan Law 09-08, transparent ranking, and a role switch for the demo.',
  reqs: ['NFRx1', 'FRx13', 'NFRx4', 'NFRx9', 'NFRx10'] }, () => {
  const farmer = state.role !== 'buyer';
  const name = farmer ? 'Youssef Benali' : 'Salma Benjelloun';
  return {
    nav: nav({ title: 'Account' }),
    body: `
      <h1 class="large-title">Account</h1>
      <div class="card hstack" style="gap:14px;margin-top:8px">${avatar(name, 60)}<div class="grow"><div style="font-weight:700;font-size:19px;letter-spacing:-.015em">${name}</div><div class="muted" style="font-size:14px">${farmer ? 'Ferme Azrou Verte · Azrou' : 'Restaurant Dar Atlas · Ifrane'}</div><div class="mt8"><span class="pill blue">${icon('badge', 13)}Verified ${farmer ? 'farm' : 'buyer'}</span></div></div></div>
      <div class="card mt12 stat-row" style="grid-template-columns:repeat(3,1fr)">
        <div><div class="sv">★ ${farmer ? '4.9' : '4.8'}</div><div class="sk">rating</div></div>
        <div><div class="sv">${farmer ? 214 : 58}</div><div class="sk">deals</div></div>
        <div><div class="sv">${farmer ? '7.5 ha' : '98%'}</div><div class="sk">${farmer ? 'farmland' : 'paid on time'}</div></div>
      </div>
      <div class="overline">Preferences</div>
      <div class="list">
        <button class="row ico" data-sheet="language"><div class="row-icon" style="background:var(--sky)">${icon('globe', 18)}</div><div class="grow"><div class="t">Language</div></div><span class="v" style="font-family:var(--font-ar)">${{ ar: 'العربية', fr: 'Français', en: 'English' }[state.lang]}</span><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico"><div class="row-icon" style="background:var(--red)">${icon('bell', 18)}</div><div class="grow"><div class="t">Notifications</div></div><span class="v">SMS & push</span><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico"><div class="row-icon" style="background:var(--saffron)">${icon('scale', 18)}</div><div class="grow"><div class="t">Units</div></div><span class="v">MAD · kg / t</span><span class="chev">${icon('chevR', 20)}</span></button>
      </div>
      <div class="overline">Trust & privacy</div>
      <div class="list">
        <button class="row ico"><div class="row-icon" style="background:var(--brand)">${icon('shield', 18)}</div><div class="grow"><div class="t">Privacy & my data</div><div class="s">Encrypted · Law 09-08 compliant</div></div><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico" data-sheet="ranking"><div class="row-icon" style="background:#6B7A72">${icon('info', 18)}</div><div class="grow"><div class="t">How farms are ranked</div><div class="s">No paid placements, ever</div></div><span class="chev">${icon('chevR', 20)}</span></button>
        ${farmer ? `<button class="row ico"><div class="row-icon" style="background:#7FA34A">${icon('leaf', 18)}</div><div class="grow"><div class="t">Organic certificate</div><div class="s">Not uploaded</div></div><span class="chev">${icon('chevR', 20)}</span></button>` : ''}
      </div>
      <div class="overline">Prototype</div>
      <div class="list">
        <button class="row ico" data-act="switchRole"><div class="row-icon" style="background:var(--label)">${icon('swap', 18)}</div><div class="grow"><div class="t">Switch to ${farmer ? 'buyer' : 'farmer'} view</div><div class="s">See the other side of the marketplace</div></div><span class="chev">${icon('chevR', 20)}</span></button>
        <button class="row ico" data-act="showIndex"><div class="row-icon" style="background:#8A5CC9">${icon('grid', 18)}</div><div class="grow"><div class="t">All screens</div><div class="s">Jump to any of the ${Object.keys(SCREENS).length} screens</div></div><span class="chev">${icon('chevR', 20)}</span></button>
      </div>
      <button class="btn btn-tinted mt20" style="color:var(--red)" data-reset="welcome">${icon('logout', 19)}Log out</button>
      <p class="foot center mt12">Atlas Harvest 1.0 · Made in Morocco 🇲🇦</p>`,
    tab: tabbar(farmer ? 'farmer' : 'buyer', 'account'),
  };
});

/* =========================================================
   SHEETS
   ========================================================= */
const SHEETS = {
  availability: () => {
    const a = state.avail;
    return { title: 'Check availability', body: `
      <p class="muted" style="margin:0 0 14px;font-size:15px">We predict how much will be available near you.</p>
      <div class="flabel">Crop</div>
      <div class="chips">${['potato', 'tomato', 'carrot', 'onion', 'strawberry'].map(id => `<button class="chip ${a.crop === id ? 'on' : ''}" data-act="avCrop" data-v="${id}"><span class="emo">${CROPS[id].emoji}</span>${CROPS[id].name}</button>`).join('')}</div>
      <div class="flabel mt16">Period</div>
      <div class="chips">${['Dec 1 – 14', 'Dec 15 – 31', 'January', 'Feb – Mar'].map(p => `<button class="chip ${a.period === p ? 'on' : ''}" data-act="avPeriod" data-v="${p}">${p}</button>`).join('')}</div>
      <div class="flabel mt16">Quantity</div>
      <div class="card sec-row" style="padding:12px 12px 12px 16px"><div class="num" style="font-size:24px;font-weight:750">${fmt.qty(a.qty)}</div><div class="stepper"><button data-act="avQty" data-v="-100" aria-label="Less">${icon('minus', 18)}</button><button data-act="avQty" data-v="100" aria-label="More">${icon('plus', 18)}</button></div></div>
      <div class="card mt12" style="background:var(--brand-tint);box-shadow:inset 0 0 0 1px rgba(30,122,82,.15)">
        <div class="hstack" style="gap:8px;color:var(--brand-strong);font-weight:650">${icon('sparkles', 17)}Prediction</div>
        <div style="font-size:20px;font-weight:750;letter-spacing:-.02em;margin-top:6px">${Object.keys(FARMS).filter(f => FARMS[f].crops[a.crop]).length} farms · ~${fmt.n(Object.keys(FARMS).filter(f => FARMS[f].crops[a.crop]).reduce((s, f) => s + FARMS[f].crops[a.crop][1], 0) / 1000)} t expected</div>
        <div class="muted" style="font-size:13.5px">${CROPS[a.crop].name} · ${a.period} · within 200 km of Ifrane</div>
      </div>
      <button class="btn btn-primary mt16" data-act="avGo">Show farms</button>` };
  },
  filters: () => {
    const ff = state.farmFilter;
    return { title: 'Filters', body: `
      <div class="flabel">Distance · within ${ff.maxKm} km</div>
      <div class="card"><input type="range" class="range" min="25" max="700" step="25" value="${ff.maxKm}" style="--pct:${((ff.maxKm - 25) / 675) * 100}%" data-input="maxKm" aria-label="Distance"><div class="hstack" style="justify-content:space-between"><span class="tiny">25 km</span><span class="tiny">All Morocco</span></div></div>
      <div class="flabel mt16">Expected quantity</div>
      <div class="chips wrap">${['Any', '≥ 500 kg', '≥ 1 t', '≥ 10 t'].map((t, i) => `<button class="chip ${i === 1 ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="flabel mt16">Max price</div>
      <div class="chips wrap">${['Any', '≤ 4.50 MAD', '≤ 5.00 MAD', '≤ 6.00 MAD'].map((t, i) => `<button class="chip ${i === 2 ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div class="list mt16">
        <button class="row" data-act="toggleBio"><div class="grow"><div class="t">Bio certified only</div></div><span class="switch ${ff.bio ? 'on' : ''}"></span></button>
        <div class="row"><div class="grow"><div class="t">Verified farms only</div></div><span class="switch on"></span></div>
      </div>
      <div class="flabel mt16">Sort by</div>
      ${seg([['d', 'Distance'], ['p', 'Price'], ['r', 'Rating']], 'd', 'noop', 'lg')}
      <p class="foot">There is no “sponsored” option — farms can’t pay to rank higher.</p>
      <button class="btn btn-primary mt12" data-close>Show results</button>` };
  },
  acceptOffer: ({ id }) => {
    const o = state.offers[id]; const f = FARMS[o.farm];
    return { title: 'Confirm deal', body: `
      <p class="muted" style="margin:0 0 14px;font-size:15px">One last look before you confirm.</p>
      ${summaryCard([['Farm', f.name], ['Crop', 'Tomatoes'], ['Quantity', `${o.qty} kg / week`], ['Price', `${fmt.n(o.price, 2)} MAD/kg`], ['First delivery', o.date], ['Payment', o.pay]], ['Weekly total', fmt.mad(o.qty * o.price, 0)])}
      <button class="btn btn-primary mt16" data-act="acceptOffer" data-v="${id}">Confirm deal</button>
      <button class="btn btn-plain mt8" data-close>Not now</button>` };
  },
  cancelResv: () => ({ title: 'Cancel reservation?', body: `
      <p class="muted" style="margin:0 0 16px;font-size:15px;line-height:21px">${fmt.qty(state.resv.qty)} of potatoes from Ferme Azrou Verte. Cancelling is free until Feb 8. The farmer will be notified.</p>
      <button class="btn btn-danger" data-act="cancelResv">Yes, cancel reservation</button>
      <button class="btn btn-plain mt8" data-close>Keep reservation</button>` }),
  language: () => ({ title: 'Language', body: `
      <div class="list">${[['ar', 'العربية', 'Arabic · Darija-friendly'], ['fr', 'Français', 'French'], ['en', 'English', 'English']].map(([v, t, s]) => `<button class="row ${state.lang === v ? 'on' : ''}" data-act="setLang" data-v="${v}"><div class="grow"><div class="t" style="${v === 'ar' ? 'font-family:var(--font-ar)' : ''}">${t}</div><div class="s">${s}</div></div><span class="radio ${state.lang === v ? 'on' : ''}"></span></button>`).join('')}</div>
      <p class="foot">This prototype’s inner screens are shown in English for review. The welcome screen demonstrates all three languages.</p>` }),
  region: () => ({ title: 'Region', body: `<div class="list">${REGIONS.filter(r => r.id !== 'all').map(r => `<button class="row ${r.id === 'fes' ? 'on' : ''}" data-close><div class="grow"><div class="t">${r.name}</div></div><span class="radio ${r.id === 'fes' ? 'on' : ''}"></span></button>`).join('')}</div>` }),
  ranking: () => ({ title: 'How farms are ranked', body: `
      <div class="card" style="padding:6px 16px">
        <div class="factor"><div class="fi" style="background:var(--brand-soft);color:var(--brand)">${icon('pin', 20)}</div><div class="grow"><div class="ft">Distance from you</div><div class="fs">Closer farms first — fresher produce</div></div></div>
        <div class="factor"><div class="fi" style="background:var(--saffron-soft);color:#A86F12">${icon('star', 20)}</div><div class="grow"><div class="ft">Ratings from real deals</div><div class="fs">Only after a completed order</div></div></div>
        <div class="factor"><div class="fi" style="background:var(--sky-soft);color:var(--sky)">${icon('scale', 20)}</div><div class="grow"><div class="ft">Match with your request</div><div class="fs">Quantity, period and price</div></div></div>
      </div>
      <div class="note mt12">${icon('shield', 18)}<div><b>No farm can pay for a higher position.</b> There are no ads or sponsored results.</div></div>
      <button class="btn btn-primary mt16" data-close>Got it</button>` }),
};
