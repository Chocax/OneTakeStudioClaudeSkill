window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true }), $ = s => document.querySelector(s);
// cubic-bezier(.22,1,.36,1) = easeOutQuint
const OUT = 'power4.out', IO = 'power3.inOut';
const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), u = (t, a, b) => cl((t - a) / (b - a));
const eo = x => 1 - (1 - x) ** 5, io = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2, mix = (a, b, k) => a + (b - a) * k;
const cop = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, '.');
const show = (s, t) => tl.set(s, { opacity: 1 }, t);
function inn(id, t, st = .08) { show(id, t); tl.fromTo(id + ' .w', { opacity: 0, filter: 'blur(16px)', y: 14 }, { opacity: 1, filter: 'blur(0px)', y: 0, duration: .55, stagger: st, ease: OUT }, t); }
function out(id, t, d = .28) { tl.fromTo(id, { opacity: 1, filter: 'blur(0px)' }, { opacity: 0, filter: 'blur(14px)', duration: d, ease: 'power2.in', immediateRender: false }, t); }
// cámara: pone el punto (px,py) del celular en (sx,sy) con escala s
const ph = (px, py, s, sx = 960, sy = 540) => ({ x: sx - px * s, y: sy - py * s, scale: s });
const cam = (t, d, p, e = IO) => tl.to('#ph', { ...p, duration: d, ease: e }, t);
const pop = (s, t, d = .5) => tl.fromTo(s, { opacity: 0, scale: .82, y: 26 }, { opacity: 1, scale: 1, y: 0, duration: d, ease: 'back.out(1.5)' }, t);
const push = (a, b, t) => { tl.set(b, { opacity: 1 }, t); tl.fromTo(b, { xPercent: 100 }, { xPercent: 0, duration: .55, ease: OUT }, t); tl.to(a, { xPercent: -30, opacity: .3, duration: .55, ease: OUT }, t).set(a, { opacity: 0 }, t + .56); };
const cnt = (el, t, d, to, f) => { const o = { set v(x) { this._v = x; $(el).textContent = f(x * to); }, get v() { return this._v || 0; } }; tl.fromTo(o, { v: 0 }, { v: 1, duration: d, ease: 'power3.out' }, t); };
gsap.set(['#s2', '#s3', '#s4', '#s5'], { opacity: 0 }); gsap.set('#strike', { scaleX: 0 });

// 0-4 gancho
inn('#h1', .4, .09); out('#h1', 2.2); inn('#h2', 2.5, .09);
document.querySelectorAll('#h2 .b').forEach((e, i) => tl.to(e, { y: -70 - i * 46, x: [-150, 40, 210][i], rotation: [-9, 5, 13][i], opacity: 0, filter: 'blur(26px)', duration: .75, ease: 'power2.in' }, 3.5 + i * .07));
tl.to('#h2 .a', { opacity: 0, filter: 'blur(12px)', duration: .3, ease: 'power2.in' }, 4);
// 4-8 cifra
tl.fromTo('#cnt', { opacity: 0, filter: 'blur(14px)' }, { opacity: 1, filter: 'blur(0px)', duration: .4, ease: OUT }, 4.35);
{ const o = { set v(x) { this._v = x; $('#cn').textContent = 'US$' + cop(Math.round(x * 685) * 1000).slice(1).replace(/^0$/, '0'); }, get v() { return this._v || 0; } }; tl.fromTo(o, { v: 0 }, { v: 1, duration: 1.6, ease: 'power2.in' }, 4.4); }
tl.to('#cnt', { opacity: 0, filter: 'blur(18px)', x: -260, scale: 1.25, transformOrigin: '0 50%', duration: .45, ease: 'power3.in' }, 7.5);
tl.fromTo('#white', { opacity: 0 }, { opacity: 1, duration: .07, ease: 'none' }, 7.93).to('#white', { opacity: 0, duration: .75, ease: 'power2.out' }, 8.035);

// 8-12 inicio
const R = ph(300, 632, .78, 1400), L = ph(300, 632, .78, 500);
tl.set('#ph', { opacity: 1, ...ph(300, 330, 1.5) }, 7.98); cam(8, 1.5, R, 'expo.out');
cnt('#bal', 8.1, 1.3, 3630000, cop);
['#ho1', '#ho2', '#ho3'].forEach((s, i) => tl.fromTo(s, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: .5, ease: OUT }, 8.5 + i * .125));
inn('#h3', 8.75);
const tap = (t, from, to) => { tl.set('#touch', { x: from[0], y: from[1], scale: 1 }, 0 + t - 1.25).to('#touch', { opacity: 1, duration: .25 }, t - 1.2).to('#touch', { x: to[0], duration: 1.05, ease: 'power2.inOut' }, t - 1.2).to('#touch', { y: to[1], duration: 1.05, ease: 'power3.out' }, t - 1.2).to('#touch', { scale: .72, duration: .1, ease: 'power2.out' }, t - .08).to('#touch', { scale: 1.15, opacity: 0, duration: .3, ease: 'power2.out' }, t + .06); };
const press = (s, t) => tl.to(s, { scale: .93, duration: .1, ease: 'power2.out' }, t - .08).to(s, { scale: 1, duration: .3, ease: OUT }, t + .04);
if (M.bsend) { tap(11.5, [520, 1080], M.bsend.c); press('#bsend', 11.5); }
out('#h3', 11.45);

// 12-19 reglas
push('#s1', '#s2', 11.56); inn('#h4', 12.1);
cnt('#amt', 12.1, .95, 500, x => 'US$' + Math.round(x));
document.querySelectorAll('#split i').forEach((e, i) => tl.fromTo(e, { scaleX: 0, transformOrigin: '0 50%' }, { scaleX: 1, duration: .4, ease: OUT }, 13 + i * .125));
tl.fromTo('#rlist', { opacity: 0 }, { opacity: 1, duration: .4 }, 13.6); cam(13.2, 1, ph(300, M.rlist ? M.rlist.c[1] - 40 : 700, 1.4, 1395));
[1, 2, 3].forEach((n, i) => { const t = 14 + i; tl.fromTo('#ru' + n, { opacity: 0, x: 90 }, { opacity: 1, x: 0, duration: .5, ease: OUT }, t); tl.fromTo('#ru' + n + ' .chip', { opacity: 0, scale: .6, transformOrigin: '0 50%' }, { opacity: 1, scale: 1, duration: .4, ease: 'back.out(2)' }, t + .5); });
out('#h4', 18.55); cam(17.6, .9, ph(300, 632, .9, 1395));
// 19-24 orbita
cam(19, .85, ph(300, 632, .3, 960, 640), 'power3.in'); tl.to('#ph', { opacity: 0, duration: .25, ease: 'none' }, 19.6);
tl.fromTo('#pill', { opacity: 0, scale: .35 }, { opacity: 1, scale: 1, duration: .6, ease: 'back.out(1.5)' }, 19.65);
inn('#h5', 19.9, .06); out('#h5', 23.25);
tl.to('#pill', { scale: .5, opacity: 0, duration: .3, ease: 'power3.in' }, 23.75);
// 24-28 revisar
tl.set('#s2', { opacity: 0 }, 20).set('#s3', { opacity: 1 }, 20).set('#ph', ph(300, 632, .2, 960, 640), 23.8).to('#ph', { opacity: 1, duration: .15 }, 23.85);
cam(23.85, 1, ph(300, M.kv ? M.kv.c[1] - 10 : 600, 1.28, 480), 'expo.out');
document.querySelectorAll('#kv>div').forEach((e, i) => tl.fromTo(e, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .45, ease: OUT }, 24.15 + i * .125));
inn('#h6', 24.4); tl.to('#strike', { scaleX: 1, duration: .3, ease: 'power3.out' }, 25);
cam(26, .9, ph(300, 860, 1.12, 480));
if (M.bgo) { tap(27.5, [560, 760], M.bgo.c); press('#bgo', 27.5); }
out('#h6', 27.35);
// el boton se vuelve el mundo
if (M.bgo) { const s = 1.12, x = 480 - 300 * s, y = 540 - 860 * s, b = M.bgo; tl.set('#flood', { opacity: 1, left: x + b.x * s, top: y + b.y * s, width: b.w * s, height: b.h * s, borderRadius: b.h * s / 2 }, 27.56).to('#flood', { left: -60, top: -60, width: 2040, height: 1200, borderRadius: 120, duration: .5, ease: 'power3.in' }, 27.56); }
tl.fromTo('#fl', { opacity: 0 }, { opacity: 1, duration: .3, ease: 'none' }, 28.04);
{ const o = { set v(x) { this._v = x; $('#sec').textContent = Math.round(x); }, get v() { return this._v || 1; } }; tl.set(o, { v: 1 }, 0);[2, 3, 4].forEach((n, i) => { tl.set(o, { v: n }, 28.6 + i * .5); }); }
[28.6, 29.1, 29.6].forEach(t => tl.fromTo('#sec', { y: 46, opacity: .15, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: .32, ease: OUT, immediateRender: false }, t));
tl.to('#fl', { opacity: 0, filter: 'blur(10px)', duration: .22, ease: 'power2.in' }, 30.4);
// 31-34 llega
const RC = ph(300, 632, .8, 1400);
tl.set('#s3', { opacity: 0 }, 29).set('#s4', { opacity: 1 }, 29).set('#ph', RC, 29);
if (M.okr) { const s = .8, b = M.okr; tl.to('#flood', { left: RC.x + b.x * s, top: RC.y + b.y * s, width: b.w * s, height: b.h * s, borderRadius: b.h * s / 2, duration: .6, ease: 'power3.inOut' }, 30.5).to('#flood', { opacity: 0, duration: .25 }, 31.08); }
tl.fromTo('#okr', { scale: .9 }, { scale: 1, duration: .5, ease: 'back.out(2.2)' }, 31.08);
cnt('#got', 30.9, 1, 1950000, cop);
[1, 2, 3].forEach((n, i) => tl.fromTo('#re' + n, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: .5, ease: OUT }, 31.25 + i * .25));
inn('#h7', 31.2); cam(31.35, 1.3, ph(300, 500, 1.2, 1395), 'power2.inOut'); out('#h7', 33.7);
// 34-37.5 la regla se cumple
push('#s4', '#s5', 34); cam(34, .8, ph(300, M.dcard ? M.dcard.c[1] : 450, 1.38, 1395));
tl.fromTo('#nor', { scale: .3 }, { scale: 1, duration: .5, ease: 'back.out(2.4)' }, 34.4).to('#nor', { backgroundColor: '#8f1f3c', duration: .2 }, 34.5);
tl.to('#dcard', { keyframes: { x: [0, -16, 13, -8, 4, 0] }, duration: .42, ease: 'none' }, 34.5);
inn('#h8', 34.6); out('#h8', 37.1);
cam(37.15, .7, ph(300, 632, .5, 960, 1500), 'power3.in'); tl.set('#ph', { opacity: 0 }, 37.9);
// 37.5-43 cuatro en una
inn('#h9', 37.6, .06);[0, 1, 2, 3].forEach(i => { tl.fromTo('#k' + i, { opacity: 0, y: 380, rotation: 5 - i * 3 }, { opacity: 1, y: 0, rotation: 0, duration: .65, ease: OUT }, 37.75 + i * .125); const dx = 760 - (115 + 430 * i); tl.to('#k' + i, { y: -26, duration: .22, ease: 'power2.out' }, 39.5).to('#k' + i, { x: dx, y: 0, rotation: (i - 1.5) * 4, duration: .3, ease: 'power4.in' }, 39.72).to('#k' + i, { opacity: 0, duration: .08 }, 40.02); });
out('#h9', 39.6);
tl.fromTo('#one', { opacity: 0, scale: .8 }, { opacity: 1, scale: 1, duration: .55, ease: 'back.out(1.9)' }, 40); inn('#h10', 40.15, .07); out('#h10', 42.75);
// 43-48 cierre
tl.to('#onein', { opacity: 0, duration: .2 }, 42.85).to('#one', { left: 850, top: 300, width: 220, height: 220, borderRadius: 48, duration: .65, ease: IO }, 42.85).to('#oneg', { opacity: 1, duration: .4 }, 43).set('#onew', { opacity: 1 }, 43.3).to('#wp', { strokeDashoffset: 0, duration: .7, ease: 'power2.inOut', autoRound: false }, 43.3);
inn('#wm', 44, .06); inn('#tag', 44.5, .07); inn('#url', 45); inn('#aca', 45.4, .03);
tl.to('#black', { opacity: 1, duration: .75, ease: 'power1.in' }, 47.2);

// lienzo: aurora, particulas, linea y orbitas; todo depende solo de t
const cv = $('#bg'), g = cv.getContext('2d'); let sd = 77; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647;
const P = Array.from({ length: 110 }, () => ({ x: rnd(), y: rnd(), z: .25 + rnd() * .9, p: rnd() * 6.3 }));
const ac = document.createElement('canvas'); ac.width = 240; ac.height = 135; const ag = ac.getContext('2d');
const nz = document.createElement('canvas'); nz.width = nz.height = 256; { const n = nz.getContext('2d'), d = n.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = rnd() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 13; } n.putImageData(d, 0, 0); }
const KF = [[0, 0], [1, .16], [4, .2], [7.7, .45], [8.05, 1], [9.5, .62], [19, .55], [20, .8], [24, .55], [34, .5], [34.5, .72], [37, .5], [39.95, .5], [40.1, .95], [43, .7], [44, .95], [47, .8]];
const key = t => { for (let i = 1; i < KF.length; i++) if (t < KF[i][0]) return mix(KF[i - 1][1], KF[i][1], io(u(t, KF[i - 1][0], KF[i][0]))); return KF[KF.length - 1][1]; };
const B = [['0,144,247', .12, .1, .62, 0], ['186,98,252', .86, .06, .58, 2], ['242,65,107', .8, 1.02, .56, 4], ['245,86,0', .16, 1.08, .46, 5]];
const ST = [8, 11.6, 19.2, 23.9, 30.6, 34, 37.3, 42.9], pan = t => ST.reduce((a, s) => a + io(u(t, s - .1, s + .9)), 0);
const ARC = $('#arc'), AL = ARC.getTotalLength();
const LX = v => -60 + 1700 * v, LY = v => 960 - 800 * v ** 2.6;
const ORB = [[470, 205, 30], [470, 205, 150], [470, 205, 270], [760, 330, 90], [760, 330, 210], [760, 330, 330]], NE = ORB.map((_, i) => $('#n' + i)), NW = M.nw || [360, 300, 240, 350, 300, 300];
function draw(t) {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(0, 0, 1920, 1080);
  const k = key(t), pn = pan(t); g.globalCompositeOperation = 'lighter';
  ag.globalCompositeOperation = 'source-over'; ag.fillStyle = '#000'; ag.fillRect(0, 0, 240, 135); ag.globalCompositeOperation = 'lighter';
  for (const [c, x, y, r, p] of B) { const X = 240 * (x + .07 * Math.sin(t * .35 + p + pn * .9)), Y = 135 * (y + .08 * Math.cos(t * .29 + p)), Q = 240 * r; const a = ag.createRadialGradient(X, Y, 0, X, Y, Q); a.addColorStop(0, `rgba(${c},${.5 * k})`); a.addColorStop(.35, `rgba(${c},${.22 * k})`); a.addColorStop(.7, `rgba(${c},${.05 * k})`); a.addColorStop(1, `rgba(${c},0)`); ag.fillStyle = a; ag.fillRect(0, 0, 240, 135); }
  g.imageSmoothingQuality = 'high'; g.drawImage(ac, 0, 0, 1920, 1080);
  const fa = u(t, .1, 1.2);
  for (const q of P) { const X = ((q.x * 1920 + t * 9 * q.z - pn * 230 * q.z) % 1960 + 1960) % 1960 - 20, Y = ((q.y * 1080 - t * 16 * q.z) % 1120 + 1120) % 1120 - 20, a = fa * (.16 + .3 * q.z) * (.65 + .35 * Math.sin(t * 1.6 + q.p)); g.fillStyle = `rgba(215,225,255,${a})`; g.beginPath(); g.arc(X, Y, .8 + 1.9 * q.z, 0, 7); g.fill(); }
  if (t > 4.2 && t < 8.1) {
    const v = cl(.02 + .98 * u(t, 4.4, 7.5) ** 1.9), z = 1 + 2.6 * u(t, 7.3, 8) ** 3, px = LX(1), py = LY(1); g.save(); g.translate(mix(px, 960, u(t, 7.3, 8) ** 3), mix(py, 540, u(t, 7.3, 8) ** 3)); g.scale(z, z); g.translate(-px, -py);
    const lg = g.createLinearGradient(0, 960, 1640, 160); lg.addColorStop(0, '#0090f7'); lg.addColorStop(.4, '#ba62fc'); lg.addColorStop(.75, '#f2416b'); lg.addColorStop(1, '#ff7a33'); g.strokeStyle = lg; g.lineCap = 'round'; g.lineJoin = 'round';
    g.beginPath(); for (let i = 0; i <= 120; i++) { const w = v * i / 120; i ? g.lineTo(LX(w), LY(w)) : g.moveTo(LX(w), LY(w)); }
    for (const [w, a] of [[46, .05], [28, .09], [15, .2], [7, 1]]) { g.lineWidth = w; g.globalAlpha = a; g.stroke(); } g.globalAlpha = 1;
    const X = LX(v), Y = LY(v), rr = 130 + 160 * u(t, 7, 8); const h = g.createRadialGradient(X, Y, 0, X, Y, rr); h.addColorStop(0, 'rgba(255,255,255,1)'); h.addColorStop(.09, 'rgba(255,235,225,.9)'); h.addColorStop(.3, 'rgba(255,140,110,.28)'); h.addColorStop(1, 'rgba(255,90,80,0)'); g.fillStyle = h; g.beginPath(); g.arc(X, Y, rr, 0, 7); g.fill(); g.restore();
  }
  const oa = eo(u(t, 19.6, 20.6)) * (1 - u(t, 23.2, 23.7));
  if (oa > 0) { g.fillStyle = '#fff'; for (const [rx, ry, n, w] of [[285, 118, 60, .6], [470, 205, 100, -.4], [760, 330, 150, .3]]) for (let i = 0; i < n; i++) { const a = i / n * 6.2832 + t * w * .3; g.globalAlpha = oa * (.3 + .3 * Math.sin(a)); g.beginPath(); g.arc(960 + rx * oa * Math.cos(a), 640 + ry * oa * Math.sin(a), 2.3, 0, 7); g.fill(); } g.globalAlpha = 1; }
  g.globalCompositeOperation = 'source-over'; const fr = Math.floor(t * 30), ox = fr * 97 % 256, oy = fr * 61 % 256; for (let x = -ox; x < 1920; x += 256) for (let y = -oy; y < 1080; y += 256) g.drawImage(nz, x, y);
  ORB.forEach(([rx, ry, d], i) => {
    const e = NE[i]; if (t < 18.9 || t > 24) { e.style.opacity = 0; return; }
    const from = i < 3, a = (d + (t - 19) * 9) * Math.PI / 180, kk = eo(u(t, 19.1 + (from ? i * .1 : .55 + i * .08), 20.3 + (from ? i * .1 : .45 + i * .08))), bk = u(t, 23.15, 23.8) ** 3, dep = 1 + .13 * Math.sin(a);
    const sx = from ? 1395 : 960, sy = from ? 540 + (M.rlist ? (M['ru' + (i + 1)].c[1] - 632) * .9 : 0) : 640; let x = mix(sx, 960 + rx * Math.cos(a), kk), y = mix(sy, 640 + ry * Math.sin(a), kk) - (from ? 130 * Math.sin(Math.PI * kk) : 0), s = mix(from ? .8 : .3, dep, kk); x = mix(x, 960, bk); y = mix(y, 640, bk); s *= 1 - .75 * bk;
    e.style.opacity = u(kk, 0, .12) * (1 - u(bk, .6, 1)); e.style.zIndex = Math.sin(a) > 0 ? 3 : 1; e.style.transform = `translate(${x - NW[i] / 2}px,${y - 42}px) scale(${s})`;
  });
  const f = u(t, 28.1, 30.1), q = f < .5 ? 2 * f * f : 1 - 2 * (1 - f) ** 2, pt = ARC.getPointAtLength(AL * q);
  ARC.setAttribute('stroke-dashoffset', 100.5 - 100.5 * q); $('#fdot').style.transform = `translate(${pt.x}px,${pt.y}px)`;
}
$('#pill').style.zIndex = 2;
const clock = { set t(v) { this._t = v; draw(v); }, get t() { return this._t || 0; } };
tl.fromTo(clock, { t: 0 }, { t: 48, duration: 48, ease: 'none' }, 0);
window.__timelines['main'] = tl;
