/* =========================================================
   McDonald's · Blue Universe — design concept
   ShakurWebsites
   Nothing on this page is ever charged, stored or sent.
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = n => '$' + n.toFixed(2);
  const ICONS = {
    on: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>',
    off: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  };
  // image slot: if the picture isn't there yet, it shows a labeled placeholder
  const slot = (src, alt, cls = '') =>
    `<span class="slot ${cls}" data-label="${src}"><img src="assets/img/${src}" alt="${alt}" loading="lazy"></span>`;
  document.addEventListener('error', e => {
    if (e.target.tagName === 'IMG' && e.target.parentElement.classList.contains('slot')) {
      e.target.parentElement.classList.add('is-missing');
    }
  }, true);
  // catch images that already failed before this script ran (e.g. the header logo)
  const checkSlots = () => $$('.slot img').forEach(img => {
    if (img.complete && img.naturalWidth === 0) img.parentElement.classList.add('is-missing');
  });
  checkSlots();
  addEventListener('load', checkSlots);
  let scrollBoost = 0;

  /* =========================================================
     DATA — Blue Universe exclusives
     ========================================================= */
  const MENU = [
    { id: 'splash',  cat: 'burgers', img: 'menu-big-splash.png', name: 'Big Splash',           price: 4.99, tag: 'Classic',  desc: 'Two all-beef patties, tide sauce, crisp kelp lettuce, on a sesame bun that floats.' },
    { id: 'tsunami', cat: 'burgers', img: 'menu-tsunami-stack.png', name: 'Tsunami Stack',        price: 5.79, tag: 'New',      desc: 'Three patties, double cheese, wave-cut pickles. Comes with a towel.' },
    { id: 'coral',   cat: 'chicken', img: 'menu-coral-crispy-chicken.png', name: 'Coral Crispy Chicken', price: 4.49, tag: 'Spicy',    desc: 'Crunchy chicken with a coral-pink pepper glaze and cool cucumber.' },
    { id: 'fishman', cat: 'chicken', img: 'menu-fishman-fillet.png', name: 'Fishman Fillet',       price: 3.99, tag: "Rider's pick", desc: "The scooter guy's favorite. Golden fillet, tartar, half a slice of cheese, no questions." },
    { id: 'cloud',   cat: 'chicken', img: 'menu-cloud-nuggets.png', name: 'Cloud Nuggets (10)',   price: 3.79, tag: '',         desc: 'So light they drift. Dip in Sweet Lagoon or Sunrise Mustard.' },
    { id: 'bubble',  cat: 'sides',   img: 'menu-bubble-fries.png', name: 'Bubble Fries',         price: 1.89, tag: 'Fan fave', desc: 'Our world-famous fries with a pinch of sea-glass salt.' },
    { id: 'pearl',   cat: 'sides',   img: 'menu-pearl-hash-bites.png', name: 'Pearl Hash Bites',     price: 1.59, tag: '',         desc: 'Little golden hash-brown pearls. Breakfast? Lunch? Yes.' },
    { id: 'mcflurry',cat: 'sweets',  img: 'menu-deep-blue-mcflurry.png', name: 'Deep Blue McFlurry',   price: 2.89, tag: 'Only here',desc: 'Blue raspberry soft serve swirled with sea-salt cookie crumbles.' },
    { id: 'pie',     cat: 'sweets',  img: 'menu-lagoon-berry-pie.png', name: 'Lagoon Berry Pie',     price: 1.29, tag: '',         desc: 'Baked, flaky, filled with glowing lagoon berries. Careful, it\'s hot.' },
    { id: 'fizz',    cat: 'sweets',  img: 'menu-aqua-fizz-float.png', name: 'Aqua Fizz Float',      price: 1.49, tag: 'Any size', desc: 'Sparkling aqua soda topped with a cloud of vanilla soft serve.' },
  ];

  const DEALS = [
    { id: 'd1', img: 'deal-any-size-drink.png', big: '$1',    title: 'Any Size Soft Drink', desc: 'Deep summer special. Any Aqua Fizz Float, any size, one dollar.', items: [['fizz', 1]], price: 1.00 },
    { id: 'd2', img: 'deal-mix-and-match.png', big: '2/$5',  title: 'Mix & Match',         desc: 'Pick two: Big Splash, Coral Crispy Chicken, or the Fishman Fillet.',  items: [['splash', 1], ['coral', 1]], price: 5.00 },
    { id: 'd3', img: 'deal-fries-friday.png', big: 'FREE',  title: 'Fries Friday',        desc: 'Free Bubble Fries with any order, only when you order online. Brand new down here!', items: [['bubble', 1]], price: 0.00 },
    { id: 'd4', img: 'deal-deep-end-meal.png', big: 'MEAL',    title: 'The Deep End Meal',   desc: 'Tsunami Stack, Bubble Fries, Deep Blue McFlurry. For the brave.',     items: [['tsunami', 1], ['bubble', 1], ['mcflurry', 1]], price: 8.49 },
  ];

  const BOOT = [
    'Connecting to the Blue Universe…',
    'Filling the tank with ocean…',
    'Warming up the fryers…',
    'Tuning the crystal clock…',
    'Polishing every glass surface…',
    'Rewinding the clocks a little…',
  ];

  const NOTE_PROMPTS = [
    'Tell them what you learned this year…',
    'Ask them if they ever learned to skateboard…',
    'Tell them it gets better.',
    'Tell them about your favorite song right now…',
    'Ask them what the ocean tastes like over there…',
    'Tell them you\'re proud of them.',
  ];

  /* =========================================================
     SOUND — all generated live with WebAudio (no files needed)
     Drop a recording at assets/audio/greeting.mp3 for the
     virtualized "Welcome to McDonald's!" line.
     ========================================================= */
  const Sound = {
    ctx: null, master: null, ambient: null, on: false,

    init() {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
      this.buildAmbient();
    },

    buildAmbient() {
      const c = this.ctx;
      const bus = c.createGain();
      bus.gain.value = 0.22;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 520;
      bus.connect(lp).connect(this.master);

      // warm underwater pad: soft detuned sines
      [55, 82.4, 110.2, 164.8].forEach((f, i) => {
        const o = c.createOscillator();
        o.type = 'sine';
        o.frequency.value = f;
        o.detune.value = (i % 2 ? 6 : -6);
        const g = c.createGain();
        g.gain.value = 0.16 / (i + 1);
        // slow "breathing" LFO
        const lfo = c.createOscillator();
        lfo.frequency.value = 0.05 + i * 0.03;
        const lg = c.createGain();
        lg.gain.value = 0.05 / (i + 1);
        lfo.connect(lg).connect(g.gain);
        o.connect(g).connect(bus);
        o.start(); lfo.start();
      });

      // filtered noise = the hush of water
      const len = c.sampleRate * 3;
      const buf = c.createBuffer(1, len, c.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
      const n = c.createBufferSource();
      n.buffer = buf; n.loop = true;
      const ng = c.createGain();
      ng.gain.value = 0.35;
      n.connect(ng).connect(bus);
      n.start();
      this.ambient = bus;
    },

    set(on) {
      this.on = on;
      if (on) this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const t = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(t);
      this.master.gain.setTargetAtTime(on ? 0.9 : 0, t, 0.4);
      const btn = $('#soundToggle');
      btn.innerHTML = on ? ICONS.on : ICONS.off;
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Turn sound off' : 'Turn sound on');
    },

    blip(f0 = 320, f1 = 980, dur = 0.12, vol = 0.25) {
      if (!this.on || !this.ctx) return;
      const c = this.ctx, t = c.currentTime;
      const o = c.createOscillator();
      const g = c.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(f0, t);
      o.frequency.exponentialRampToValueAtTime(f1, t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
      o.connect(g).connect(this.master);
      o.start(t); o.stop(t + dur + 0.1);
    },

    bubble() { this.blip(260 + Math.random() * 120, 900 + Math.random() * 400, 0.1, 0.22); },

    chime() {
      if (!this.on || !this.ctx) return;
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        setTimeout(() => this.blip(f, f * 1.002, 0.7, 0.18), i * 90);
      });
    },

    rev(p) { // preloader engine whirr
      if (!this.on || !this.ctx) return;
      this.blip(90 + p * 3, 120 + p * 4, 0.05, 0.05);
    },

    greet() {
      const a = new Audio('assets/audio/greeting.mp3');
      a.volume = 0.9;
      a.play().catch(() => { /* no recording yet — totally fine */ });
    },
  };

  $('#soundToggle').addEventListener('click', () => { Sound.set(!Sound.on); Sound.bubble(); });

  /* =========================================================
     PRELOADER — Fishman ignition + boot lines + Dive In gate
     ========================================================= */
  function runPreloader() {
    const pct = $('#prePct');
    const water = $('#orbWater');
    const list = $('#bootLines');
    let line = 0;
    const total = reduceMotion ? 600 : 3800;
    const start = performance.now();

    function tick(now) {
      const t = Math.min(1, (now - start) / total);
      const p = Math.round((1 - Math.pow(1 - t, 2.2)) * 100);
      pct.textContent = p;
      water.style.height = p + '%';
      const shouldShow = Math.floor(t * BOOT.length);
      while (line < shouldShow && line < BOOT.length) {
        const li = document.createElement('li');
        li.textContent = BOOT[line];
        list.appendChild(li);
        if (list.children[line - 1]) list.children[line - 1].classList.add('ok');
        line++;
      }
      if (t < 1) requestAnimationFrame(tick);
      else {
        [...list.children].forEach(li => li.classList.add('ok'));
        $('#diveGate').hidden = false;
        $('#diveSound').focus();
      }
    }
    requestAnimationFrame(tick);
  }

  function dive(withSound) {
    if (withSound) { Sound.set(true); Sound.chime(); Sound.greet(); }
    const splash = $('#splash');
    splash.classList.add('is-rising');
    setTimeout(() => {
      $('#preloader').classList.add('is-done');
      document.body.classList.remove('is-loading');
      $('#clock').classList.add('is-on');
    }, reduceMotion ? 50 : 1000);
  }
  $('#diveSound').addEventListener('click', () => dive(true));
  $('#diveQuiet').addEventListener('click', () => dive(false));

  /* =========================================================
     BUBBLES — ambient canvas, sparkly and slow
     ========================================================= */
  const canvas = $('#bubbles');
  const ctx = canvas.getContext('2d');
  let W, H, bubbles = [];
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = innerWidth * dpr;
    H = canvas.height = innerHeight * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const count = Math.round(Math.min(70, innerWidth / 22));
    bubbles = Array.from({ length: count }, () => newBubble(true));
  }
  function newBubble(anywhere) {
    const r = (Math.random() ** 2) * 14 + 2;
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + r * 4,
      r: r * (W / innerWidth),
      v: (0.25 + Math.random() * 0.6) * (W / innerWidth),
      w: Math.random() * Math.PI * 2,
      s: Math.random() < 0.15, // sparkle
    };
  }
  function drawBubbles() {
    ctx.clearRect(0, 0, W, H);
    for (const b of bubbles) {
      b.y -= b.v * (1 + scrollBoost * 0.08);
      b.w += 0.02;
      const x = b.x + Math.sin(b.w) * b.r * 0.8;
      if (b.y < -b.r * 3) Object.assign(b, newBubble(false));
      const g = ctx.createRadialGradient(x - b.r * .35, b.y - b.r * .35, b.r * .1, x, b.y, b.r);
      g.addColorStop(0, 'rgba(255,255,255,.75)');
      g.addColorStop(0.5, 'rgba(200,245,255,.12)');
      g.addColorStop(1, 'rgba(255,255,255,.45)');
      ctx.beginPath();
      ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = g;
      ctx.fill();
      if (b.s) { // little star glint
        const a = 0.5 + Math.sin(b.w * 3) * 0.5;
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fillRect(x - b.r * .45, b.y - b.r * .55, b.r * .18, b.r * .18);
      }
    }
    requestAnimationFrame(drawBubbles);
  }
  if (!reduceMotion) { resize(); drawBubbles(); addEventListener('resize', resize); }

  /* =========================================================
     CRYSTAL CLOCK — your time, but the year stays a mystery
     ========================================================= */
  const pad = n => String(n).padStart(2, '0');
  const MONTHS = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  let lastY = scrollY;
  function clockTick() {
    const now = new Date();
    const h = now.getHours();
    $('#clockTime').innerHTML = `${h % 12 || 12}<span class="clock-colon">:</span>${pad(now.getMinutes())}<small>${h < 12 ? 'AM' : 'PM'}</small>`;
    $('#clockDate').textContent = `${MONTHS[now.getMonth()]} ${pad(now.getDate())} ✦ 20XX`;
  }
  setInterval(clockTick, 1000);
  clockTick();
  $('#clockMin').addEventListener('click', () => {
    const c = $('#clock');
    c.classList.toggle('is-min');
    const min = c.classList.contains('is-min');
    $('#clockMin').textContent = min ? '+' : '–';
    $('#clockMin').setAttribute('aria-label', min ? 'Show clock' : 'Minimize clock');
  });
  // bubbles rise faster when you scroll fast
  (function speedLoop() {
    const dy = Math.abs(scrollY - lastY);
    scrollBoost += (Math.min(60, dy) - scrollBoost) * 0.1;
    lastY = scrollY;
    requestAnimationFrame(speedLoop);
  })();

  /* =========================================================
     RIPPLE — every click feels like touching water
     ========================================================= */
  document.addEventListener('pointerdown', e => {
    if (reduceMotion) return;
    const r = document.createElement('span');
    r.className = 'ripple';
    const size = 90;
    Object.assign(r.style, { left: e.clientX + 'px', top: e.clientY + 'px', width: size + 'px', height: size + 'px' });
    document.body.appendChild(r);
    setTimeout(() => r.remove(), 800);
  });

  /* =========================================================
     MENU + DEALS
     ========================================================= */
  function renderMenu(cat = 'all') {
    $('#menuList').innerHTML = MENU.filter(i => cat === 'all' || i.cat === cat).map(i => `
      <article class="item panel">
        ${i.tag ? `<span class="item-tag">${i.tag}</span>` : ''}
        <div class="item-orb">${slot(i.img, i.name, 'slot--orb')}</div>
        <h3>${i.name}</h3>
        <p>${i.desc}</p>
        <div class="item-foot">
          <span class="price">${money(i.price)}</span>
          <button class="btn btn--yellow btn--sm" data-add="${i.id}" aria-label="Add ${i.name} to bag">+ Add</button>
        </div>
      </article>`).join('');
  }
  renderMenu();

  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('button[data-cat]');
    if (!b) return;
    $$('#tabs button').forEach(x => x.setAttribute('aria-selected', String(x === b)));
    renderMenu(b.dataset.cat);
    Sound.bubble();
  });

  $('#dealList').innerHTML = DEALS.map(d => `
    <article class="deal panel">
      ${slot(d.img, d.title + ' deal', 'slot--deal')}
      <span class="deal-big">${d.big}</span>
      <h3>${d.title}</h3>
      <p>${d.desc}</p>
      <button class="btn btn--crystal btn--sm" data-deal="${d.id}">Add deal</button>
    </article>`).join('');

  /* =========================================================
     BAG
     ========================================================= */
  const bag = new Map(); // key -> {name, em, price, qty}
  let rewardBubbles = 0;

  function addToBag(key, name, img, price) {
    const cur = bag.get(key);
    if (cur) cur.qty++;
    else bag.set(key, { name, img, price, qty: 1 });
    renderBag();
    const btn = $('#bagBtn');
    btn.classList.remove('is-bump'); void btn.offsetWidth; btn.classList.add('is-bump');
    toast(`${name} added to your bag`);
    Sound.bubble();
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) {
      const i = MENU.find(m => m.id === a.dataset.add);
      addToBag(i.id, i.name, i.img, i.price);
    }
    const d = e.target.closest('[data-deal]');
    if (d) {
      const deal = DEALS.find(x => x.id === d.dataset.deal);
      addToBag(deal.id, deal.title + ' (deal)', deal.img, deal.price);
    }
    const q = e.target.closest('[data-qty]');
    if (q) {
      const item = bag.get(q.dataset.key);
      item.qty += Number(q.dataset.qty);
      if (item.qty <= 0) bag.delete(q.dataset.key);
      renderBag();
      Sound.bubble();
    }
  });

  function totals() {
    let n = 0, sum = 0;
    bag.forEach(i => { n += i.qty; sum += i.qty * i.price; });
    return { n, sum };
  }

  function renderBag() {
    const { n, sum } = totals();
    $('#bagCount').textContent = n;
    $('#subTotal').textContent = money(sum);
    $('#grandTotal').textContent = money(sum);
    $('#placeOrder').disabled = n === 0;
    if (!n) {
      $('#bagItems').innerHTML = `<div class="bag-empty">${slot('bag-empty.png', 'An empty glass tray floating in the water', 'slot--empty')}<p>Your bag is empty.<br>The ocean is not. Go grab something.</p></div>`;
      return;
    }
    $('#bagItems').innerHTML = [...bag].map(([key, i]) => `
      <div class="line">
        <span class="line-em">${slot(i.img, '', 'slot--line')}</span>
        <div class="line-info"><b>${i.name}</b><small>${money(i.price)} each</small></div>
        <div class="qty">
          <button data-qty="-1" data-key="${key}" aria-label="Remove one ${i.name}">−</button>
          <span>${i.qty}</span>
          <button data-qty="1" data-key="${key}" aria-label="Add one ${i.name}">+</button>
        </div>
      </div>`).join('');
  }
  renderBag();

  const openBag = () => {
    $('#bag').classList.add('is-open');
    $('#bag').setAttribute('aria-hidden', 'false');
    $('#scrim').hidden = false;
    setTimeout(() => $('#bagClose').focus(), 300);
  };
  const closeBag = () => {
    $('#bag').classList.remove('is-open');
    $('#bag').setAttribute('aria-hidden', 'true');
    $('#scrim').hidden = true;
  };
  $('#bagBtn').addEventListener('click', openBag);
  $('#bagClose').addEventListener('click', closeBag);
  $('#scrim').addEventListener('click', closeBag);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeBag(); } });

  /* =========================================================
     ORDER FLOW — note to the other you → love → delivery
     ========================================================= */
  const modal = $('#modal');
  const card = $('#modalCard');
  const orderNo = () => 'BLU-' + Math.floor(1000 + Math.random() * 9000);

  function showModal(html) {
    card.innerHTML = html;
    card.style.animation = 'none'; void card.offsetWidth; card.style.animation = '';
    modal.hidden = false;
    const f = card.querySelector('button, textarea');
    if (f) f.focus();
  }
  const hideModal = () => { modal.hidden = true; card.innerHTML = ''; };

  $('#placeOrder').addEventListener('click', () => {
    closeBag();
    Sound.chime();
    showModal(`
      ${slot('modal-other-you.png', 'A glowing portal to the other you in the Blue Universe', 'slot--modal')}
      <h2 id="modalTitle">Hold on, one quick thing!</h2>
      <p>This order is being delivered to the version of <strong>you</strong> who lives in the Blue Universe, where this McDonald's exists.</p>
      <p>Is there anything you'd like to say to them when we drop off their meal?</p>
      <div class="modal-btns">
        <button class="btn btn--yellow" id="noteYes">Yeah!</button>
        <button class="btn btn--crystal" id="noteNo">Nope!</button>
      </div>`);
    $('#noteYes').onclick = writeNote;
    $('#noteNo').onclick = () => startDelivery(false);
  });

  function writeNote() {
    const prompt = NOTE_PROMPTS[Math.floor(Math.random() * NOTE_PROMPTS.length)];
    showModal(`
      ${slot('modal-letter.png', 'A crystal envelope sealed in a bubble', 'slot--modal')}
      <h2 id="modalTitle">A note for the other you</h2>
      <div class="note-card">
        <label for="noteText" class="sr-only" style="position:absolute;left:-9999px">Your note</label>
        <textarea id="noteText" maxlength="140" placeholder="${prompt}"></textarea>
        <div class="note-meta"><span id="noteCount">0 / 140</span></div>
      </div>
      <p class="burn-note">Your note is never saved, stored, or sent anywhere. Not to us, not to anyone. Like writing a letter and letting it go, it exists only for the trip to the other you.</p>
      <div class="modal-btns">
        <button class="btn btn--yellow" id="noteSend" disabled>Send with my order</button>
        <button class="btn btn--crystal" id="noteBack">Never mind</button>
      </div>`);
    const ta = $('#noteText');
    ta.addEventListener('input', () => {
      $('#noteCount').textContent = `${ta.value.length} / 140`;
      $('#noteSend').disabled = ta.value.trim().length === 0;
    });
    $('#noteBack').onclick = () => startDelivery(false);
    $('#noteSend').onclick = () => sendNote(ta.value.trim());
  }

  function sendNote(text) {
    // The note lives only in this bubble, then it's gone for good.
    showModal(`
      <div class="note-bubble" id="noteBubble"></div>
      <p>Sealing it in a bubble…</p>`);
    $('#noteBubble').textContent = text;
    text = null;
    Sound.bubble();
    setTimeout(() => {
      $('#noteBubble').classList.add('is-floating');
      Sound.blip(400, 1400, 0.5, 0.15);
    }, 900);
    // the calm…
    setTimeout(() => {
      hideModal();
      document.body.classList.add('is-calm');
      if (Sound.ctx && Sound.on) Sound.ambient.gain.setTargetAtTime(0.06, Sound.ctx.currentTime, 0.3);
    }, 2700);
    // …and the love jumpscare
    setTimeout(loveJumpscare, reduceMotion ? 3000 : 4700);
  }

  function loveJumpscare() {
    document.body.classList.remove('is-calm');
    if (Sound.ctx && Sound.on) Sound.ambient.gain.setTargetAtTime(0.22, Sound.ctx.currentTime, 0.5);
    const love = $('#love');
    // re-trigger text animations
    $$('.love-copy p', love).forEach(p => { p.style.animation = 'none'; void p.offsetWidth; p.style.animation = ''; });
    love.hidden = false;
    love.classList.remove('is-hit'); void love.offsetWidth;
    if (!reduceMotion) love.classList.add('is-hit');
    Sound.blip(180, 1800, 0.25, 0.35);
    setTimeout(() => Sound.chime(), 120);

    const burst = $('#loveBurst');
    burst.innerHTML = '';
    if (!reduceMotion) {
      for (let i = 0; i < 46; i++) {
        const b = document.createElement('span');
        b.className = 'burst-bubble' + (i % 4 === 0 ? ' burst-star' : '');
        const ang = Math.random() * Math.PI * 2;
        const dist = 250 + Math.random() * Math.max(innerWidth, innerHeight) * 0.7;
        const size = 10 + Math.random() * 60;
        Object.assign(b.style, { width: size + 'px', height: size + 'px', marginLeft: -size / 2 + 'px', marginTop: -size / 2 + 'px' });
        b.style.setProperty('--x', Math.cos(ang) * dist + 'px');
        b.style.setProperty('--y', Math.sin(ang) * dist + 'px');
        b.style.setProperty('--s', (0.6 + Math.random()).toFixed(2));
        b.style.animationDelay = (Math.random() * 0.15) + 's';
        burst.appendChild(b);
      }
    }
    setTimeout(() => {
      love.hidden = true;
      startDelivery(true);
    }, 6200);
  }

  function startDelivery(sentNote) {
    const no = orderNo();
    const { n } = totals();
    showModal(`
      ${slot('modal-scooter.png', 'The delivery scooter speeding through the deep', 'slot--modal')}
      <h2 id="modalTitle">Order #${no} is on the way!</h2>
      <p>${sentNote
        ? 'Your order is already headed to <strong>you</strong>. The <em>other</em> you. Your note is riding along in a bubble. They know exactly where they are. We\'ll make sure they\'re lovin\' it.'
        : 'No note? No worries. They already know you were thinking of them. Your order is headed to the Blue Universe you, and they know exactly where they are.'}</p>
      <div class="tracker">
        <div class="track-road">
          <span class="track-scooter" id="trackScooter">${slot('tracker-scooter.png', 'Delivery scooter', 'slot--scooter')}${sentNote ? '<span class="rider-bubble"></span>' : ''}</span>
          <span class="track-home">${slot('tracker-home.png', 'The other you\'s home', 'slot--home')}</span>
        </div>
        <p class="track-status" id="trackStatus" aria-live="polite">Order received in the Blue Universe</p>
        <ul class="track-steps" id="trackSteps">
          <li>Order received in the Blue Universe</li>
          <li>Fryers bubbling, McFlurry swirling</li>
          <li>Fishman has left the restaurant</li>
          <li>Riding through the kelp forest</li>
          <li>Arriving at the other you…</li>
          <li>Delivered. They're lovin' it.</li>
        </ul>
      </div>
      <div class="modal-btns">
        <button class="btn btn--crystal" id="trackSelf">Track your other self</button>
        <button class="btn btn--yellow" id="orderDone" disabled>Back to the ocean</button>
      </div>`);

    const steps = $$('#trackSteps li');
    const scooter = $('#trackScooter');
    let i = 0;
    const stepMs = reduceMotion ? 400 : 2000;
    const advance = () => {
      steps[i].classList.add('done');
      $('#trackStatus').textContent = steps[i].textContent;
      scooter.style.left = `calc(${(i / (steps.length - 1)) * 100}% - ${i === steps.length - 1 ? 60 : 0}px)`;
      Sound.bubble();
      i++;
      if (i < steps.length) setTimeout(advance, stepMs);
      else {
        Sound.chime();
        $('#orderDone').disabled = false;
        // fill rewards meter
        rewardBubbles = Math.min(5, rewardBubbles + 1);
        $('#meterFill').style.width = (rewardBubbles / 5) * 100 + '%';
        $('#meterLabel').textContent = rewardBubbles >= 5 ? 'Free McFlurry unlocked!' : `${rewardBubbles} / 5 bubbles`;
      }
    };
    setTimeout(advance, 300);

    $('#trackSelf').onclick = () => {
      const peeks = [
        'Spotted: the other you, checking the window. Again.',
        'The other you just said "it\'s gotta be close now."',
        'The other you is setting the table. For one. It\'s a big table.',
        'The other you is humming. They seem happy.',
      ];
      toast(peeks[Math.floor(Math.random() * peeks.length)]);
      Sound.bubble();
    };
    $('#orderDone').onclick = () => {
      bag.clear();
      renderBag();
      hideModal();
      toast('Thanks for ordering in the Blue Universe');
    };
  }

  /* =========================================================
     TOAST
     ========================================================= */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2200);
  }

  /* go */
  runPreloader();
})();
