/* Atlas Assistant — a scripted, in-browser mockup of an agent.
   No AI calls: intents are matched from keywords and play out a script that
   shows the agent's steps, then performs real actions in the prototype
   (cart, requests, offers, listings) — always after the user confirms. */

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const chat = () => state.chat || (state.chat = { msgs: [], busy: false });
let _mid = 0;
const aiRole = () => (state.role === 'farmer' ? 'farmer' : 'buyer');

const SUGGEST = {
  buyer: [
    ['find', 'Find 800 kg of potatoes near Ifrane for late December'],
    ['price', 'What will tomatoes cost in January?'],
    ['request', 'Post a weekly request for 300 kg of tomatoes'],
  ],
  farmer: [
    ['harvest', 'What’s my predicted harvest this season?'],
    ['offer', 'Send Restaurant Dar Atlas an offer for their potatoes'],
    ['demand', 'What do buyers want this week?'],
    ['list', 'List 60 trays of eggs at 42 MAD'],
  ],
};
const USER_TEXT = {
  reserve: 'Reserve 800 kg from Ferme Azrou Verte',
  demand: 'What do buyers want this week?',
};
const VOICE = {
  buyer: { text: 'بغيت 800 كيلو ديال البطاطا قريب من إفران فآخر دجنبر', sub: 'I need 800 kg of potatoes near Ifrane in late December', intent: 'find' },
  farmer: { text: 'شحال غادي نجني هاد الموسم؟', sub: 'How much will I harvest this season?', intent: 'harvest' },
};

/* ---------- Rendering ---------- */
function aiAction(a) {
  const attrs = [
    a.act ? `data-act="${a.act}" data-v="${a.v || ''}"` : '',
    a.go ? `data-go="${a.go}" ${a.params ? P(a.params) : ''}` : '',
    a.tab ? `data-tab="${a.tab}"` : '',
  ].join(' ');
  return `<button class="ai-chip ${a.primary ? 'primary' : ''}" ${attrs}>${a.icon ? icon(a.icon, 15) : ''}${a.label}</button>`;
}
function aiCard(c) {
  if (c.type === 'farms') {
    return `<div class="ai-card">${c.farms.map((fid, i) => { const f = FARMS[fid]; const [price] = f.crops[c.crop];
      return `<button class="ai-farm" data-go="farmProfile" ${P({ id: fid, crop: c.crop })}>
        <span class="ai-thumb">${farmArt(f.art)}</span>
        <span class="grow"><span class="ai-ft">${f.name} ${f.verified ? verifiedIcon(13) : ''}</span>
        <span class="ai-fs">${fmt.n(price, 2)} MAD/kg · ${f.km} km · ★ ${f.rating}</span></span>
        ${i === 0 ? '<span class="pill green">Best match</span>' : `<span style="color:var(--label-3)">${icon('chevR', 16)}</span>`}
      </button>`; }).join('')}
      <div class="ai-foot">${icon('info', 12, 'style="display:inline;vertical-align:-2px"')} Ranked by price, distance and rating · no paid placements</div></div>`;
  }
  if (c.type === 'confirm') {
    const done = c.status === 'done';
    return `<div class="ai-card ai-confirm ${done ? 'done' : ''}">
      <div class="ai-ch">${icon(c.icon || 'doc', 16)}<span>${c.title}</span>${done ? `<span class="pill green" style="margin-left:auto">${icon('check', 12)}${c.doneLabel || 'Confirmed'}</span>` : ''}</div>
      ${c.rows.map(([k, v]) => `<div class="kv"><span class="k">${k}</span><span class="v">${v}</span></div>`).join('')}
      ${c.total ? `<div class="kv total"><span class="k" style="color:var(--label);font-weight:600">${c.total[0]}</span><span class="v">${c.total[1]}</span></div>` : ''}
      ${done ? '' : `<div class="btn-row mt12"><button class="btn btn-tinted btn-md" data-go="${c.edit.go}" ${c.edit.params ? P(c.edit.params) : ''}>Change</button><button class="btn btn-primary btn-md" data-act="aiConfirm" data-v="${c.id}">${c.confirmLabel || 'Confirm'}</button></div>`}
    </div>`;
  }
  if (c.type === 'price') {
    return `<div class="ai-card"><div class="hstack" style="justify-content:space-between"><b style="font-size:15px">Tomatoes · Fès-Meknès</b><span class="pill green">${icon('sparkles', 12)}Predicted</span></div>
      <div class="mt8">${lineChart({ ...priceSeries('tomato'), h: 150 })}</div>
      <div class="ai-foot">${icon('target', 12, 'style="display:inline;vertical-align:-2px"')} Past tomato predictions landed in range 7 of 8 months</div></div>`;
  }
  if (c.type === 'harvest') {
    return `<div class="ai-card">${FIELDS.slice(0, 3).map(fl => `<div class="ai-hrow"><span style="font-size:20px">${CROPS[fl.crop].emoji}</span><span class="ai-hn">${CROPS[fl.crop].name}</span><span class="grow">${yieldBar(fl.yield[0], fl.yield[1], 60).replace('class="ybar"', 'class="ybar light"')}</span><b class="num">${fl.yield[0]}–${fl.yield[1]} t</b></div>`).join('')}
      <div class="ai-foot">Fès-Meknès · harvest Jan – Apr 2027 · based on 142 mm rain since September</div></div>`;
  }
  if (c.type === 'demand') {
    return `<div class="ai-card"><div style="font-size:13px;font-weight:600;color:var(--label-2)">Pre-orders by day · kg</div>
      ${barChart({ values: [420, 180, 510, 260, 390, 300, 40], labels: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], hi: 2, h: 120 })}
      ${REQS.slice(0, 3).map(r => `<button class="ai-farm" data-go="requestDetail" ${P({ id: r.id })}>${cropTile(r.crop, 34)}<span class="grow"><span class="ai-ft">${fmt.qty(r.qty)} ${CROPS[r.crop].name.toLowerCase()}</span><span class="ai-fs">${BUYERS[r.buyer].name} · ${r.period}</span></span><span style="color:var(--label-3)">${icon('chevR', 16)}</span></button>`).join('')}</div>`;
  }
  return '';
}
function aiMsg(m) {
  if (m.role === 'user') {
    return `<div class="msg user" data-mid="${m.id}"><div class="bubble" ${m.sub ? 'dir="auto"' : ''}>${esc(m.text)}</div>${m.sub ? `<div class="msg-sub">${icon('globe', 12)}${esc(m.sub)}</div>` : ''}</div>`;
  }
  return `<div class="msg bot" data-mid="${m.id}"><span class="ai-av">${icon('sparkles', 14)}</span><div class="grow">
    ${m.thinking ? '<div class="ai-thinking" aria-label="Thinking"><i></i><i></i><i></i></div>' : ''}
    ${m.steps ? `<div class="ai-steps">${m.steps.map(st => `<div class="ai-step ${st.s}"><span class="st-ic">${st.s === 'done' ? icon('check', 11) : st.s === 'run' ? '<span class="spin"></span>' : ''}</span>${st.l}</div>`).join('')}</div>` : ''}
    ${m.text != null ? `<div class="ai-text">${md(m.text)}${m.typing ? '<span class="caret"></span>' : ''}</div>` : ''}
    ${m.card ? aiCard(m.card) : ''}
    ${m.actions ? `<div class="ai-actions">${m.actions.map(aiAction).join('')}</div>` : ''}
  </div></div>`;
}
function aiEmpty() {
  const r = aiRole();
  return `<div class="ai-empty">
    <div class="ai-orb-hero">${icon('sparkles', 34)}</div>
    <h1>Salam, ${r === 'farmer' ? 'Youssef' : 'Salma'}</h1>
    <p>${r === 'farmer' ? 'I can forecast your harvest, draft offers for buyers, list your products and show you what’s in demand.' : 'I can find farms, check prices, post requests and reserve harvests for you.'} I always ask before I book, send or pay.</p>
    <div class="ai-sugg">${SUGGEST[r].map(([k, t]) => `<button class="ai-s" data-act="aiAsk" data-v="${k}">${icon(k === 'price' || k === 'harvest' ? 'trend' : k === 'request' || k === 'list' ? 'edit' : k === 'offer' ? 'tag' : k === 'demand' ? 'inbox' : 'search', 16)}<span>${t}</span></button>`).join('')}</div>
    <div class="ai-hint">${icon('mic', 13)} Tap the mic to speak in Darija, French or English</div>
  </div>`;
}
const aiLog = () => (chat().msgs.length ? chat().msgs.map(aiMsg).join('') : aiEmpty());

function chatEl() { const t = topEntry(); return t && t.id === 'assistant' ? t.el : null; }
function chatRefresh() { const el = chatEl(); if (!el) return; const log = el.querySelector('.chat-log'); if (log) log.innerHTML = aiLog(); scrollChat(); }
function scrollChat(smooth = true) {
  const el = chatEl(); if (!el) return;
  const c = el.querySelector('.content');
  requestAnimationFrame(() => c.scrollTo({ top: c.scrollHeight, behavior: smooth && !reduceMotion ? 'smooth' : 'auto' }));
}

/* ---------- Turn engine ---------- */
async function typeInto(m, full) {
  m.text = ''; m.typing = true; chatRefresh();
  const parts = full.split(/(\s+)/);
  for (const w of parts) {
    m.text += w;
    const n = chatEl() && chatEl().querySelector(`[data-mid="${m.id}"] .ai-text`);
    if (n) n.innerHTML = md(m.text) + '<span class="caret"></span>';
    if (w.trim()) await sleep(reduceMotion ? 0 : 26);
  }
  m.typing = false;
}
async function botTurn({ steps = [], text, card = null, actions = [] }) {
  const m = { id: ++_mid, role: 'bot', thinking: true };
  chat().msgs.push(m); chatRefresh();
  await sleep(700);
  m.thinking = false;
  if (steps.length) {
    m.steps = steps.map(l => ({ l, s: 'wait' })); chatRefresh();
    for (const st of m.steps) { st.s = 'run'; chatRefresh(); await sleep(480 + Math.random() * 300); st.s = 'done'; }
    chatRefresh(); await sleep(180);
  }
  await typeInto(m, text);
  if (card) { m.card = card; chatRefresh(); await sleep(150); }
  if (actions.length) { m.actions = actions; chatRefresh(); }
  return m;
}
function userSays(text, sub) { chat().msgs.push({ id: ++_mid, role: 'user', text, sub }); chatRefresh(); }

async function runIntent(intent) {
  const c = chat();
  if (c.busy) return;
  c.busy = true; setComposerBusy(true);
  try { await (SCRIPTS[aiRole()][intent] || SCRIPTS[aiRole()].fallback)(); }
  finally { c.busy = false; setComposerBusy(false); }
}
function setComposerBusy(b) { const el = chatEl(); if (el) el.querySelector('.composer')?.classList.toggle('busy', b); }

function intentFor(text) {
  const t = text.toLowerCase();
  const has = (...w) => w.some(x => t.includes(x));
  if (aiRole() === 'buyer') {
    if (has('reserve', 'book', 'حجز', 'réserv')) return 'reserve';
    if (has('request', 'post', 'weekly', 'demande')) return 'request';
    if (has('price', 'cost', 'cheap', 'ثمن', 'prix', 'combien')) return 'price';
    if (has('potato', 'بطاط', 'find', 'farm', 'need', 'بغيت', 'pomme', 'cherche')) return 'find';
  } else {
    if (has('offer', 'dar atlas', 'عرض', 'offre')) return 'offer';
    if (has('egg', 'list', 'sell', 'بيض', 'œuf', 'vendre')) return 'list';
    if (has('demand', 'want', 'week', 'request', 'pre-order', 'طلب', 'commande')) return 'demand';
    if (has('harvest', 'yield', 'tonne', 'نجني', 'غلة', 'récolte')) return 'harvest';
  }
  return 'fallback';
}

/* ---------- Scripts ---------- */
const CONFIRMS = {};
function confirmCard(id, def) { CONFIRMS[id] = def; return { type: 'confirm', id, status: 'pending', ...def.card }; }

const SCRIPTS = {
  buyer: {
    find: () => botTurn({
      steps: ['Checking predicted availability · Dec 15 – 31', 'Searching verified farms within 200 km of Ifrane', 'Comparing price, quantity and distance'],
      text: 'Availability looks **high**: 3 farms expect about 132 t of potatoes in your window. **Ferme Azrou Verte** is the best match at 4.60 MAD/kg, 17 km away, rated 4.9.',
      card: { type: 'farms', crop: 'potato', farms: ['azrou', 'tadla', 'saiss'] },
      actions: [{ label: 'Reserve 800 kg from Azrou', primary: true, act: 'aiAsk', v: 'reserve', icon: 'cart' }, { label: 'Compare all 3', go: 'compare', params: { crop: 'potato' }, icon: 'columns' }],
    }),
    reserve: () => botTurn({
      steps: ['Checking stock at Ferme Azrou Verte', 'Preparing your reservation'],
      text: 'Here’s the reservation. Nothing is booked until you confirm.',
      card: confirmCard('reservePotato', {
        card: { title: 'Reserve potatoes', icon: 'cart', confirmLabel: 'Reserve', doneLabel: 'Reserved', edit: { go: 'reserve', params: { farm: 'azrou', crop: 'potato' } },
          rows: [['Farm', `Ferme Azrou Verte ${verifiedIcon(13)}`], ['Quantity', '800 kg'], ['Price', '4.60 MAD/kg'], ['Delivery', 'Sat, Dec 19 · Ifrane'], ['Payment', 'On delivery']], total: ['Total', '3,680 MAD'] },
        effect: () => { state.cart.push({ farm: 'azrou', crop: 'potato', qty: 800, price: 4.6 }); },
        after: { text: 'Done. **800 kg of potatoes** are in your cart. I’ll remind you the evening before delivery.', actions: [{ label: 'Go to cart', primary: true, tab: 'cart', icon: 'cart' }, { label: 'Check out', go: 'checkout' }] },
        toast: ['Added to cart', 'cart'],
      }),
    }),
    price: () => botTurn({
      steps: ['Reading the price model for Fès-Meknès', 'Checking last season’s accuracy'],
      text: 'In January, tomatoes in Fès-Meknès should cost **4.40–6.00 MAD/kg**, most likely about 5.10. Prices usually dip in February when the Souss harvest peaks, so reserving for February could save about 8%.',
      card: { type: 'price' },
      actions: [{ label: 'Find tomato farms', primary: true, go: 'farmsList', params: { crop: 'tomato' }, icon: 'search' }, { label: 'See accuracy', go: 'accuracy', params: { crop: 'tomato' } }],
    }),
    request: () => botTurn({
      steps: ['Drafting your request', 'Finding farms that grow tomatoes near Ifrane'],
      text: 'I drafted it. **23 farms** within 200 km will be notified as soon as you post.',
      card: confirmCard('postTomato', {
        card: { title: 'New request', icon: 'edit', confirmLabel: 'Post request', doneLabel: 'Posted', edit: { go: 'postRequest', params: { crop: 'tomato' } },
          rows: [['Crop', 'Tomatoes'], ['Quantity', '300 kg / week'], ['Period', 'December'], ['Deliver to', 'Ifrane'], ['Max price', 'None']] },
        effect: () => {},
        after: { text: 'Posted. Offers usually start arriving within a few hours. I’ll notify you.', actions: [{ label: 'View my requests', primary: true, tab: 'buyerRequests', icon: 'inbox' }] },
        toast: ['Request posted · 23 farms notified', 'bell'],
      }),
    }),
    fallback: () => botTurn({
      text: 'I can search farms, check prices, post requests and reserve harvests, and I always ask before I act. Try one of these:',
      actions: SUGGEST.buyer.map(([k, t]) => ({ label: t, act: 'aiAsk', v: k })),
    }),
  },
  farmer: {
    harvest: () => botTurn({
      steps: ['Reading your 4 fields', 'Running the yield model with this season’s rainfall'],
      text: 'This winter you should harvest **92–110 tonnes** of potatoes, carrots and onions between January and April. Potatoes are your biggest crop at 46–54 t.',
      card: { type: 'harvest' },
      actions: [{ label: 'Potato forecast', primary: true, go: 'yieldDetail', params: { crop: 'potato' }, icon: 'trend' }, { label: 'What do buyers want?', act: 'aiAsk', v: 'demand' }],
    }),
    offer: () => botTurn({
      steps: ['Opening Restaurant Dar Atlas’s request', 'Checking your stock · 2.4 t potatoes', 'Pricing against today’s market · 4.60 MAD/kg'],
      text: 'They want **800 kg of potatoes** for Dec 15–31. You have enough in stock, so I drafted an offer at today’s market price.',
      card: confirmCard('sendOfferR1', {
        card: { title: 'Offer draft', icon: 'tag', confirmLabel: 'Send offer', doneLabel: 'Sent', edit: { go: 'makeOffer', params: { id: 'r1' } },
          rows: [['To', `Restaurant Dar Atlas ${verifiedIcon(13)}`], ['Quantity', 'All 800 kg'], ['Price', '4.60 MAD/kg'], ['Delivery', 'Tue, Dec 15 · Ifrane'], ['Payment', 'On delivery']], total: ['Total', '3,680 MAD'] },
        effect: () => { if (!state.offerSent.includes('r1')) state.offerSent.push('r1'); state.newRequests = Math.max(0, state.newRequests - 1); },
        after: { text: 'Sent. Restaurant Dar Atlas pays on time 98% of the time. I’ll tell you as soon as they answer.', actions: [{ label: 'View requests', primary: true, tab: 'requests', icon: 'inbox' }] },
        toast: ['Offer sent to buyer', 'check'],
      }),
    }),
    demand: () => botTurn({
      steps: ['Collecting pre-orders for Nov 30 – Dec 6', 'Matching open buyer requests to your crops'],
      text: 'Buyers have pre-ordered **2.1 t** from you for next week, and Wednesday is the busiest day. There are also **3 new requests**, for potatoes, carrots and apples.',
      card: { type: 'demand' },
      actions: [{ label: 'Offer on the potato request', primary: true, act: 'aiAsk', v: 'offer', icon: 'tag' }, { label: 'See pre-orders', go: 'preorders' }],
    }),
    list: () => botTurn({
      steps: ['Creating the listing', 'Checking the BIO label rules'],
      text: 'Ready to list. I left the BIO label off because your farm doesn’t have an organic certificate yet.',
      card: confirmCard('listEggs', {
        card: { title: 'New product', icon: 'egg', confirmLabel: 'List product', doneLabel: 'Listed', edit: { go: 'addProduct' },
          rows: [['Product', 'Free-range eggs'], ['Price', '42 MAD / tray of 30'], ['Available', '60 trays'], ['Category', 'Eggs'], ['BIO label', '<span class="muted">Not eligible</span>']] },
        effect: () => { state.listed.p4 = true; },
        after: { text: 'Listed. Buyers near Azrou can see it now.', actions: [{ label: 'View my products', primary: true, tab: 'myProducts', icon: 'box' }] },
        toast: ['Product listed', 'check'],
      }),
    }),
    fallback: () => botTurn({
      text: 'I can forecast your harvest, draft offers, list products and show you demand, and I always ask before I send anything. Try one of these:',
      actions: SUGGEST.farmer.map(([k, t]) => ({ label: t, act: 'aiAsk', v: k })),
    }),
  },
};

/* ---------- Actions (merged into the app's action table) ---------- */
const AGENT_ACTIONS = {
  aiAsk: (v) => {
    if (chat().busy) return;
    const label = (SUGGEST[aiRole()].find(([k]) => k === v) || [])[1] || USER_TEXT[v] || v;
    userSays(label);
    runIntent(v);
  },
  aiSend: () => {
    const el = chatEl(); if (!el || chat().busy) return;
    const input = el.querySelector('[data-composer]');
    const text = input.value.trim(); if (!text) return;
    input.value = '';
    userSays(text);
    runIntent(intentFor(text));
  },
  aiMic: async () => {
    const el = chatEl(); if (!el || chat().busy) return;
    const comp = el.querySelector('.composer');
    comp.classList.add('listening');
    await sleep(2000);
    comp.classList.remove('listening');
    const v = VOICE[aiRole()];
    userSays(v.text, v.sub);
    runIntent(v.intent);
  },
  aiConfirm: async (id) => {
    const d = CONFIRMS[id]; if (!d || chat().busy) return;
    const m = chat().msgs.find(x => x.card && x.card.id === id && x.card.status === 'pending'); if (!m) return;
    m.card.status = 'done';
    d.effect();
    chatRefresh();
    toast(...d.toast);
    chat().busy = true; setComposerBusy(true);
    try { await botTurn(d.after); } finally { chat().busy = false; setComposerBusy(false); }
  },
  aiNew: () => { if (chat().busy) return; chat().msgs = []; refresh(); },
};
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.matches && e.target.matches('[data-composer]')) { e.preventDefault(); AGENT_ACTIONS.aiSend(); }
});

/* ---------- Screen ---------- */
def('assistant', { flow: 'shared', title: 'AI assistant', parent: () => (state.role === 'farmer' ? 'farmerHome' : 'buyerHome'),
  desc: 'A mockup of an in-app agent. It understands typed or spoken requests (including Darija), shows its steps, and performs real actions in the app (reserving, posting requests, sending offers, listing products), always after a clear confirmation.',
  reqs: ['NFRx1', 'FRx21', 'FRx5', 'FRx15', 'FRx17', 'UN1', 'UN12'] }, () => ({
  nav: nav({ title: 'Atlas Assistant', back: 'Back', inline: true, right: chat().msgs.length ? `<button class="nav-circle" data-act="aiNew" aria-label="New chat">${icon('edit', 18)}</button>` : '' }),
  body: `<div class="chat-log" aria-live="polite">${aiLog()}</div>`,
  footer: `<div class="composer ${chat().busy ? 'busy' : ''}">
    <div class="composer-in">
      <button class="cmp-mic" data-act="aiMic" aria-label="Speak">${icon('mic', 20)}</button>
      <input data-composer type="text" placeholder="Ask, or tell me what to do…" aria-label="Message" autocomplete="off">
      <div class="wave" aria-hidden="true"><span>Listening…</span>${'<i></i>'.repeat(14)}</div>
      <button class="cmp-send" data-act="aiSend" aria-label="Send">${icon('arrowUp', 18)}</button>
    </div>
    <div class="composer-note">${icon('shield', 11, 'style="display:inline;vertical-align:-1px"')} Atlas asks before it books, sends or pays</div>
  </div>`,
  contentCls: 'chat-pad',
}));
