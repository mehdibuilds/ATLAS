/* Atlas Harvest — prototype engine
   Springs (Apple-style damping/response), interruptible push/pop, edge swipe-back
   with velocity handoff & momentum projection, draggable sheets, presentation shell. */

const REQ_TEXT = {
  FRx1: 'Farmers and buyers sign up for free and log in; farmers give only a verified phone number, location, and crops.',
  FRx2: 'Anyone can view crop information and price ranges for a crop and region without registering.',
  FRx3: 'Predict the yield of each farmer’s crops before the season starts.',
  FRx4: 'Predict a price range for each crop and region.',
  FRx5: 'Buyers enter a crop, period, and quantity, then see the predicted availability.',
  FRx6: 'Show past predictions next to the real market prices.',
  FRx7: 'Farmers add and update their crops and planted land.',
  FRx8: 'Farmers list vegetables, eggs, fertilizers, and natural sprays, each with a price and quantity.',
  FRx9: 'Users search for a crop by name and view its details.',
  FRx10: 'Buyers find farms offering a crop and filter them by location, expected quantity, and price.',
  FRx11: 'Show each farm’s profile, with the farmer’s name, location, and growing methods.',
  FRx12: 'Show each crop’s farm, harvest period, expected quantity, and price so buyers can compare farms side by side.',
  FRx13: 'Display a “Verified” badge on farms and buyers once an administrator has approved them.',
  FRx14: 'Show buyer profiles with their ratings and farmers’ comments.',
  FRx15: 'Buyers post a request with the crop, quantity, and period they need.',
  FRx16: 'Notify farmers when a buyer requests one of their crops and show the request details.',
  FRx17: 'Farmers offer all or part of a crop, with their own price, delivery date, and payment terms, including payment on delivery.',
  FRx18: 'Buyers accept or decline a farmer’s offer.',
  FRx19: 'Buyers reserve or pre-order a quantity of a crop for a chosen period.',
  FRx20: 'Customers buy from several farms in one order and choose a delivery date and time slot at checkout.',
  FRx21: 'Show one summary of farm, crop, quantity, price, date, and payment terms before a deal or reservation is confirmed.',
  FRx22: 'Save confirmed deals and reservations in the user’s account and let buyers change or cancel upcoming reservations.',
  FRx23: 'Show farmers the total pre-ordered quantity of each product for the coming week.',
  FRx24: 'Farmers confirm delivery and payment.',
  FRx25: 'Customers rate farms and farmers rate buyers, with comments, after a completed order or deal.',
  NFRx1: 'Opens in Arabic with Darija-friendly wording, offers French and English, uses large buttons and short forms. (Usability)',
  NFRx2: 'Search results and price ranges within 3 seconds. (Performance)',
  NFRx4: 'Encrypt credentials and personal data; restrict each user to their own account information. (Security)',
  NFRx6: 'Prices in Moroccan dirhams, quantities in kg or tonnes, every prediction with its period and region. (Operational)',
  NFRx8: '“Bio” label only on products from farms holding a valid organic certificate. (Regulatory)',
  NFRx9: 'No farm can pay for a higher position in search results. (Ethical)',
  NFRx10: 'Protect customers’ personal data in line with Moroccan data protection law. (Legislative)',
  UN1: 'Find, search, filter, and compare farms for a crop in one place',
  UN2: 'Know who grows the food and how',
  UN3: 'Know in advance what will be available, how much and when',
  UN4: 'Reserve produce before harvest, and change or cancel the reservation',
  UN5: 'Buy from several farms in one order, delivered on a chosen date',
  UN6: 'Post what I need so farmers come to me',
  UN7: 'Trust the other side through verified accounts, ratings and comments',
  UN8: 'See predicted price ranges by crop and region',
  UN9: 'See crop info and prices without registering',
  UN10: 'See how accurate past predictions were',
  UN11: 'Register quickly, for free, with minimal information',
  UN12: 'Confirm every deal in one clear summary',
  UN13: 'Get a predicted yield before the season',
  UN14: 'Know demand ahead (requests and pre-orders) to plan the harvest',
  UN15: 'Offer all or part of a crop on my own terms, including payment on delivery',
  UN16: 'List and manage all my products from a phone, and reach more buyers',
};

const FLOWS = {
  guest: { label: 'Guest & sign-up', color: '#E09A26' },
  farmer: { label: 'Farmer', color: '#1E7A52' },
  buyer: { label: 'Buyer', color: '#2E6BD6' },
  shared: { label: 'Shared', color: '#8A5CC9' },
};
const ORDER = Object.keys(SCREENS);

/* ---------------- Spring ----------------
   Apple’s designer-friendly parameters: damping ratio + response (s). */
class Spring {
  constructor(value = 0) { this.x = value; this.v = 0; this.raf = 0; this.running = false; }
  to(target, { response = 0.4, damping = 1, velocity, precision = 0.001, onUpdate, onDone } = {}) {
    if (velocity !== undefined) this.v = velocity;
    cancelAnimationFrame(this.raf);
    this.target = target; this.onUpdate = onUpdate; this.onDone = onDone; this.running = true;
    const k = Math.pow((2 * Math.PI) / response, 2);
    const c = (4 * Math.PI * damping) / response;
    let last = performance.now();
    const step = (now) => {
      const dt = Math.min(0.064, (now - last) / 1000); last = now;
      const n = Math.max(1, Math.ceil(dt / 0.004)), h = dt / n;
      for (let i = 0; i < n; i++) {
        const a = -k * (this.x - target) - c * this.v;
        this.v += a * h; this.x += this.v * h;
      }
      if (Math.abs(this.x - target) < precision && Math.abs(this.v) < precision * 10) {
        this.x = target; this.v = 0; this.running = false;
        onUpdate && onUpdate(this.x); onDone && onDone();
        return;
      }
      onUpdate && onUpdate(this.x);
      this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  finish() {
    if (!this.running) return;
    cancelAnimationFrame(this.raf); this.running = false;
    this.x = this.target; this.v = 0;
    this.onUpdate && this.onUpdate(this.x); this.onDone && this.onDone();
  }
  stop() { cancelAnimationFrame(this.raf); this.running = false; }
}
// Apple’s momentum projection (exponential deceleration)
const project = (v, d = 0.998) => ((v / 1000) * d) / (1 - d);
const rubber = (x, dim, c = 0.55) => (x * dim * c) / (dim + c * Math.abs(x));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- DOM refs ---------------- */
const $ = (s, r = document) => r.querySelector(s);
const shell = $('#shell');
const root = $('#screen');
const viewport = $('#viewport');
let scale = 1;

/* ---------------- Rendering ---------------- */
function buildScreen(id, params = {}) {
  const d = SCREENS[id];
  const p = { ...(d.params || {}), ...params };
  const out = d.render(p);
  const el = document.createElement('div');
  el.className = `screen ${out.cls || ''}`;
  el.dataset.id = id;
  el.innerHTML = `${out.nav || ''}<div class="content ${out.contentCls || ''}">${out.body}</div>${out.footer || ''}${out.tab || ''}`;
  return { el, p };
}
const segIndex = (sg) => [...sg.querySelectorAll('button')].findIndex(b => b.classList.contains('on'));
function animateThumb(th, from, to) {
  th.style.transform = `translateX(${to * 100}%)`;
  if (reduceMotion || from === to || from < 0) return;
  const s = new Spring(from);
  s.to(to, { response: 0.34, damping: 1, precision: 0.002, onUpdate: v => { th.style.transform = `translateX(${v * 100}%)`; } });
}
function updateEl(entry) {
  const content = entry.el.querySelector('.content');
  const st = content ? content.scrollTop : 0;
  const prevSegs = [...entry.el.querySelectorAll('.seg')].map(segIndex);
  const { el } = buildScreen(entry.id, entry.params);
  const keep = ['scrolled', 'is-top'].filter(c => entry.el.classList.contains(c));
  entry.el.className = [el.className, ...keep].join(' ');
  entry.el.dataset.id = entry.id;
  entry.el.innerHTML = el.innerHTML;
  const c2 = entry.el.querySelector('.content');
  if (c2) c2.scrollTop = st;
  [...entry.el.querySelectorAll('.seg')].forEach((sg, k) => {
    const th = sg.querySelector('.seg-thumb');
    if (th && prevSegs[k] != null) animateThumb(th, prevSegs[k], segIndex(sg));
  });
  onScroll(entry.el);
}

/* ---------------- Navigation stack ---------------- */
const stack = [];
const navAnim = { spring: new Spring(0), busy: false };
const topEntry = () => stack[stack.length - 1];

function setStatus() {
  const t = topEntry(); if (!t) return;
  root.classList.toggle('status-light', SCREENS[t.id].status === 'light');
}
function afterChange() {
  setStatus();
  stack.forEach((s, i) => s.el.classList.toggle('is-top', i === stack.length - 1 && i > 0));
  syncShell();
  const af = topEntry().el.querySelector('[data-autofocus]');
  if (af && !matchMedia('(pointer: coarse)').matches) setTimeout(() => af.focus({ preventScroll: true }), 50);
  try { history.replaceState(null, '', '#' + topEntry().id); } catch (e) {}
}
function W() { return viewport.clientWidth || 393; }

function applyProgress(prev, next, p) {
  const w = W();
  next.el.style.transform = `translate3d(${(1 - p) * w}px,0,0)`;
  if (prev) { prev.el.style.transform = `translate3d(${-0.3 * w * p}px,0,0)`; prev.el.style.setProperty('--dim', (0.08 * p).toFixed(3)); }
}

function push(id, params = {}) {
  navAnim.spring.finish();
  const prev = topEntry();
  const { el, p } = buildScreen(id, params);
  const entry = { id, params: p, el };
  viewport.appendChild(el);
  stack.push(entry);
  onScroll(el);
  afterChange();
  if (reduceMotion) {
    el.style.opacity = 0;
    navAnim.spring.x = 0;
    navAnim.spring.to(1, { response: 0.25, onUpdate: v => { el.style.opacity = v; }, onDone: () => { if (prev) prev.el.style.visibility = 'hidden'; } });
    return;
  }
  navAnim.pair = { prev, cur: entry, kind: 'push' };
  navAnim.spring.x = 0; navAnim.spring.v = 0;
  applyProgress(prev, entry, 0);
  navAnim.spring.to(1, {
    response: 0.42, damping: 1,
    onUpdate: v => applyProgress(prev, entry, v),
    onDone: () => { if (prev) { prev.el.style.visibility = 'hidden'; prev.el.style.transform = ''; prev.el.style.setProperty('--dim', 0); } el.style.transform = ''; },
  });
}

function pop(velocity = 0, fromP = null) {
  if (stack.length < 2) return;
  const sp = navAnim.spring;
  const reversing = sp.running && !reduceMotion && navAnim.pair && navAnim.pair.kind === 'push' && navAnim.pair.cur === topEntry();
  if (!reversing) sp.finish();
  const cur = stack.pop();
  const prev = topEntry();
  prev.el.style.visibility = '';
  if (!reversing) updateEl(prev);
  afterChange();
  navAnim.pair = { prev, cur, kind: 'pop' };
  const done = () => { cur.el.remove(); prev.el.style.transform = ''; prev.el.style.setProperty('--dim', 0); };
  if (reduceMotion) {
    navAnim.spring.x = 1;
    navAnim.spring.to(0, { response: 0.22, onUpdate: v => { cur.el.style.opacity = v; }, onDone: done });
    return;
  }
  if (fromP != null) { sp.x = fromP; sp.v = velocity; }      // hand-off from a gesture
  else if (!reversing) { sp.x = 1; sp.v = 0; }               // reversing keeps live value + velocity
  applyProgress(prev, cur, sp.x);
  sp.to(0, { response: 0.42, damping: 1, onUpdate: v => applyProgress(prev, cur, v), onDone: done });
}

function chainFor(id) {
  const chain = [];
  let cur = id;
  while (cur) { chain.unshift(cur); const p = SCREENS[cur].parent; cur = typeof p === 'function' ? p() : p; }
  return chain;
}
function setStack(ids, paramsFor = {}, fade = true) {
  navAnim.spring.finish();
  closeSheet(true);
  const old = stack.splice(0);
  ids.forEach((id, i) => {
    const { el, p } = buildScreen(id, paramsFor[id] || {});
    if (i < ids.length - 1) el.style.visibility = 'hidden';
    viewport.appendChild(el);
    stack.push({ id, params: p, el });
    onScroll(el);
  });
  const t = topEntry();
  if (fade && old.length && !reduceMotion) {
    t.el.style.opacity = 0;
    const s = new Spring(0);
    s.to(1, { response: 0.28, onUpdate: v => { t.el.style.opacity = v; }, onDone: () => { t.el.style.opacity = ''; old.forEach(o => o.el.remove()); } });
  } else old.forEach(o => o.el.remove());
  afterChange();
}
function jumpTo(id, params) {
  const d = SCREENS[id];
  if (d.role) state.role = (id === 'account' && state.role === 'buyer') ? 'buyer' : d.role;
  if (d.flow === 'guest') state.role = 'guest';
  setStack(chainFor(id), params ? { [id]: params } : {});
}
function switchTab(id) {
  if (topEntry().id === id && stack.length === 1) { const c = topEntry().el.querySelector('.content'); c && c.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  setStack([id], {}, false);
}
function replaceTop(id, params) {
  const t = topEntry();
  t.id = id; t.params = { ...(SCREENS[id].params || {}), ...params };
  updateEl(t);
  afterChange();
}
function refresh() { const t = topEntry(); if (t) updateEl(t); syncBadges(); }
function syncBadges() { /* tab badges re-render with the screen */ }

/* ---------------- Large title collapse ---------------- */
function onScroll(screenEl) {
  const c = screenEl.querySelector('.content');
  if (!c) return;
  screenEl.classList.toggle('scrolled', c.scrollTop > (screenEl.querySelector('.large-title, .crop-hero, .greeting, .farm-cover') ? 44 : 2));
}
viewport.addEventListener('scroll', (e) => {
  const sc = e.target.closest && e.target.closest('.screen');
  if (sc && e.target.classList.contains('content')) onScroll(sc);
}, true);

/* ---------------- Edge swipe back ---------------- */
(function edgeSwipe() {
  let g = null;
  viewport.addEventListener('pointerdown', (e) => {
    if (stack.length < 2 || sheet.layer) return;
    const sp = navAnim.spring;
    const midPush = sp.running && navAnim.pair && navAnim.pair.kind === 'push' && navAnim.pair.cur === topEntry();
    if (sp.running && !midPush) return;
    const base = midPush ? sp.x : 1;
    const r = viewport.getBoundingClientRect();
    const x = (e.clientX - r.left) / scale;
    const edge = (1 - base) * W();                 // leading edge of the top screen, wherever it is now
    if (x < edge - 16 || x > edge + (midPush ? 48 : 28)) return;
    g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, active: false, hist: [], base, midPush };
  });
  window.addEventListener('pointermove', (e) => {
    if (!g || e.pointerId !== g.id) return;
    const dx = (e.clientX - g.x0) / scale, dy = (e.clientY - g.y0) / scale;
    if (!g.active) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { g = null; return; }
      if (dx > 10 || (g.midPush && Math.abs(dx) > 4)) {
        g.active = true; g.xa = dx;
        if (g.midPush) { g.base = navAnim.spring.x; navAnim.spring.stop(); }
        try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
      } else return;
    }
    const w = W();
    const p = Math.max(0, Math.min(1, g.base - (dx - g.xa) / w));
    g.p = p;
    g.hist.push({ t: performance.now(), x: dx });
    if (g.hist.length > 6) g.hist.shift();
    const cur = topEntry(), prev = stack[stack.length - 2];
    prev.el.style.visibility = '';
    applyProgress(prev, cur, p);
  });
  const end = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const was = g; g = null;
    if (!was.active) return;
    const h = was.hist; let vx = 0;
    if (h.length > 1) { const a = h[0], b = h[h.length - 1]; vx = ((b.x - a.x) / Math.max(1, b.t - a.t)) * 1000; }
    const w = W();
    const traveled = (1 - was.p) * w;
    const projected = traveled + project(vx, 0.99);
    const cur = topEntry(), prev = stack[stack.length - 2];
    if (projected > w * 0.45) {
      pop(-vx / w, was.p);
    } else {
      navAnim.pair = { prev, cur, kind: 'push' };
      navAnim.spring.x = was.p; navAnim.spring.v = -vx / w;
      navAnim.spring.to(1, { response: 0.38, damping: 1, onUpdate: v => applyProgress(prev, cur, v), onDone: () => { prev.el.style.visibility = 'hidden'; prev.el.style.transform = ''; cur.el.style.transform = ''; } });
    }
  };
  window.addEventListener('pointerup', end);
  window.addEventListener('pointercancel', end);
})();

/* ---------------- Sheets ---------------- */
const sheet = { layer: null, el: null, spring: new Spring(0), h: 0, name: null, params: null };
function openSheet(name, params = {}) {
  if (sheet.layer || sheet.closing) closeSheet(true);
  const s = SHEETS[name](params);
  const layer = document.createElement('div');
  layer.className = 'sheet-layer';
  layer.innerHTML = `<div class="scrim" data-close></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${s.title}"><div class="sheet-grab"></div><div class="sheet-head"><h3>${s.title}</h3><button class="sheet-close" data-close aria-label="Close">${icon('x', 16)}</button></div><div class="sheet-body">${s.body}</div></div>`;
  root.appendChild(layer);
  root.classList.add('sheet-open');
  Object.assign(sheet, { layer, el: layer.querySelector('.sheet'), name, params });
  sheet.h = sheet.el.offsetHeight;
  const scrim = layer.querySelector('.scrim');
  const apply = (y) => { sheet.el.style.transform = `translate3d(0,${y}px,0)`; scrim.style.opacity = Math.max(0, Math.min(1, 1 - y / sheet.h)); };
  sheet.apply = apply;
  if (reduceMotion) { apply(0); return; }
  sheet.spring.x = sheet.h; sheet.spring.v = 0; apply(sheet.h);
  sheet.spring.to(0, { response: 0.38, damping: 1, precision: 0.3, onUpdate: apply });
  bindSheetDrag();
}
function refreshSheet() {
  if (!sheet.layer) return;
  const s = SHEETS[sheet.name](sheet.params);
  const body = sheet.layer.querySelector('.sheet-body');
  const st = body.scrollTop;
  body.innerHTML = s.body; body.scrollTop = st;
}
function closeSheet(instant = false, velocity = 0) {
  if (instant && sheet.closing) { sheet.spring.stop(); sheet.closing.remove(); sheet.closing = null; }
  if (!sheet.layer) return;
  const layer = sheet.layer; const apply = sheet.apply;
  sheet.layer = null;
  root.classList.remove('sheet-open');
  if (instant || reduceMotion) { sheet.spring.stop(); layer.remove(); return; }
  sheet.closing = layer;
  layer.style.pointerEvents = 'none';           // scrim lets taps through…
  layer.querySelector('.sheet').style.pointerEvents = 'auto'; // …but the sheet itself can be grabbed back
  sheet.spring.to(sheet.h + 40, { response: 0.34, damping: 1, velocity: velocity || sheet.spring.v, precision: 0.5, onUpdate: apply,
    onDone: () => { if (sheet.closing === layer) { sheet.closing = null; layer.remove(); } } });
}
function bindSheetDrag() {
  const el = sheet.el; let g = null;
  const start = (e) => {
    const layer = el.parentNode;
    if (sheet.closing === layer) {               // caught mid-dismiss: follow the finger from here
      sheet.spring.stop();
      sheet.closing = null; sheet.layer = layer;
      layer.style.pointerEvents = '';
      root.classList.add('sheet-open');
      g = { id: e.pointerId, y0: e.clientY, base: sheet.spring.x, hist: [], active: true };
      el.setPointerCapture(e.pointerId);
      return;
    }
    const body = el.querySelector('.sheet-body');
    const onHandle = e.target.closest('.sheet-grab, .sheet-head');
    if (!onHandle && body.scrollTop > 0) return;
    if (e.target.closest('input, button:not(.sheet-close), .chip, .stepper') && !onHandle) return;
    sheet.spring.stop();
    g = { id: e.pointerId, y0: e.clientY, base: sheet.spring.x, hist: [], active: !!onHandle };
  };
  el.addEventListener('pointerdown', start);
  el.addEventListener('pointermove', (e) => {
    if (!g || e.pointerId !== g.id) return;
    let dy = (e.clientY - g.y0) / scale;
    if (!g.active) { if (dy > 8) { g.active = true; el.setPointerCapture(e.pointerId); } else if (dy < -4) { g = null; return; } else return; }
    let y = g.base + dy;
    if (y < 0) y = rubber(y, sheet.h); // resist above the top
    sheet.spring.x = y; sheet.apply(y);
    g.hist.push({ t: performance.now(), y: dy }); if (g.hist.length > 6) g.hist.shift();
  });
  const end = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const was = g; g = null;
    if (!was.active) return;
    const h = was.hist; let vy = 0;
    if (h.length > 1) { const a = h[0], b = h[h.length - 1]; vy = ((b.y - a.y) / Math.max(1, b.t - a.t)) * 1000; }
    const projected = sheet.spring.x + project(vy, 0.99);
    if (projected > sheet.h * 0.5) closeSheet(false, vy);
    else sheet.spring.to(0, { response: 0.32, damping: Math.abs(vy) > 300 ? 0.82 : 1, velocity: vy, precision: 0.3, onUpdate: sheet.apply });
  };
  el.addEventListener('pointerup', end);
  el.addEventListener('pointercancel', end);
}

/* ---------------- HUD toast ---------------- */
let hudTimer;
function toast(msg, ic = 'check') {
  let hud = root.querySelector('.hud');
  if (!hud) { hud = document.createElement('div'); hud.className = 'hud'; root.appendChild(hud); }
  hud.innerHTML = `<div class="hud-in"><span class="hud-ic">${icon(ic, 15)}</span><span>${msg}</span></div>`;
  const inner = hud.firstChild;
  const island = !isMobile();
  const w = hud.offsetWidth;
  const sx0 = island ? Math.min(1, 124 / w) : 0.92;
  const s = hud._s || (hud._s = new Spring(0));
  const apply = v => {
    const sx = sx0 + (1 - sx0) * v;
    if (island) {
      // starts as the island itself, stretches open, content fades in once there's room
      hud.style.opacity = 1;
      hud.style.transform = `translateX(-50%) scaleX(${sx})`;
      inner.style.transform = `scaleX(${1 / sx})`;
      inner.style.opacity = Math.max(0, Math.min(1, (v - 0.4) / 0.6));
    } else {
      hud.style.opacity = Math.max(0, Math.min(1, v));
      hud.style.transform = `translateX(-50%) translateY(${(1 - v) * -10}px) scale(${sx})`;
    }
  };
  root.classList.add('hud-on');
  s.to(1, { response: 0.42, damping: 1, onUpdate: apply });
  if (navigator.vibrate) try { navigator.vibrate(10); } catch (e) {}
  clearTimeout(hudTimer);
  hudTimer = setTimeout(() => { s.to(0, { response: 0.36, damping: 1, onUpdate: apply, onDone: () => { hud.style.opacity = 0; } }); root.classList.remove('hud-on'); }, 1900);
}

/* ---------------- Actions ---------------- */
const num = (v) => parseFloat(v);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const toggleIn = (arr, v) => { const i = arr.indexOf(v); i >= 0 ? arr.splice(i, 1) : arr.push(v); };

const ACTIONS = {
  lang: (v) => { state.lang = v; state.langTouched = true; refresh(); },
  setLang: (v) => { state.lang = v; refreshSheet(); refresh(); toast(`Language: ${{ ar: 'العربية', fr: 'Français', en: 'English' }[v]}`, 'globe'); },
  asGuest: () => { state.role = 'guest'; },
  login: () => { state.role = 'farmer'; setStack(['farmerHome']); toast('Welcome back, Youssef'); },
  region: (v) => { state.region = v; refresh(); },
  replaceParams: (v, el) => { const t = topEntry(); t.params = { ...t.params, ...JSON.parse(el.dataset.params) }; updateEl(t); },
  signupRole: (v) => { state.signupRole = v; refresh(); },
  sendCode: () => { state.codeSent = true; state.code = ''; refresh(); toast('Code sent by SMS', 'phone'); setTimeout(() => { const i = topEntry().el.querySelector('[data-input="code"]'); i && !matchMedia('(pointer: coarse)').matches && i.focus(); }, 60); },
  autofill: () => fillCode(),
  verify: () => fillCode(),
  setupCrop: (v) => { toggleIn(state.setupCrops, v); refresh(); },
  finishSetup: () => { state.role = 'farmer'; state.codeSent = false; state.code = ''; setStack(['farmerHome']); toast('Your farm is ready'); },
  farmTab: (v) => replaceTop(v === 'crops' ? 'myCrops' : 'myProducts'),
  productCat: (v) => { state.productCat = v; refresh(); },
  toggleListed: (v) => { state.listed[v] = !state.listed[v]; refresh(); },
  acCrop: (v) => { state.addCrop.crop = v; state.addCrop.touched = true; if (!state.addCrop.haTouched) state.addCrop.ha = 2; refresh(); },
  acHa: (v) => { const t = topEntry(); const fl = FIELDS.find(f => f.id === t.params.edit); if (!state.addCrop.touched && fl) { state.addCrop.crop = fl.crop; state.addCrop.ha = fl.ha; } state.addCrop.touched = true; state.addCrop.ha = clamp(state.addCrop.ha + num(v), 0.5, 50); refresh(); },
  acIrr: (v) => { state.addCrop.irrigation = v; refresh(); },
  acMethod: (v) => { toggleIn(state.addCrop.methods, v); refresh(); },
  saveCrop: () => { state.addCrop.touched = false; pop(); setTimeout(() => toast('Crop saved · prediction updated'), 200); },
  apCat: (v) => { state.addProduct.cat = v; refresh(); },
  saveProduct: () => { pop(); setTimeout(() => toast('Product listed'), 200); },
  reqTab: (v) => { state.reqTab = v; refresh(); },
  declineReq: () => { pop(); setTimeout(() => toast('Request declined', 'x'), 200); },
  offerMode: (v) => { state.offer.mode = v; refresh(); },
  offerPrice: (v) => { state.offer.price = Math.round(clamp(state.offer.price + num(v), 1, 50) * 10) / 10; refresh(); },
  offerDay: (v) => { state.offer.day = +v; refresh(); },
  offerPay: (v) => { state.offer.pay = v; refresh(); },
  toggleConfirm: () => { state.offer.confirm = !state.offer.confirm; refresh(); },
  sendOffer: (v) => { if (!state.offerSent.includes(v)) state.offerSent.push(v); state.newRequests = Math.max(0, state.newRequests - 1); state.reqTab = 'offered'; setStack(['requests']); toast('Offer sent to buyer'); },
  dealTab: (v) => { state.dealTab = v; refresh(); },
  dealNext: () => { state.dealStep++; refresh(); toast(state.dealStep === 2 ? 'Delivery confirmed' : 'Payment confirmed', state.dealStep === 2 ? 'truck' : 'cash'); },
  rate: (v) => { state.rating = +v; refresh(); },
  rateTag: (v) => { toggleIn(state.ratingTags, v); refresh(); },
  submitRating: () => { if (topEntry().id === 'rateBuyer') state.dealStep = 4; state.rating = 0; state.ratingTags = []; pop(); setTimeout(() => toast('Thanks for your rating', 'starF'), 200); },
  avCrop: (v) => { state.avail.crop = v; refreshSheet(); },
  avPeriod: (v) => { state.avail.period = v; refreshSheet(); },
  avQty: (v) => { state.avail.qty = clamp(state.avail.qty + num(v), 100, 50000); refreshSheet(); },
  avGo: () => { closeSheet(); const c = state.avail.crop; setTimeout(() => { if (topEntry().id === 'cropDetail') { replaceTop('cropDetail', { crop: c }); push('farmsList', { crop: c }); } else push('farmsList', { crop: c }); }, 120); },
  toggleBio: () => { state.farmFilter.bio = !state.farmFilter.bio; refresh(); refreshSheet(); },
  toggleCompare: (v) => { toggleIn(state.compare, v); refresh(); },
  resWeek: (v) => { state.reserve.week = +v; refresh(); },
  resQty: (v) => { state.reserve.qty = clamp(state.reserve.qty + num(v), 50, 20000); refresh(); },
  resQtySet: (v) => { state.reserve.qty = +v; refresh(); },
  addReservation: (v, el) => {
    const { farm, crop, price } = JSON.parse(el.dataset.params);
    state.cart.push({ farm, crop, qty: state.reserve.qty, price, week: RES_WEEKS[state.reserve.week].replace('Week of ', '') });
    state.role = 'buyer'; setStack(['cart']); toast('Reservation added to cart', 'cart');
  },
  cartQty: (v, el) => {
    const it = state.cart[+v]; const step = it.qty >= 100 ? 50 : 5;
    if (+el.dataset.d < 0 && it.qty <= step) { state.cart.splice(+v, 1); toast('Removed from cart', 'trash'); }
    else it.qty = Math.max(step, it.qty + step * +el.dataset.d);
    refresh();
  },
  delDay: (v) => { state.delivery.day = +v; refresh(); },
  delSlot: (v) => { state.delivery.slot = +v; refresh(); },
  payMethod: (v) => { state.payMethod = v; refresh(); },
  placeOrder: () => { setStack(['orderSuccess']); if (navigator.vibrate) try { navigator.vibrate([12, 40, 12]); } catch (e) {} },
  prCrop: (v) => { state.postReq.crop = v; refresh(); },
  prQty: (v) => { state.postReq.qty = clamp(state.postReq.qty + num(v), 50, 50000); refresh(); },
  prWeekly: () => { state.postReq.weekly = !state.postReq.weekly; refresh(); },
  prPeriod: (v) => { state.postReq.period = v; refresh(); },
  postRequest: () => { pop(); setTimeout(() => toast('Request posted · 23 farms notified', 'bell'), 200); },
  declineOffer: (v) => {
    const card = topEntry().el.querySelector(`[data-offer="${v}"]`);
    if (card) { card.style.maxHeight = card.offsetHeight + 'px'; requestAnimationFrame(() => card.classList.add('collapse-out')); }
    state.offers[v].status = 'declined';
    setTimeout(() => toast('Offer declined', 'x'), 150);
  },
  acceptOffer: (v) => { state.offers[v].status = 'accepted'; closeSheet(); setTimeout(() => { refresh(); toast('Deal confirmed'); }, 180); },
  ordersTab: (v) => { state.ordersTab = v; refresh(); },
  rvWeek: (v) => { state.resv.week = +v; refresh(); },
  rvQty: (v) => { state.resv.qty = clamp(state.resv.qty + num(v), 50, 20000); refresh(); },
  saveResv: () => { pop(); setTimeout(() => toast('Reservation updated'), 200); },
  cancelResv: () => { state.resv.cancelled = true; closeSheet(); setTimeout(() => { pop(); setTimeout(() => toast('Reservation cancelled', 'x'), 200); }, 200); },
  switchRole: () => { state.role = state.role === 'buyer' ? 'farmer' : 'buyer'; setStack([state.role === 'buyer' ? 'buyerHome' : 'farmerHome']); toast(`Switched to ${state.role} view`, 'swap'); },
  showIndex: () => { if (isMobile()) openSheet('index'); else setMode('gallery'); },
  toast: (v) => toast(v, 'location'),
  noop: () => {},
};

if (typeof AGENT_ACTIONS !== 'undefined') Object.assign(ACTIONS, AGENT_ACTIONS);

function fillCode() {
  const target = '482913';
  let i = state.code.length;
  if (i >= 6) return proceedAfterVerify();
  const tick = () => {
    state.code = target.slice(0, ++i); refresh();
    if (i < 6) setTimeout(tick, 70); else setTimeout(proceedAfterVerify, 380);
  };
  tick();
}
function proceedAfterVerify() {
  if (state.signupRole === 'farmer') push('farmerSetup');
  else { state.role = 'buyer'; state.codeSent = false; state.code = ''; setStack(['buyerHome']); toast('Welcome to Atlas Harvest'); }
}

/* Mobile screen index sheet */
SHEETS.index = () => ({ title: 'All screens', body: Object.entries(FLOWS).map(([fk, f]) => `
  <div class="overline" style="display:flex;align-items:center;gap:8px"><span style="width:8px;height:8px;border-radius:50%;background:${f.color}"></span>${f.label}</div>
  <div class="list">${ORDER.filter(id => SCREENS[id].flow === fk).map(id => `<button class="row" data-jump="${id}"><span class="tiny num" style="width:20px">${String(ORDER.indexOf(id) + 1).padStart(2, '0')}</span><div class="grow"><div class="t" style="font-size:16px">${SCREENS[id].title}</div></div><span class="chev">${icon('chevR', 18)}</span></button>`).join('')}</div>`).join('') });

/* ---------------- Event delegation ---------------- */
root.addEventListener('click', (e) => {
  const t = e.target.closest('[data-go],[data-back],[data-tab],[data-reset],[data-sheet],[data-act],[data-close],[data-jump]');
  if (!t || !root.contains(t)) return;
  const params = t.dataset.params ? JSON.parse(t.dataset.params) : {};
  if (t.dataset.act !== undefined && ACTIONS[t.dataset.act]) ACTIONS[t.dataset.act](t.dataset.v, t);
  if (t.dataset.go) { if (sheet.layer) closeSheet(); push(t.dataset.go, params); }
  else if (t.dataset.back !== undefined) pop();
  else if (t.dataset.tab) switchTab(t.dataset.tab);
  else if (t.dataset.reset) { if (t.dataset.reset === 'welcome') state.role = 'guest'; setStack([t.dataset.reset]); }
  else if (t.dataset.sheet) openSheet(t.dataset.sheet, params);
  else if (t.dataset.close !== undefined) closeSheet();
  else if (t.dataset.jump) { closeSheet(true); jumpTo(t.dataset.jump); }
});

root.addEventListener('input', (e) => {
  const t = e.target; const k = t.dataset.input; if (!k) return;
  if (k === 'priceQuery' || k === 'searchQ') {
    state[k] = t.value;
    const pos = t.selectionStart;
    refresh();
    const n = topEntry().el.querySelector(`[data-input="${k}"]`); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (_) {} }
  } else if (k === 'code') {
    state.code = t.value.replace(/\D/g, '').slice(0, 6);
    refresh();
    const n = topEntry().el.querySelector('[data-input="code"]'); n && n.focus();
    if (state.code.length === 6) setTimeout(proceedAfterVerify, 380);
  } else if (k === 'offerQty') {
    // update in place so dragging stays smooth
    state.offer.qty = +t.value;
    const r = REQS.find(x => x.id === topEntry().params.id) || REQS[0];
    t.style.setProperty('--pct', ((t.value - 100) / (r.qty - 100)) * 100 + '%');
    const el = topEntry().el;
    el.querySelector('[data-bind="offerQty"]').innerHTML = `${fmt.n(t.value)} <small>kg</small>`;
    el.querySelector('[data-bind="offerTotal"]').textContent = fmt.mad(t.value * state.offer.price, 0);
    el.querySelector('.cta-meta span').textContent = `${fmt.qty(+t.value)} × ${fmt.n(state.offer.price, 2)} MAD`;
  } else if (k === 'maxKm') {
    state.farmFilter.maxKm = +t.value;
    t.style.setProperty('--pct', ((t.value - 25) / 675) * 100 + '%');
    const lab = sheet.layer && sheet.layer.querySelector('.flabel'); if (lab) lab.textContent = `Distance · within ${t.value} km`;
  }
});
root.addEventListener('change', (e) => { if (e.target.dataset.input === 'maxKm') refresh(); });
document.addEventListener('touchstart', () => {}, { passive: true }); // enables :active on iOS

/* ---------------- Presentation shell ---------------- */
const isMobile = () => matchMedia('(max-width: 899px)').matches;

function buildSidebar() {
  const html = Object.entries(FLOWS).map(([fk, f]) => `
    <div class="flow-group"><div class="flow-head"><span class="dot" style="background:${f.color}"></span>${f.label}</div>
    ${ORDER.filter(id => SCREENS[id].flow === fk).map(id => `<button class="side-item" data-side="${id}"><span class="num">${String(ORDER.indexOf(id) + 1).padStart(2, '0')}</span>${SCREENS[id].title}</button>`).join('')}</div>`).join('');
  $('#sideList').innerHTML = html;
  $('#sideList').addEventListener('click', (e) => {
    const b = e.target.closest('[data-side]'); if (!b) return;
    setMode('proto'); jumpTo(b.dataset.side);
  });
}
function buildGallery() {
  const saved = JSON.stringify(state);
  const g = $('#gallery');
  g.innerHTML = Object.entries(FLOWS).map(([fk, f]) => `
    <section class="gallery-section"><h3>${f.label}</h3><div class="gallery-grid">
    ${ORDER.filter(id => SCREENS[id].flow === fk).map(id => {
      const d = SCREENS[id];
      const prevRole = state.role;
      if (d.role) state.role = d.role;
      if (d.flow === 'guest') state.role = 'guest';
      const { el } = buildScreen(id);
      state.role = prevRole;
      return `<div class="g-item" data-side="${id}"><div class="g-frame"><div class="device-screen ${d.status === 'light' ? 'status-light' : ''}">${statusBarHTML()}${el.outerHTML}</div></div><div class="g-label"><b>${String(ORDER.indexOf(id) + 1).padStart(2, '0')} · ${d.title}</b>${(d.reqs || []).filter(r => r.startsWith('FR')).slice(0, 3).join(' · ')}</div></div>`;
    }).join('')}</div></section>`).join('');
  Object.assign(state, JSON.parse(saved));
  g.onclick = (e) => { const b = e.target.closest('[data-side]'); if (!b) return; setMode('proto'); jumpTo(b.dataset.side); };
}
function statusBarHTML() {
  return `<div class="statusbar"><span>9:41</span><span class="sb-r">
    <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor"><path d="M8 2.4c2.3 0 4.4.9 6 2.4l1.2-1.3A10.3 10.3 0 0 0 8 .6C5.2.6 2.7 1.7.8 3.5L2 4.8a8.6 8.6 0 0 1 6-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.7 6.7 0 0 0 8 4.2c-1.8 0-3.4.7-4.6 1.8l1.2 1.3C5.5 6.5 6.7 6 8 6zm0 3.6c.5 0 1 .2 1.3.5L8 11.5 6.7 10.1c.3-.3.8-.5 1.3-.5z"/></svg>
    <svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.8" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.5" fill="currentColor"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="currentColor" opacity=".45"/></svg>
  </span></div>`;
}
let galleryBuilt = false;
function setMode(m) {
  const segEl = $('#modeSeg');
  const from = segIndex(segEl);
  shell.classList.toggle('mode-gallery', m === 'gallery');
  document.querySelectorAll('#modeSeg button').forEach(b => b.classList.toggle('on', b.dataset.mode === m));
  animateThumb(segEl.querySelector('.seg-thumb'), from, segIndex(segEl));
  if (m === 'gallery') { buildGallery(); galleryBuilt = true; }
}
function syncShell() {
  const t = topEntry(); if (!t) return;
  const d = SCREENS[t.id];
  document.querySelectorAll('.side-item').forEach(b => b.classList.toggle('on', b.dataset.side === t.id));
  const on = document.querySelector('.side-item.on'); if (on) on.scrollIntoView({ block: 'nearest' });
  const ins = $('#inspector'); if (!ins) return;
  const n = ORDER.indexOf(t.id) + 1;
  const reqs = d.reqs || [];
  const group = (pfx, cls, title) => { const r = reqs.filter(x => x.startsWith(pfx)); return r.length ? `<div class="ins-h">${title}</div>${r.map(x => `<div class="req ${cls}"><b>${x}</b>${REQ_TEXT[x] || ''}</div>`).join('')}` : ''; };
  ins.innerHTML = `
    <div class="ins-num">Screen ${String(n).padStart(2, '0')} of ${ORDER.length}</div>
    <div class="ins-title">${d.title}</div>
    <span class="ins-flow"><span style="width:7px;height:7px;border-radius:50%;background:${FLOWS[d.flow].color}"></span>${FLOWS[d.flow].label} flow</span>
    <p class="ins-desc" style="margin-top:14px">${d.desc || ''}</p>
    ${group('FR', '', 'Functional requirements')}
    ${group('NFR', 'nfr', 'Non-functional requirements')}
    ${group('UN', 'un', 'User needs')}
    <div class="ins-nav"><button data-step="-1">${icon('chevL', 16)}Previous</button><button data-step="1">Next${icon('chevR', 16)}</button></div>
    <div class="ins-h">Try it</div>
    <ul class="ins-tips"><li>Every button works. Tap through the flows.</li><li>Swipe from the left edge to go back.</li><li>Drag sheets down to dismiss them.</li><li>Use <span class="kbd">←</span> <span class="kbd">→</span> to step through screens.</li></ul>`;
}
function step(dir) {
  const i = ORDER.indexOf(topEntry().id);
  const n = ORDER[(i + dir + ORDER.length) % ORDER.length];
  jumpTo(n);
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-step]'); if (b) step(+b.dataset.step); });
document.addEventListener('keydown', (e) => {
  if (e.target.matches('input, textarea')) return;
  if (e.key === 'ArrowRight') step(1);
  else if (e.key === 'ArrowLeft') step(-1);
  else if (e.key === 'Escape') { if (sheet.layer) closeSheet(); else pop(); }
});

/* Fit the device to the stage */
function fit() {
  const wrap = $('#deviceWrap'); const dev = $('#device');
  if (isMobile()) { scale = 1; dev.style.transform = ''; wrap.style.width = ''; wrap.style.height = ''; return; }
  const stage = $('#stageProto');
  const s = Math.min(1, (stage.clientHeight - 36) / 876, (stage.clientWidth - 40) / 417);
  scale = Math.max(0.5, s);
  dev.style.transform = `scale(${scale})`;
  wrap.style.width = 417 * scale + 'px';
  wrap.style.height = 876 * scale + 'px';
}
window.addEventListener('resize', fit);

/* ---------------- Boot ---------------- */
(function boot() {
  $('#statusbar').outerHTML = statusBarHTML();
  buildSidebar();
  document.querySelectorAll('#modeSeg button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  fit();
  const hash = location.hash.slice(1);
  const start = SCREENS[hash] ? hash : 'welcome';
  jumpTo(start);
  requestAnimationFrame(fit);
})();
