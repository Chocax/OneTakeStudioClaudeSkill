window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true }), $ = s => document.querySelector(s);
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), u = (t, a, b) => cl((t - a) / (b - a)), mix = (a, b, k) => a + (b - a) * k;
const io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, eo = x => 1 - (1 - x) ** 4, back = x => 1 + 2.7 * (x - 1) ** 3 + 1.7 * (x - 1) ** 2;
const inn = (id, t, st = .06) => { tl.set(id, { opacity: 1 }, t); tl.fromTo(id + ' .w', { yPercent: 118 }, { yPercent: 0, duration: .6, stagger: st, ease: 'power4.out' }, t); };
const out = (id, t) => tl.to(id + ' .w', { yPercent: -118, duration: .3, stagger: .02, ease: 'power3.in' }, t).set(id, { opacity: 0 }, t + .5);
gsap.set('#h1', { top: 800 }); gsap.set(['#h2', '#h3'], { top: 80 }); gsap.set(['#h4', '#h5'], { top: 270 }); gsap.set('#h6', { top: 690, fontSize: 72 });
inn('#h1', 2.9); out('#h1', 3.95); inn('#h2', 4.6); out('#h2', 7.4); inn('#h3', 8.1); out('#h3', 10.9);
inn('#h4', 12); out('#h4', 17.3); inn('#h5', 19.4); out('#h5', 24.6); inn('#h6', 28.7, .05);

// arbol de componentes: 1 + 5 + 10 + 30 = 46
const N = [{ x: 0, y: 0, l: 0, p: -1 }];
for (let i = 0; i < 5; i++) N.push({ x: (i - 2) * 1140, y: 480, l: 1, p: 0 });
for (let i = 0; i < 10; i++) N.push({ x: (i - 4.5) * 570, y: 900, l: 2, p: 1 + (i >> 1) });
for (let i = 0; i < 30; i++) N.push({ x: (i - 14.5) * 190, y: 1350, l: 3, p: 6 + Math.floor(i / 3) });
const NW = 149, NH = 94, A = 16 + 7, B = 16 + 22, C = 16 + 15, LIT = [A, C, B], K = .24;
const path = i => { const r = []; while (i) { r.unshift(i); i = N[i].p; } return r; };
const ends = i => { const b = N[i], a = N[b.p]; return [a.x, a.y + (b.p ? NH / 2 : 150), b.x, b.y - NH / 2]; };
const bez = (i, k) => { const [x0, y0, x1, y1] = ends(i), m = (y0 + y1) / 2, q = 1 - k; return [q ** 3 * x0 + 3 * q * q * k * x0 + 3 * q * k * k * x1 + k ** 3 * x1, q ** 3 * y0 + 3 * q * q * k * m + 3 * q * k * k * m + k ** 3 * y1]; };
const along = (i, k) => { const p = path(i), v = cl(k, 0, .9999) * p.length, j = Math.floor(v); return bez(p[j], v - j); };
$('#ca').style.left = N[A].x + 'px'; $('#ca').style.top = N[A].y + 'px'; $('#cb').style.left = N[B].x + 'px'; $('#cb').style.top = N[B].y + 'px';
$('#ca').style.transform = $('#cb').style.transform = `scale(${K})`;

// una sola camara
const SA = 5.1, OX = (960 - 1400) / SA;
const KC = [[0, 0, 40, 1.18], [3.9, 0, 40, 1.08], [5.2, 0, 640, .31], [10.9, 0, 660, .32], [12.2, N[A].x + OX, N[A].y, SA], [17.9, N[A].x + OX, N[A].y, SA * 1.03], [19.5, N[B].x + OX, N[B].y, SA, 2.55], [25, N[B].x + OX, N[B].y, SA * 1.03]];
let cam = function (t) {
  if (t <= 0) return KC[0].slice(1, 4);
  for (let i = 1; i < KC.length; i++) if (t < KC[i][0]) {
    const a = KC[i - 1], b = KC[i], hop = b[4] || 0, raw = u(t, a[0], b[0]), big = Math.abs(Math.log(b[3] / a[3])) > .5, k = big || hop ? io(raw) : raw;
    const s = Math.exp(mix(Math.log(a[3]), Math.log(b[3]), k) - hop * Math.sin(Math.PI * k) ** 2), f = big ? (1 / s - 1 / a[3]) / (1 / b[3] - 1 / a[3]) : k;
    return [mix(a[1], b[1], f), mix(a[2], b[2], f) - (hop ? 640 * Math.sin(Math.PI * k) ** 2 : 0), s];
  }
  return KC[KC.length - 1].slice(1, 4);
};
// la camara persigue a la senal en el viaje de A a B
const TRIP = [...path(A).reverse().map(i => [i, 1]), ...path(B).map(i => [i, 0])], tripV = t => io(u(t, 17.8, 19.45)) * TRIP.length * .9999;
const tripAt = z => { const j = Math.floor(z), [i, r] = TRIP[j]; return bez(i, r ? 1 - (z - j) : z - j); };
const cam0 = cam; cam = t => { const c = cam0(t); if (t < 17.8 || t > 19.5) return c; const [x, y] = tripAt(tripV(t)), a = u(t, 17.8, 18.25), b = u(t, 19.1, 19.5), w = a * a * (3 - 2 * a) * (1 - b * b * (3 - 2 * b)); return [mix(c[0], x, w), mix(c[1], y + 170 / c[2], w), c[2]]; };
const bg = $('#bg').getContext('2d'), fg = $('#fg').getContext('2d'), W = $('#world');
const L1 = 'price = signal(24);', L2 = 'price.set(18);';
const esc = s => s.replace(/(signal|set)/, '<span class="k">$1</span>').replace(/\b(24|18)\b/, '<span class="n">$1</span>');
const HIT = { [A]: 9, [C]: 9.25, [B]: 9.5 };
const MAIL = 'ana@mail.com', cw = 84 * .6 - 84 * .03;
const gr = (g, x0, y0, x1, y1) => { const q = g.createLinearGradient(x0, y0, x1, y1); q.addColorStop(0, '#f0060b'); q.addColorStop(.52, '#cc26d5'); q.addColorStop(1, '#7702ff'); return q; };
function ball(x, y, r, a = 1) {
  if (r <= 0 || a <= 0) return; fg.globalAlpha = a; const h = fg.createRadialGradient(x, y, r * .6, x, y, r * 3.6); h.addColorStop(0, 'rgba(204,38,213,.34)'); h.addColorStop(1, 'rgba(204,38,213,0)'); fg.fillStyle = h; fg.beginPath(); fg.arc(x, y, r * 3.6, 0, 7); fg.fill();
  fg.fillStyle = gr(fg, x - r, y - r, x + r, y + r); fg.beginPath(); fg.arc(x, y, r, 0, 7); fg.fill(); fg.globalAlpha = 1;
}
function draw(t) {
  const [cx, cy, s] = cam(t), X = x => 960 + (x - cx) * s, Y = y => 540 + (y - cy) * s;
  W.style.transform = `translate(${960 - cx * s}px,${540 - cy * s}px) scale(${s})`; W.style.visibility = t < 25.8 ? 'visible' : 'hidden';
  bg.fillStyle = '#fff'; bg.fillRect(0, 0, 1920, 1080); fg.clearRect(0, 0, 1920, 1080);
  // codigo
  const n1 = Math.floor(u(t, .35, 1.65) * L1.length), n2 = Math.floor(u(t, 2, 2.75) * L2.length);
  const line = (L, n) => n >= L.length ? esc(L) : esc(L.slice(0, n));
  $('#code').innerHTML = line(L1, n1) + '\n' + line(L2, n2);
  const second = t >= 1.95, cn = second ? n2 : n1, kx = -500 + cn * cw + 8, ky = second ? 0 : -108;
  const pulse = u(t, 2.78, 3.05), blink = (t < .35 || (t > 1.65 && t < 1.95)) ? (Math.floor(t * 4) % 2 ? .15 : 1) : 1;
  if (t < 2.78) { fg.globalAlpha = blink; fg.fillStyle = '#7702ff'; fg.fillRect(X(kx), Y(ky - 48 + 54), 7 * s, 92 * s); fg.globalAlpha = 1; }
  // arbol
  const zoomed = u(s, .75, 2.2), shown = t > 3.9 && t < 25.8;
  if (shown) {
    const wave = l => { let v = 0; for (const w of [5, 6, 7]) { const d = t - w - l * .16; if (d > 0) v = Math.max(v, 1 - cl(d / .62)); } return t < 7.75 ? v : 0; };
    const calm = eo(u(t, 7.6, 8)), grow = l => eo(u(t, 4.05 + l * .13, 4.7 + l * .13));
    bg.lineCap = 'round';
    for (let i = 1; i < N.length; i++) {
      const n = N[i], a = grow(n.l), [x0, y0, x1, y1] = ends(i), m = (y0 + y1) / 2; if (a <= 0) continue;
      bg.globalAlpha = a * (1 - .75 * zoomed); bg.strokeStyle = '#d9d4e0'; bg.lineWidth = cl(6 * s, 1.6, 5); bg.beginPath(); bg.moveTo(X(x0), Y(y0)); bg.bezierCurveTo(X(x0), Y(m), X(x1), Y(m), X(x1), Y(y1)); bg.stroke();
      const w = wave(n.l); if (w > 0) { bg.globalAlpha = w * .9; bg.strokeStyle = '#8d8697'; bg.lineWidth = 3; bg.stroke(); }
    }
    // rastro de la senal
    if (t > 8) for (const i of LIT) {
      const p = path(i), k = Math.pow(u(t, 8.02, HIT[i]), .8) * p.length; 
      p.forEach((q, j) => { const e = cl(k - j); if (e <= 0) return; bg.beginPath(); for (let z = 0; z <= 24; z++) { const [x, y] = bez(q, e * z / 24); z ? bg.lineTo(X(x), Y(y)) : bg.moveTo(X(x), Y(y)); } bg.globalAlpha = 1 - .55 * u(t, 9.6, 10.6); bg.strokeStyle = gr(bg, X(0), Y(150), X(N[i].x), Y(1350)); bg.lineWidth = cl(12 * s, 4, 7); bg.stroke(); });
    }
    for (let i = 1; i < N.length; i++) {
      const n = N[i], a = grow(n.l), lit = HIT[i] ? u(t, HIT[i], HIT[i] + .12) : 0, w = wave(n.l), other = HIT[i] ? 0 : 1; if (a <= 0) continue;
      const pop = HIT[i] ? 1 + .55 * Math.sin(Math.PI * u(t, HIT[i], HIT[i] + .45)) * (1 - zoomed) + .18 * lit * (1 - zoomed) : 1 + .1 * w;
      const ww = NW * s * a * pop, hh = NH * s * a * pop, x = X(n.x) - ww / 2, y = Y(n.y) - hh / 2; if (x > 1980 || x + ww < -60 || y > 1140 || y + hh < -60) continue;
      bg.globalAlpha = 1 - other * zoomed; bg.beginPath(); bg.roundRect(x, y, ww, hh, 10.5 * s * a * pop);
      bg.fillStyle = '#efecf3'; bg.fill(); if (w > 0) { bg.globalAlpha = w; bg.fillStyle = '#8d8697'; bg.fill(); }
      if (lit > 0) { bg.globalAlpha = lit; bg.fillStyle = gr(bg, x, y, x + ww, y + hh); bg.fill(); }
    }
    bg.globalAlpha = 1;
    // caja de la raiz
    const ra = u(t, 3.95, 4.5); if (ra > 0 && Y(150) > -20) { bg.globalAlpha = ra; bg.fillStyle = '#fff'; bg.strokeStyle = '#17141d'; bg.lineWidth = 3; bg.beginPath(); bg.roundRect(X(-590), Y(-150), 1180 * s, 300 * s, 46 * s); bg.fill(); bg.stroke(); bg.globalAlpha = 1; }
  }
  // tarjetas reales dentro de los nodos
  for (const [id, a0] of [['#ca', t < 18.7], ['#cb', t > 18.7 && t < 25.6]]) { const o = a0 ? u(s, 1.1, 2.6) : 0; $(id).style.opacity = o; if (o > 0) { const n = id == '#ca' ? N[A] : N[B], w = 660 * K * s, h = 430 * K * s; bg.save(); bg.globalAlpha = o; bg.shadowColor = 'rgba(60,20,90,.2)'; bg.shadowBlur = 70; bg.shadowOffsetY = 26; bg.fillStyle = gr(bg, X(n.x) - w / 2, Y(n.y) - h / 2, X(n.x) + w / 2, Y(n.y) + h / 2); bg.beginPath(); bg.roundRect(X(n.x) - 317 * K * s, Y(n.y) - 202 * K * s, 634 * K * s, 404 * K * s, 50 * K * s); bg.fill(); bg.restore(); } }
  // contador
  const c = $('#count'), wv = [5, 6, 7].filter(w => t >= w).pop();
  c.style.opacity = t < 8 ? u(t, 4.9, 5.1) * (1 - u(t, 7.5, 7.8)) : u(t, 8.8, 9) * (1 - u(t, 10.8, 11.1));
  c.textContent = t < 8 ? `${Math.round(cl(u(t, wv || 5, (wv || 5) + .6)) * 46)} of 46 components checked` : `${LIT.filter(i => t >= HIT[i]).length} of 46 components updated`;
  // la senal: sale del cursor de texto
  const pt = (w, k) => [mix(X(kx), 960, k), Y(ky + 52)];
  if (t >= 2.78 && t < 8.02) { const hop = -26 * Math.abs(Math.sin(u(t, 2.78, 3.5) * Math.PI)), k = io(u(t, 4, 5.2)), tx = mix(X(-500 + L2.length * cw + 60), X(0), k), ty = mix(Y(6 + 50), Y(150), k); const beat = t > 5 ? 1 + .22 * (1 - cl((t % 1) / .4)) : 1; ball(tx, ty + hop, mix(0, 25, back(pulse)) * mix(1, .62, k) * beat); if (t < 3.6) { fg.globalAlpha = .5 * (1 - u(t, 2.8, 3.5)); fg.strokeStyle = '#cc26d5'; fg.lineWidth = 5; fg.beginPath(); fg.arc(tx, ty, 30 + 150 * eo(u(t, 2.8, 3.5)), 0, 7); fg.stroke(); fg.globalAlpha = 1; } }
  if (t >= 8.02 && t < 9.9) for (const i of LIT) { const [x, y] = along(i, Math.pow(u(t, 8.02, HIT[i]), .8)); ball(X(x), Y(y), 14 * (1 - u(t, HIT[i], HIT[i] + .2))); if (t > HIT[i]) { const k = u(t, HIT[i], HIT[i] + .55); fg.globalAlpha = .7 * (1 - k); fg.strokeStyle = '#cc26d5'; fg.lineWidth = 4; fg.beginPath(); fg.arc(X(N[i].x), Y(N[i].y), 30 + 90 * eo(k), 0, 7); fg.stroke(); fg.globalAlpha = 1; } }
  // tienda: la senal cae en el precio
  const Q = (n, x, y) => [X(n.x + (x - 310) * K), Y(n.y + (y - 195) * K)];
  { const [px, py] = Q(N[A], 372, 188), k = u(t, 12.25, 13); if (t >= 12.25 && t < 13.2) { const [ax, ay] = Q(N[A], 310, 0); ball(mix(ax, px, k * k), mix(ay - 420, py, k * k), 22 * (1 - u(t, 13, 13.15))); } }
  $('#roll').style.transform = `translateY(${-104 * back(u(t, 13, 13.5))}px)`;
  $('#s1').style.opacity = eo(u(t, 12.5, 13)) * (1 - u(t, 17.3, 17.6)); $('#s1').style.transform = `translateY(${26 * (1 - eo(u(t, 12.5, 13)))}px)`;
  $('#hl').style.opacity = u(t, 13.9, 14.05); $('#hl').style.transform = `translateY(${62 * io(u(t, 14.3, 14.5))}px)`;
  { const k = u(t, 14.5, 14.9); $('#deal').style.opacity = u(k, 0, .15); $('#deal').style.transform = `scale(${mix(.2, 1, back(k))}) rotate(${mix(-14, 0, k)}deg)`; }
  $('#addt').textContent = t < 16.5 ? 'Add to cart' : 'Added'; $('#add b').style.opacity = u(t, 16.5, 16.65);
  const pr = (a) => 1 - .06 * Math.sin(Math.PI * u(t, a - .08, a + .22)); $('#add').style.transform = `scale(${pr(16.5)})`; $('#pay').style.transform = `scale(${pr(24.5)})`;
  // viaje de A a B siguiendo las ramas
  if (t >= 16.6 && t < 19.9) { const [sx, sy] = Q(N[A], 439, 321), up = [N[A].x, N[A].y - NH / 2], k0 = io(u(t, 17.15, 17.8));
    if (t < 17.8) ball(mix(sx, X(up[0]), k0), mix(sy, Y(up[1]), k0) - 40 * Math.sin(Math.PI * k0), 22 * back(u(t, 16.6, 16.95)));
    else { const v = tripV(t), at = tripAt; for (let q = 18; q >= 0; q--) { const z = Math.max(0, v - q * .05), [x, y] = at(z); if (q) { fg.globalAlpha = .5 * (1 - q / 19) * (1 - u(t, 19.2, 19.45)); fg.fillStyle = '#cc26d5'; fg.beginPath(); fg.arc(X(x), Y(y), 15 * (1 - q / 19), 0, 7); fg.fill(); fg.globalAlpha = 1; } else ball(X(x), Y(y), 21 * (1 - u(t, 19.5, 19.85))); } } }
  // formulario
  const m = Math.floor(u(t, 20, 21) * 8) + Math.floor(u(t, 22, 22.45) * 4), ok = t >= 22.5, bad = t >= 21.25 && !ok, foc = t > 19.9;
  $('#fld').textContent = MAIL.slice(0, m) + (foc && !ok && (t % .5 < .3 || (t < 21) || (t > 22)) ? '|' : ''); $('#fld').style.borderColor = ok ? '#15803d' : bad ? '#d11a3a' : foc ? '#7702ff' : '#cfc9d6';
  $('#fld').style.transform = `translateX(${bad ? 9 * Math.sin((t - 21.25) * 45) * (1 - u(t, 21.25, 21.65)) : 0}px)`;
  $('#msg').textContent = ok ? 'Looks good' : 'Enter a valid email'; $('#msg').style.color = ok ? '#15803d' : '#d11a3a'; $('#msg').style.opacity = ok ? u(t, 22.5, 22.7) : bad ? u(t, 21.25, 21.45) : 0;
  $('#tick').style.transform = `scale(${back(u(t, 22.5, 22.9)) * (t > 22.5 ? 1 : 0)})`; $('#pay').style.backgroundColor = ok ? '#17141d' : '#b9b3c1'; $('#pay b').style.opacity = u(t, 22.6, 22.9);
  $('#s2').style.opacity = eo(u(t, 19.8, 20.3)) * (1 - u(t, 24.6, 24.9)); $('#s2').style.transform = `translateY(${26 * (1 - eo(u(t, 19.8, 20.3)))}px)`;
  // cursor de mouse
  { const el = $('#cur'); let x = 0, y = 0, o = 0, z = 1; const mv = (t0, t1, n, px, py) => { const [bx, by] = Q(n, px, py), k = io(u(t, t0, t1)); x = mix(bx + 330, bx, k); y = mix(by + 330, by, k * k * (3 - 2 * k)); o = u(t, t0, t0 + .2) * (1 - u(t, t1 + .35, t1 + .6)); z = 1 - .18 * Math.sin(Math.PI * u(t, t1 - .08, t1 + .16)); };
    if (t > 15.4 && t < 17.3) mv(15.5, 16.5, N[A], 470, 325); else if (t > 23.3 && t < 25) mv(23.5, 24.5, N[B], 380, 322); el.style.opacity = o; el.style.transform = `translate(${x}px,${y}px) scale(${z})`; }
  // el boton inunda la pantalla y luego vuelve a ser la senal
  if (t >= 24.55 && t < 28.1) { const [x0, y0] = Q(N[B], 40, 276), [x1, y1] = Q(N[B], 580, 358), k = io(u(t, 24.55, 25.5)), b = u(t, 27.62, 28.02) ** 2 * (3 - 2 * u(t, 27.62, 28.02)); let l = mix(x0, -80, k), r = mix(x1, 2000, k), tp = mix(y0, -80, k), bt = mix(y1, 1160, k), rad = mix(20 * K * s, 120, k);
    if (b > 0) { const cxx = mix(960, 550, b), cyy = mix(540, 459, b), hw = mix(1130, 26, b), hh = mix(700, 26, b); l = cxx - hw; r = cxx + hw; tp = cyy - hh; bt = cyy + hh; rad = mix(120, 26, b); }
    fg.fillStyle = gr(fg, l, tp, r, bt); fg.beginPath(); fg.roundRect(l, tp, r - l, bt - tp, rad); fg.fill(); }
  [['#b0', 25.5], ['#b1', 26], ['#b2', 26.5], ['#b3', 27]].forEach(([id, a], i) => { const e = $(id), d = i == 3 ? .62 : .5, k = eo(u(t, a, a + .3)), q = i == 3 ? u(t, 27.42, 27.62) : 0; e.style.opacity = t >= a && t < a + d ? 1 - q : 0; e.style.transform = `translateY(${(1 - k) * 120}px) scale(${mix(.86, 1, k) + .03 * u(t, a, a + d) - .4 * q})`; });
  // logo oficial: se descubre desde la senal
  { const k = eo(u(t, 28, 28.75)), e = $('#logo'); e.style.opacity = t >= 28 ? 1 : 0; e.style.clipPath = `circle(${k * 140}% at 11.3% 50%)`; e.style.transform = `scale(${mix(1.12, 1, eo(u(t, 28, 28.9)))})`; if (t >= 28 && t < 28.8) { const q = u(t, 28, 28.8); fg.globalAlpha = .6 * (1 - q); fg.strokeStyle = '#cc26d5'; fg.lineWidth = 6; fg.beginPath(); fg.arc(550, 459, 40 + 520 * eo(q), 0, 7); fg.stroke(); fg.globalAlpha = 1; } }
  $('#cred').style.opacity = u(t, 29.4, 29.9); $('#veil').style.opacity = u(t, 31.5, 31.95);
}
const clock = { set t(v) { this._t = v; draw(v); }, get t() { return this._t || 0; } };
tl.fromTo(clock, { t: 0 }, { t: 32, duration: 32, ease: 'none' }, 0);
window.__timelines['main'] = tl;
