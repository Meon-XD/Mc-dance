/* props [] */
// ==========================================================================
//  MINECRAFT 3D DANCE v2  -  Dance 1, Dance 2, Gabungan, dunia dari seed, kamera keyframe
//  Renderer 3D sendiri (software z-buffer) di atas canvas 2D, tanpa library.
//
//  Semua pengaturan lewat objek `props` (opsional, ada nilai default):
//    props.skin    : URL / data-URI skin (default: skin tertanam di SKIN)
//    props.slim    : true = skin Alex (lengan 3px)
//    props.dance   : 'dance1' | 'dance2' | 'combo'   (combo = 1 lalu 2, nyambung/blend)
//    props.bg      : 'world' (dunia dari seed) | 'stage' (panggung neon)
//    props.seed    : seed dunia (angka atau teks)
//    props.spin    : putar pemain (derajat), props.autospin: putar otomatis 1x per loop
//    props.cam     : { mode:'preset'|'manual'|'keys',
//                      preset:'default'|'orbit'|'zoom'|'eagle'|'head'|'hands'|'feet'|'cinema',
//                      manual:{yaw,pitch,zoom,follow,fs,ox,oy,oz},
//                      keys:[{t,yaw,pitch,zoom,follow,fs,ox,oy,oz}] }
//      follow: 'none'|'head'|'torso'|'hands'|'hand_r'|'hand_l'|'feet'  (fs = kekuatan 0..1)
//  Catatan: "dunia seed" adalah terrain bergaya Minecraft yang dibuat dari seed
//  (deterministik), BUKAN hasil generator Minecraft asli, jadi tidak identik dengan game.
// ==========================================================================
(function () {
const SKIN = 'data:image/png;base64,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';
const SLIM_DEFAULT = false;
const CAM_SWAY = 12;          // goyangan kamera preset 'default'
const L1 = 11.25, TA = 8, BL = 0.3;   // dance 1: total loop, akhir bagian 1, lama blend

const PR = (typeof props !== 'undefined' && props) ? props : {};
const dm = String(PR.dance === undefined ? 'combo' : PR.dance).toLowerCase();
const MODE = (dm === '1' || dm === 'd1' || dm === 'dance1') ? 1 : (dm === '2' || dm === 'd2' || dm === 'dance2') ? 2 : 3;
const BG = PR.bg === 'stage' ? 'stage' : 'world';
const SEEDSTR = (PR.seed === undefined || PR.seed === null || PR.seed === '') ? 'minecraft' : String(PR.seed);
const SPIN = +PR.spin || 0, AUTOSPIN = !!PR.autospin;
const SLIM = PR.slim === undefined ? SLIM_DEFAULT : !!PR.slim;
const skinSrc = PR.skin || SKIN;
const CAMO = PR.cam || {};
const CMODE = CAMO.mode || 'preset';

const G = (typeof window !== 'undefined') ? window : globalThis;
const ST = G.__mcDance || (G.__mcDance = { skins: {}, worlds: {} });

// ---------- util canvas / skin ----------
function mk(w, h) {
  if (typeof document !== 'undefined') { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  return new OffscreenCanvas(w, h);
}
function finishSkin(s, cv) {
  const w = cv.width, h = cv.height;
  const d = cv.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data;
  let op = true;
  for (let i = 3; i < d.length; i += 4) if (d[i] < 250) { op = false; break; }
  s.d = d; s.w = w; s.h = h; s.k = w / 64; s.legacy = (h * 2 === w); s.opaque = op; s.ready = true;
}
function fallbackSkin(s) {
  const c = mk(64, 64), g = c.getContext('2d');
  const R = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x, y, w, h); };
  R('#b9835c', 0, 0, 32, 16); R('#3b2a1e', 8, 0, 16, 8); R('#3b2a1e', 0, 8, 32, 3); R('#3b2a1e', 24, 8, 8, 8);
  R('#2f9aa6', 16, 16, 24, 16);
  R('#b9835c', 40, 16, 16, 16); R('#2f9aa6', 40, 16, 16, 10);
  R('#b9835c', 32, 48, 16, 16); R('#2f9aa6', 32, 48, 16, 10);
  R('#2b3a8c', 0, 16, 16, 16); R('#2b3a8c', 16, 48, 16, 16);
  R('#555a66', 0, 28, 16, 4); R('#555a66', 16, 60, 16, 4);
  finishSkin(s, c);
}
function getSkin(src) {
  let s = ST.skins[src];
  if (s) return s;
  s = ST.skins[src] = { ready: false };
  try {
    const im = new Image();
    im.crossOrigin = 'anonymous';
    im.onload = () => {
      try { const c = mk(im.naturalWidth, im.naturalHeight); c.getContext('2d').drawImage(im, 0, 0); finishSkin(s, c); }
      catch (e) { fallbackSkin(s); }
    };
    im.onerror = () => fallbackSkin(s);
    im.src = src;
  } catch (e) { fallbackSkin(s); }
  return s;
}

// ---------- matriks 4x3 : [3x3 baris-demi-baris, tx,ty,tz] ----------
const D2R = Math.PI / 180;
function mul(A, B) { // terapkan B dulu, lalu A
  return [
    A[0]*B[0]+A[1]*B[3]+A[2]*B[6], A[0]*B[1]+A[1]*B[4]+A[2]*B[7], A[0]*B[2]+A[1]*B[5]+A[2]*B[8],
    A[3]*B[0]+A[4]*B[3]+A[5]*B[6], A[3]*B[1]+A[4]*B[4]+A[5]*B[7], A[3]*B[2]+A[4]*B[5]+A[5]*B[8],
    A[6]*B[0]+A[7]*B[3]+A[8]*B[6], A[6]*B[1]+A[7]*B[4]+A[8]*B[7], A[6]*B[2]+A[7]*B[5]+A[8]*B[8],
    A[0]*B[9]+A[1]*B[10]+A[2]*B[11]+A[9], A[3]*B[9]+A[4]*B[10]+A[5]*B[11]+A[10], A[6]*B[9]+A[7]*B[10]+A[8]*B[11]+A[11]];
}
const T = (x, y, z) => [1,0,0, 0,1,0, 0,0,1, x,y,z];
function RX(a) { a *= D2R; const c = Math.cos(a), s = Math.sin(a); return [1,0,0, 0,c,s, 0,-s,c, 0,0,0]; } // + = ujung bawah ke DEPAN
function RY(a) { a *= D2R; const c = Math.cos(a), s = Math.sin(a); return [c,0,s, 0,1,0, -s,0,c, 0,0,0]; }
function RZ(a) { a *= D2R; const c = Math.cos(a), s = Math.sin(a); return [c,-s,0, s,c,0, 0,0,1, 0,0,0]; }
const ap = (M, x, y, z) => [M[0]*x+M[1]*y+M[2]*z+M[9], M[3]*x+M[4]*y+M[5]*z+M[10], M[6]*x+M[7]*y+M[8]*z+M[11]];
const lin = (M, x, y, z) => [M[0]*x+M[1]*y+M[2]*z, M[3]*x+M[4]*y+M[5]*z, M[6]*x+M[7]*y+M[8]*z];
const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
const sm = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const mix = (a, b, f) => a + (b - a) * f;

// ==========================================================================
//  KOREOGRAFI   (derajat; l = kiri karakter = kanan layar, r = kanan karakter)
//  x/jump geser & lompat | bx condong depan, bz miring, by putar badan
//  hx angguk, hz miring kepala, hy tengok | rtx/rty/rtz = putar seluruh badan (salto/headstand)
//  kaki: hx paha depan, hz buka samping, ty putar paha, k tekuk lutut
//  lengan: ax angkat depan, az buka samping, at putar, ae tekuk siku, af putar lengan bawah
// ==========================================================================
const NEU = { x:0, jump:0, bx:0, bz:0, by:0, hx:0, hy:0, hz:0, rtx:0, rty:0, rtz:0,
  lhx:0, lhz:4, lty:0, lk:0, rhx:0, rhz:4, rtl:0, rk:0,
  lax:0, laz:6, lat:0, lae:0, laf:0, rax:0, raz:6, rat:0, rae:0, raf:0 };
const PK = Object.keys(NEU);
// huruf BESAR = kedua sisi sekaligus: AX AZ AT AE AF (lengan), HX HZ TY KN (kaki)
const MAP = { AX:['lax','rax'], AZ:['laz','raz'], AT:['lat','rat'], AE:['lae','rae'], AF:['laf','raf'],
              HX:['lhx','rhx'], HZ:['lhz','rhz'], TY:['lty','rtl'], KN:['lk','rk'] };
const K = o => { const r = Object.assign({}, NEU); for (const k in o) (MAP[k] || [k]).forEach(n => r[n] = o[k]); return r; };
function lerpP(a, b, f) { const r = {}; for (const k of PK) r[k] = a[k] + (b[k] - a[k]) * f; return r; }

// ---------------- DANCE 1 (siklus 2 dtk x4, lalu kepalan di dagu + goyang) ----------------
const CYC = [
  K({ x:-1, bx:8, bz:-4, by:-8, hx:4, hz:6, HX:38, HZ:22, KN:62, TY:14, rax:62, rae:118, lax:22, laz:-8, lae:55 }),
  K({ bz:3, by:6, hz:-5, HX:6, HZ:6, KN:12, rax:10, raz:150, rae:25, lax:62, lae:118 }),
  K({ bz:5, by:8, HX:4, HZ:6, KN:10, rax:12, raz:118, rae:75, lax:62, lae:118, laz:4 }),
  K({ x:1, bx:8, bz:4, by:8, hx:4, hz:-6, HX:38, HZ:22, KN:62, TY:14, lax:62, lae:118, rax:22, raz:-8, rae:55 }),
  K({ HX:4, HZ:6, KN:8, AX:125, AZ:38, AE:85, AT:-35 }),
  K({ HX:4, HZ:6, KN:8, AX:60, AZ:40, AE:115, hx:3 }),
  K({ bx:4, HX:45, HZ:28, KN:80, TY:18, AX:-5, AZ:38, AE:22, hx:6 }),
  K({ HX:4, HZ:6, KN:8, AX:28, AZ:-4, AE:125 }),
  K({ HX:4, HZ:6, KN:8, AX:78, AZ:-34, AE:112, hx:-2 }),
  K({ bx:3, HX:42, HZ:26, KN:66, TY:16, AX:-8, AZ:36, AE:12 }),
  K({ HX:6, HZ:10, KN:14, AX:8, AZ:44, AE:72 }),
  K({ bz:-3, hz:6, HX:6, HZ:6, KN:12, rax:12, raz:135, rae:60, lax:62, lae:118 }),
];
function poseA(tt) {
  const c = (((tt % 2) + 2) % 2) * 6, i = Math.floor(c) % 12, f = c - Math.floor(c);
  return lerpP(CYC[i], CYC[(i + 1) % 12], sm((f - 0.1) / 0.8));
}
function poseB(u) {
  const w = u * 2 * Math.PI / 1.2, s = Math.sin(w), b = Math.sin(2 * w);
  return K({ x:2.2*s, bz:7*s, by:6*Math.sin(w + 1), bx:3, hx:4, hz:-8*s, hy:6*s,
    HX:28, HZ:14, TY:10, lk:42+14*s+6*b, rk:42-14*s+6*b, lhz:14+7*s, rhz:14-7*s, AX:42, AZ:18, AE:138+6*b });
}
function poseD1(u) {
  if (u < TA - BL) return poseA(u);
  if (u < TA) return lerpP(poseA(u), poseB(u - TA), sm((u - (TA - BL)) / BL));
  return poseB(u - TA);
}

// ---------------- DANCE 2 (stance lebar -> tendangan/membungkuk -> goyang lengan -> headstand) ----------------
const W2 = { HX: 10, HZ: 16, KN: 24, TY: 10 };
const S2 = o => K(Object.assign({}, W2, o));
const D2 = [];
const d2 = (n, p) => D2.push([n / 6, p]);
// karakter 1: stance lebar, lengan menjangkau ke samping + siku ditekuk
d2(0,  S2({ bz:-3, by:-8, hz:4, raz:92, rae:6, laz:62, lae:100, lat:-20 }));
d2(1,  S2({ x:-1.5, bz:-5, by:-14, rax:82, raz:8, rae:105, laz:70, lae:85 }));
d2(2,  S2({ KN:20, by:-6, rax:55, raz:45, rae:40, lax:45, laz:10, lae:110 }));
d2(3,  S2({ bx:4, by:5, AX:58, AZ:8, AE:122 }));
d2(4,  S2({ by:10, raz:72, rae:55, rax:15, laz:72, lae:80 }));
d2(5,  S2({ KN:30, bx:6, AX:76, AZ:14, AE:128, hx:6 }));
d2(6,  S2({ bz:3, by:-10, raz:92, rae:8, laz:68, lae:96 }));
d2(7,  S2({ x:-1, bz:4, by:-12, raz:88, rae:6, laz:70, lae:100 }));
d2(8,  S2({ x:-2, bz:5, by:-14, raz:80, rae:10, laz:72, lae:98 }));
d2(9,  S2({ bz:2, by:-8, raz:92, rae:8, laz:88, lae:62 }));
d2(10, S2({ bz:-4, by:6, hz:8, AZ:84, AE:96, AX:6 }));
// karakter 2: condong, tendang, membungkuk dalam
d2(11, K({ HX:8, HZ:10, KN:20, rhx:-22, rk:75, bx:26, by:12, hx:-6, AX:42, AE:85 }));
d2(12, K({ bx:30, by:14, lhx:12, lk:30, rhx:-45, rk:105, hx:-8, AX:50, AE:95 }));
d2(13, K({ bx:8, by:-18, hy:-10, lhx:6, lk:14, rhx:10, rhz:42, rk:95, AX:48, AE:105, bz:6 }));
d2(14, K({ bx:24, by:-6, AX:72, AE:120, lhx:14, lk:34, rhx:8, rk:44, hx:8 }));
d2(15, K({ bx:14, by:16, lax:52, laz:42, lae:50, rax:38, rae:96, lhx:10, lk:26, rhx:10, rk:26 }));
d2(16, K({ bx:12, by:10, AX:42, AE:100, HX:12, KN:26, HZ:10 }));
d2(17, K({ bx:52, by:-14, HX:72, KN:102, HZ:14, AX:24, AE:50, hx:-4 }));
d2(18, K({ bx:62, by:-22, HX:84, KN:112, HZ:16, AX:10, AE:36, hx:22 }));
d2(19, K({ bx:32, by:-8, HX:44, KN:64, HZ:14, AX:34, AE:74 }));
d2(20, K({ bx:8, HX:12, KN:22, HZ:10, AX:58, AE:116 }));
d2(21, K({ bx:5, by:6, HX:12, KN:22, HZ:10, lax:62, lae:110, rax:42, rae:92 }));
d2(22, S2({ KN:20, AX:20, AE:60, AZ:14 }));
// karakter 3: stance lebar, lengan ayun ke samping
d2(23, S2({ KN:34, HZ:20, AZ:72, AE:72 }));
d2(24, S2({ by:-24, bz:4, rax:62, raz:20, rae:82, lax:12, laz:46, lae:40 }));
d2(25, K({ HX:30, HZ:18, KN:46, TY:12, bx:10, AX:44, AE:92, hx:4 }));
d2(26, K({ HX:14, HZ:24, KN:24, TY:10, AZ:86, AE:22 }));
d2(27, K({ HX:50, HZ:20, KN:68, TY:14, bx:12, AX:72, AZ:-22, AE:102 }));
d2(28, K({ HX:16, HZ:22, KN:28, TY:12, AZ:42, AE:22 }));
d2(29, K({ HX:12, HZ:24, KN:26, TY:10, AZ:90, AE:12, by:-6 }));
d2(30, K({ HX:14, HZ:20, KN:30, TY:10, by:14, rax:62, raz:24, rae:70, lax:22, laz:62, lae:50 }));
d2(31, K({ bz:8, by:-6, lhz:26, rhz:8, lhx:14, rhx:10, lk:34, rk:22, raz:88, rae:14, laz:60, lae:86 }));
d2(32, K({ HX:12, HZ:18, KN:24, TY:10, AZ:84, AE:16, by:10 }));
d2(33, K({ HX:12, HZ:16, KN:22, TY:8, AZ:78, AE:44, by:-10, bz:-4 }));
// salto -> headstand (freeze) -> salto balik
const HS = o => K(Object.assign({ rtx:180, rty:150, rtz:-18, AX:170, AZ:28, AE:8, hx:-12, lhx:-6, lhz:12, lk:8, rhx:8, rhz:8, rk:55 }, o));
D2.push([5.62, K({ rtx:95, rty:80, rtz:-8, jump:18, AX:100, AZ:60, AE:30, HX:30, KN:60 })]);
D2.push([5.90, HS({})]);
D2.push([6.35, HS({ rtz:-24, rk:66, hz:5 })]);
D2.push([6.80, HS({ rtz:-16, rk:50, hz:-4, lhz:16 })]);
D2.push([7.25, HS({ rtz:-22, rk:62, hz:4 })]);
D2.push([7.55, HS({ rtz:-18, rk:55 })]);
D2.push([7.72, K({ rtx:90, rty:80, rtz:-8, jump:18, AX:90, AZ:60, AE:30, HX:30, KN:50 })]);
const L2 = 8.0;
D2.push([L2, D2[0][1]]);
function poseD2(u) {
  u = clamp(u, 0, L2 - 1e-6);
  let i = 0; while (i < D2.length - 2 && u >= D2[i + 1][0]) i++;
  const a = D2[i], b = D2[i + 1], f = (u - a[0]) / (b[0] - a[0]);
  return lerpP(a[1], b[1], sm((f - 0.06) / 0.88));
}

// ---------------- gabungan / loop ----------------
const LC = L1 + L2;
const LOOP = MODE === 1 ? L1 : MODE === 2 ? L2 : LC;
function wrapBlend(fn, L, u, nextFn) {
  if (u < L - BL) return fn(u);
  return lerpP(fn(u), nextFn(0), sm((u - (L - BL)) / BL));
}
function poseFor(tl) {
  if (MODE === 1) return wrapBlend(poseD1, L1, tl, poseD1);
  if (MODE === 2) return wrapBlend(poseD2, L2, tl, poseD2);
  return tl < L1 ? wrapBlend(poseD1, L1, tl, poseD2) : wrapBlend(poseD2, L2, tl - L1, poseD1);
}
function finalPose(tau) {
  const u = ((tau % LOOP) + LOOP) % LOOP;
  const p = poseFor(u);
  p.rty += SPIN + (AUTOSPIN ? 360 * u / LOOP : 0);
  return p;
}

// ---------- rig: matriks semua bagian + posisi sendi, ground-clamp ----------
const AWd = SLIM ? 3 : 4;
function rig(p) {
  const L0 = mul(T(p.x, 0, 0), mul(T(0, 12, 0), mul(RY(p.rty), mul(RX(-p.rtx), mul(RZ(-p.rtz), T(0, -12, 0))))));
  const legs = {}, arms = {};
  for (const s of [-1, 1]) {
    const c = s > 0 ? 'l' : 'r', ty = s > 0 ? p.lty : p.rtl;
    const Mh = mul(L0, mul(T(s * 2, 12, 0), mul(RX(p[c + 'hx']), mul(RZ(s * p[c + 'hz']), RY(s * ty)))));
    legs[c] = [Mh, mul(Mh, mul(T(0, -6, 0), RX(-p[c + 'k'])))];
  }
  const Mt = mul(L0, mul(T(0, 12, 0), mul(RX(-p.bx), mul(RZ(-p.bz), RY(p.by)))));
  const Mhd = mul(Mt, mul(T(0, 12, 0), mul(RX(-p.hx), mul(RZ(-p.hz), RY(p.hy)))));
  for (const s of [-1, 1]) {
    const c = s > 0 ? 'l' : 'r';
    const Mu = mul(Mt, mul(T(s * (4 + AWd / 2), 10, 0), mul(RX(p[c + 'ax']), mul(RZ(s * p[c + 'az']), RY(s * p[c + 'at'])))));
    arms[c] = [Mu, mul(Mu, mul(T(0, -4, 0), mul(RX(p[c + 'ae']), RY(s * p[c + 'af']))))];
  }
  const aw = AWd / 2;
  const parts = [[Mhd, -4, 0, -4, 4, 8, 4], [Mt, -4, 0, -2, 4, 12, 2],
    [legs.l[0], -2, -6, -2, 2, 0, 2], [legs.l[1], -2, -6, -2, 2, 0, 2], [legs.r[0], -2, -6, -2, 2, 0, 2], [legs.r[1], -2, -6, -2, 2, 0, 2],
    [arms.l[0], -aw, -4, -2, aw, 2, 2], [arms.l[1], -aw, -6, -2, aw, 0, 2], [arms.r[0], -aw, -4, -2, aw, 2, 2], [arms.r[1], -aw, -6, -2, aw, 0, 2]];
  let minY = 1e9;
  for (const q of parts) for (const x of [q[1], q[4]]) for (const y of [q[2], q[5]]) for (const z of [q[3], q[6]]) minY = Math.min(minY, ap(q[0], x, y, z)[1]);
  const dy = -minY + p.jump;
  for (const q of parts) q[0][10] += dy;
  const J = {
    head: ap(Mhd, 0, 4, 0), torso: ap(Mt, 0, 7, 0), hips: ap(Mt, 0, 0, 0),
    hand_r: ap(arms.r[1], 0, -6, 0), hand_l: ap(arms.l[1], 0, -6, 0),
    foot_r: ap(legs.r[1], 0, -6, 0), foot_l: ap(legs.l[1], 0, -6, 0) };
  J.hands = [(J.hand_r[0] + J.hand_l[0]) / 2, (J.hand_r[1] + J.hand_l[1]) / 2, (J.hand_r[2] + J.hand_l[2]) / 2];
  J.feet = [(J.foot_r[0] + J.foot_l[0]) / 2, (J.foot_r[1] + J.foot_l[1]) / 2, (J.foot_r[2] + J.foot_l[2]) / 2];
  return { Mt, Mhd, legs, arms, J };
}

// ==========================================================================
//  KAMERA : preset / manual / keyframe, dengan "follow" sendi (dihaluskan)
// ==========================================================================
const BASEPOS = [0, 16.5, 0];
function followPos(name, tau) { // rata-rata 5 sampel mundur 0.28 dtk -> halus & deterministik
  if (!name || name === 'none') return BASEPOS;
  let x = 0, y = 0, z = 0;
  for (let i = 0; i < 5; i++) {
    const j = rig(finalPose(tau - i * 0.07)).J[name] || BASEPOS;
    x += j[0]; y += j[1]; z += j[2];
  }
  return [x / 5, y / 5, z / 5];
}
function camKey(k, tau) {
  const fol = k.follow && k.follow !== 'none';
  const fs = fol ? (k.fs == null ? 1 : k.fs) : 0;
  let tp = BASEPOS;
  if (fs > 0) { const f = followPos(k.follow, tau); tp = [mix(BASEPOS[0], f[0], fs), mix(BASEPOS[1], f[1], fs), mix(BASEPOS[2], f[2], fs)]; }
  return { yaw: k.yaw || 0, pitch: k.pitch == null ? 10 : k.pitch, zoom: k.zoom || 1,
    tp: [tp[0] + (k.ox || 0), tp[1] + (k.oy || 0), tp[2] + (k.oz || 0)] };
}
function lerpCam(a, b, f) {
  return { yaw: mix(a.yaw, b.yaw, f), pitch: mix(a.pitch, b.pitch, f), zoom: Math.exp(mix(Math.log(a.zoom), Math.log(b.zoom), f)),
    tp: [mix(a.tp[0], b.tp[0], f), mix(a.tp[1], b.tp[1], f), mix(a.tp[2], b.tp[2], f)] };
}
function evalKeys(keys, tau, L) {
  const ks = keys.filter(k => k && isFinite(k.t)).sort((a, b) => a.t - b.t);
  if (!ks.length) return camKey({}, tau);
  if (ks.length === 1) return camKey(ks[0], tau);
  const arr = ks.slice();
  if (ks[ks.length - 1].t < L - 1e-6) arr.push(Object.assign({}, ks[0], { t: ks[0].t + L }));
  let u = tau; if (u < ks[0].t) u += L;
  for (let i = 0; i < arr.length - 1; i++)
    if (u >= arr[i].t && u < arr[i + 1].t) return lerpCam(camKey(arr[i], tau), camKey(arr[i + 1], tau), sm((u - arr[i].t) / (arr[i + 1].t - arr[i].t)));
  return camKey(arr[arr.length - 1], tau);
}
function cinemaKeys(L) {
  const k = (u, o) => Object.assign({ t: u * L }, o);
  return [k(0, { yaw:0, pitch:10, zoom:1 }), k(0.12, { yaw:-28, pitch:8, zoom:2.2, follow:'head', fs:1 }),
    k(0.26, { yaw:18, pitch:12, zoom:1.3, follow:'torso', fs:0.6 }), k(0.4, { yaw:110, pitch:22, zoom:1.1, follow:'torso', fs:0.5 }),
    k(0.55, { yaw:200, pitch:64, zoom:0.9 }), k(0.7, { yaw:290, pitch:12, zoom:2.0, follow:'hands', fs:1 }),
    k(0.86, { yaw:345, pitch:10, zoom:1.25, follow:'feet', fs:0.7 }), k(1, { yaw:360, pitch:10, zoom:1 })];
}
function presetRaw(name, tau, L) {
  const u = tau / L, TW = Math.PI * 2;
  switch (name) {
    case 'orbit': return { yaw: 360 * u, pitch: 14, zoom: 1.15, follow: 'torso', fs: 0.5 };
    case 'zoom': return { yaw: 8 * Math.sin(TW * u * 2), pitch: 8, zoom: Math.pow(2, Math.sin(TW * u * 2)), follow: 'torso', fs: 0.6 };
    case 'eagle': return { yaw: 360 * u, pitch: 66 + 12 * Math.sin(TW * u * 2), zoom: 0.85 + 0.1 * Math.sin(TW * u) };
    case 'head': return { yaw: 22 * Math.sin(TW * u * 3), pitch: 6, zoom: 2.7, follow: 'head', fs: 1 };
    case 'hands': return { yaw: 18 * Math.sin(TW * u * 2), pitch: 8, zoom: 1.9, follow: 'hands', fs: 1 };
    case 'feet': return { yaw: 14 * Math.sin(TW * u * 2), pitch: 12, zoom: 2.3, follow: 'feet', fs: 1 };
    default: return { yaw: CAM_SWAY * Math.sin(0.9 * tau), pitch: 10, zoom: 1 };
  }
}
function camAt(tau, L) {
  let c;
  if (CMODE === 'keys') c = evalKeys(CAMO.keys || [], tau, L);
  else if (CMODE === 'manual') c = camKey(CAMO.manual || {}, tau);
  else if (CAMO.preset === 'cinema') c = evalKeys(cinemaKeys(L), tau, L);
  else c = camKey(presetRaw(CAMO.preset || 'default', tau, L), tau);
  c.pitch = clamp(c.pitch, -5, 89);
  return c;
}
// API untuk UI: ambil keyframe dari preset (agar bisa diedit)
ST.api = {
  presetKeys(name, L, n) {
    if (name === 'cinema') return cinemaKeys(L).map(k => Object.assign({ follow: 'none', fs: 1, ox: 0, oy: 0 }, k));
    const out = [];
    for (let i = 0; i <= n; i++) { const t = L * i / n, r = presetRaw(name, t, L); out.push({ t: +t.toFixed(2), yaw: +r.yaw.toFixed(1), pitch: +r.pitch.toFixed(1), zoom: +r.zoom.toFixed(2), follow: r.follow || 'none', fs: r.fs == null ? 1 : r.fs, ox: 0, oy: 0 }); }
    return out;
  }
};

// ==========================================================================
//  VIEWPORT / KAMERA AKTIF
// ==========================================================================
const CD = 120;
const SC = Math.min(H * 0.86 / 46, W * 0.9 / 40);
const tl = ((t % LOOP) + LOOP) % LOOP;
const pose = finalPose(tl);
const RG = rig(pose);
const cs = camAt(tl, LOOP);
const FOC = SC * CD * cs.zoom;
const CAM = mul(RX(-cs.pitch), mul(RY(cs.yaw), T(-cs.tp[0], -cs.tp[1], -cs.tp[2])));
const CAMP = [cs.tp[0] + CAM[6] * CD, cs.tp[1] + CAM[7] * CD, cs.tp[2] + CAM[8] * CD]; // posisi kamera di dunia
function PW(x, y, z) { // titik dunia -> [sx, sy, kedalaman]
  const qx = CAM[0]*x+CAM[1]*y+CAM[2]*z+CAM[9], qy = CAM[3]*x+CAM[4]*y+CAM[5]*z+CAM[10], qz = CAM[6]*x+CAM[7]*y+CAM[8]*z+CAM[11];
  const w = CD - qz, k = FOC / w; return [W / 2 + qx * k, H / 2 - qy * k, w];
}
const HORIZON_Y = H / 2 - FOC * Math.tan(cs.pitch * D2R);

// ==========================================================================
//  DUNIA DARI SEED (terrain bergaya Minecraft, deterministik)
// ==========================================================================
const BS = 16, WR = 13, SEA = 22;
const BIOME = ['Laut', 'Pantai', 'Dataran', 'Hutan', 'Gurun', 'Pegunungan', 'Bersalju'];
const FOGC = [190, 218, 246], ZENC = [84, 138, 226];
const PAL = { grass:[93,155,58], dirt:[134,96,67], sand:[219,208,154], sandst:[196,180,120], stone:[127,127,127], snow:[240,246,250],
  water:[52,98,220], log:[102,81,49], leaves:[52,120,38], spruce:[30,82,50], cactus:[48,128,48], leavesD:[78,135,52] };
function seedInt(str) {
  str = String(str).trim();
  if (/^-?\d+$/.test(str)) { let n = 0; for (const ch of str.replace('-', '')) n = (n * 10 + (+ch)) % 4294967296; if (str[0] === '-') n = (4294967296 - n) % 4294967296; return n | 0; }
  let h = 0; for (let i = 0; i < str.length; i++) h = (Math.imul(31, h) + str.charCodeAt(i)) | 0; return h; // = String.hashCode() Java
}
function hsh(x, z, s) { let h = Math.imul(x | 0, 374761393) ^ Math.imul(z | 0, 668265263) ^ Math.imul(s | 0, 1442695041); h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
function vnoise(x, z, s) {
  const xi = Math.floor(x), zi = Math.floor(z), xf = x - xi, zf = z - zi, u = xf * xf * (3 - 2 * xf), v = zf * zf * (3 - 2 * zf);
  const a = hsh(xi, zi, s), b = hsh(xi + 1, zi, s), c = hsh(xi, zi + 1, s), d = hsh(xi + 1, zi + 1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
function fbm(x, z, s, o) { let a = 1, f = 1, sum = 0, n = 0; for (let i = 0; i < o; i++) { sum += a * vnoise(x * f, z * f, s + i * 101); n += a; a *= 0.5; f *= 2; } return sum / n; }
function getWorld(seed) {
  if (ST.worlds[seed]) return ST.worlds[seed];
  const S0 = seedInt(seed), sd = k => (Math.imul(S0 ^ Math.imul(k, 0x9E3779B1), 0x85EBCA6B) ^ (k * 7919)) | 0;
  const s1 = sd(1), s2 = sd(2), s3 = sd(3), s4 = sd(4), s5 = sd(5);
  const ox = Math.floor(hsh(1, 2, S0) * 6000 - 3000), oz = Math.floor(hsh(3, 4, S0) * 6000 - 3000);
  const hAt = (x, z) => { x += ox; z += oz; let h = 4 + fbm(x / 56, z / 56, s1, 4) * 46 + (fbm(x / 18, z / 18, s2, 3) - 0.5) * 9; const m = fbm(x / 100, z / 100, s3, 3); if (m > 0.55) h += (m - 0.55) * 120; return h; };
  const tAt = (x, z) => fbm((x + ox) / 80 + 50, (z + oz) / 80, s4, 3), uAt = (x, z) => fbm((x + ox) / 60, (z + oz) / 60 + 90, s5, 3);
  const biomeAt = (x, z, h) => {
    const te = tAt(x, z), hu = uAt(x, z);
    if (h <= SEA) return 0;
    if (h >= 50 || te < 0.36) return 6;
    if (h >= 40) return 5;
    if (h <= SEA + 1) return 1;
    if (te > 0.58 && hu < 0.52) return 4;
    if (hu > 0.52) return 3;
    return 2;
  };
  let sx = 0, sz = 0, found = false;
  for (let r = 0; r <= 120 && !found; r += 3) {
    const n = Math.max(1, r * 2);
    for (let a = 0; a < n; a++) {
      const x = Math.round(Math.cos(a / n * Math.PI * 2) * r), z = Math.round(Math.sin(a / n * Math.PI * 2) * r), h = Math.round(hAt(x, z));
      if (h >= SEA + 2 && h <= SEA + 12 && biomeAt(x, z, h) !== 6) { sx = x; sz = z; found = true; break; }
    }
  }
  const h0 = Math.max(Math.round(hAt(sx, sz)), SEA + 2);
  let sb = biomeAt(sx, sz, h0); if (sb === 0) sb = 2;
  const N = 2 * WR + 3, Hh = new Int16Array(N * N), Bb = new Uint8Array(N * N), Tt = new Uint8Array(N * N);
  for (let dz = -WR - 1; dz <= WR + 1; dz++) for (let dx = -WR - 1; dx <= WR + 1; dx++) {
    const x = sx + dx, z = sz + dz, r = Math.hypot(dx, dz), w = sm((r - 4.2) / 6);
    const hh = Math.round(h0 + (hAt(x, z) - h0) * w), b = r < 4.5 ? sb : biomeAt(x, z, hh), i = (dz + WR + 1) * N + dx + WR + 1;
    Hh[i] = hh; Bb[i] = b;
    if (r > 6.5 && hh > SEA + 1) {
      const q = hsh(x, z, S0 ^ 77);
      if (b === 3 && q < 0.10) Tt[i] = 1; else if (b === 2 && q < 0.012) Tt[i] = 1;
      else if (b === 6 && hh < 46 && q < 0.035) Tt[i] = 2; else if (b === 4 && q < 0.014) Tt[i] = 3;
    }
  }
  const wd = { N, H: Hh, B: Bb, T: Tt, h0, S0, sb, desc: BIOME[sb] + ', spawn di (' + sx + ', ' + sz + '), tinggi ' + h0 };
  ST.worlds[seed] = wd; return wd;
}

function drawSkyAndFog() {
  ctx.fillStyle = `rgb(${FOGC[0]},${FOGC[1]},${FOGC[2]})`; ctx.fillRect(0, 0, W, H);
  if (HORIZON_Y > 0) {
    const g = ctx.createLinearGradient(0, HORIZON_Y - H * 0.9, 0, HORIZON_Y);
    g.addColorStop(0, `rgb(${ZENC[0]},${ZENC[1]},${ZENC[2]})`); g.addColorStop(1, `rgb(${FOGC[0]},${FOGC[1]},${FOGC[2]})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, Math.min(H, HORIZON_Y + 1));
  }
  const dirScr = (az, el) => { // arah tak hingga -> layar
    const a = az * D2R, e = el * D2R, d = [Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e)], q = lin(CAM, d[0], d[1], d[2]);
    if (q[2] > -0.05) return null; const k = FOC / -q[2]; return [W / 2 + q[0] * k, H / 2 - q[1] * k];
  };
  const sun = dirScr(35, 42);
  if (sun) { const s = 46 * cs.zoom * SC / 6; ctx.fillStyle = 'rgba(255,248,200,0.35)'; ctx.fillRect(sun[0] - s * 1.5, sun[1] - s * 1.5, s * 3, s * 3); ctx.fillStyle = '#fff6c2'; ctx.fillRect(sun[0] - s / 2, sun[1] - s / 2, s, s); }
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  for (let k = 0; k < 14; k++) {
    const az = hsh(k, 5, 99) * 360 + t * 1.2, el = 12 + hsh(k, 6, 99) * 32, p = dirScr(az % 360, el);
    if (!p) continue; const w = (70 + hsh(k, 7, 99) * 90) * cs.zoom * SC / 6;
    ctx.fillRect(p[0] - w / 2, p[1], w, w * 0.22); ctx.fillRect(p[0] - w * 0.3, p[1] - w * 0.12, w * 0.55, w * 0.14);
  }
}
const SHD = { top: 1, px: 0.82, nx: 0.62, pz: 0.9, nz: 0.72 };
function fogF(r) { return Math.pow(clamp((r - 6) / (WR - 7), 0, 1), 1.3); }
function rgbs(c, sh, f, v) {
  return 'rgb(' + ((c[0] * sh * v * (1 - f) + FOGC[0] * f) | 0) + ',' + ((c[1] * sh * v * (1 - f) + FOGC[1] * f) | 0) + ',' + ((c[2] * sh * v * (1 - f) + FOGC[2] * f) | 0) + ')';
}
function quad(a, b, c, d, style) {
  if (a[2] < 6 || b[2] < 6 || c[2] < 6 || d[2] < 6) return;
  const mnx = Math.min(a[0], b[0], c[0], d[0]), mxx = Math.max(a[0], b[0], c[0], d[0]), mny = Math.min(a[1], b[1], c[1], d[1]), mxy = Math.max(a[1], b[1], c[1], d[1]);
  if (mxx < -20 || mnx > W + 20 || mxy < -20 || mny > H + 20) return;
  ctx.fillStyle = style; ctx.strokeStyle = style; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.closePath(); ctx.fill(); ctx.stroke();
}
function pixTex(a, b, c, d, col, sh, f, seed) { // bintik "piksel" pada blok yang dekat kamera
  if (f > 0.4 || a[2] < 6 || b[2] < 6 || c[2] < 6 || d[2] < 6) return;
  const sz = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(d[0] - a[0], d[1] - a[1]));
  if (sz < 40) return;
  const n = sz > 130 ? 6 : 4;
  const P = (u, w) => {
    const x1 = a[0] + (b[0] - a[0]) * u, y1 = a[1] + (b[1] - a[1]) * u, x2 = d[0] + (c[0] - d[0]) * u, y2 = d[1] + (c[1] - d[1]) * u;
    return [x1 + (x2 - x1) * w, y1 + (y2 - y1) * w];
  };
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const r = hsh(i, j, seed); if (r < 0.4) continue;
    const m = r < 0.7 ? 0.88 : 1.1, p0 = P(i / n, j / n), p1 = P((i + 1) / n, j / n), p2 = P((i + 1) / n, (j + 1) / n), p3 = P(i / n, (j + 1) / n);
    ctx.fillStyle = rgbs(col, sh, f, m); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.lineTo(p3[0], p3[1]); ctx.closePath(); ctx.fill();
  }
}
function boxW(x0, y0, z0, x1, y1, z1, col, f, v) { // kotak berwarna (batang/daun/kaktus)
  const P = (x, y, z) => PW(x, y, z);
  if (CAMP[1] > y1) quad(P(x0, y1, z0), P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1), rgbs(col, SHD.top, f, v));
  if (CAMP[0] > x1) quad(P(x1, y1, z1), P(x1, y1, z0), P(x1, y0, z0), P(x1, y0, z1), rgbs(col, SHD.px, f, v));
  if (CAMP[0] < x0) quad(P(x0, y1, z0), P(x0, y1, z1), P(x0, y0, z1), P(x0, y0, z0), rgbs(col, SHD.nx, f, v));
  if (CAMP[2] > z1) quad(P(x0, y1, z1), P(x1, y1, z1), P(x1, y0, z1), P(x0, y0, z1), rgbs(col, SHD.pz, f, v));
  if (CAMP[2] < z0) quad(P(x1, y1, z0), P(x0, y1, z0), P(x0, y0, z0), P(x1, y0, z0), rgbs(col, SHD.nz, f, v));
}
let WORLD = null, ORDER = null, CHARD = 0;
function prepWorld() {
  WORLD = getWorld(SEEDSTR);
  ST.info = { L1, L2, LC, L: LOOP, mode: MODE, world: WORLD.desc, seed: SEEDSTR };
  const N = WORLD.N, items = [];
  for (let dz = -WR; dz <= WR; dz++) for (let dx = -WR; dx <= WR; dx++) {
    const wx = dx * BS, wz = dz * BS;
    items.push([dx, dz, Math.hypot(wx - CAMP[0], wz - CAMP[2])]);
  }
  items.sort((a, b) => b[2] - a[2]);
  ORDER = items; CHARD = Math.hypot(CAMP[0], CAMP[2]);
}
function drawWorld(after) {
  const wd = WORLD, N = wd.N, h0 = wd.h0, S0 = wd.S0, thr = CHARD - 10;
  const idx = (dx, dz) => (dz + WR + 1) * N + dx + WR + 1;
  for (const it of ORDER) {
    const dx = it[0], dz = it[1];
    if ((it[2] < thr) !== after) continue;
    const i = idx(dx, dz), hh = wd.H[i], b = wd.B[i], water = hh <= SEA, top = Math.max(hh, SEA), yT = (top - h0) * BS;
    const x0 = dx * BS - BS / 2, x1 = x0 + BS, z0 = dz * BS - BS / 2, z1 = z0 + BS, f = fogF(Math.hypot(dx, dz)), v = 0.93 + 0.14 * hsh(dx, dz, S0 + 3);
    let topC, sideC, rim = null;
    if (water) topC = PAL.water;
    else if (b === 1 || b === 4) { topC = PAL.sand; sideC = b === 4 ? PAL.sandst : PAL.sand; }
    else if (b === 5) { topC = hh >= 46 ? PAL.snow : PAL.stone; sideC = PAL.stone; }
    else if (b === 6) { topC = PAL.snow; sideC = PAL.dirt; rim = PAL.snow; }
    else { topC = PAL.grass; sideC = PAL.dirt; rim = PAL.grass; }
    // sisi tebing
    if (!water) {
      const nb = [[1, 0, 'px'], [-1, 0, 'nx'], [0, 1, 'pz'], [0, -1, 'nz']];
      for (const q of nb) {
        const ndx = dx + q[0], ndz = dz + q[1];
        const nt = Math.max(wd.H[idx(clamp(ndx, -WR - 1, WR + 1), clamp(ndz, -WR - 1, WR + 1))], SEA);
        if (nt >= top) continue;
        const yB = (nt - h0) * BS;
        const vis = q[2] === 'px' ? CAMP[0] > x1 : q[2] === 'nx' ? CAMP[0] < x0 : q[2] === 'pz' ? CAMP[2] > z1 : CAMP[2] < z0;
        if (!vis) continue;
        let a, bb, c, d;
        if (q[2] === 'px') { a = PW(x1, yB, z1); bb = PW(x1, yB, z0); c = PW(x1, yT, z0); d = PW(x1, yT, z1); }
        else if (q[2] === 'nx') { a = PW(x0, yB, z0); bb = PW(x0, yB, z1); c = PW(x0, yT, z1); d = PW(x0, yT, z0); }
        else if (q[2] === 'pz') { a = PW(x0, yB, z1); bb = PW(x1, yB, z1); c = PW(x1, yT, z1); d = PW(x0, yT, z1); }
        else { a = PW(x1, yB, z0); bb = PW(x0, yB, z0); c = PW(x0, yT, z0); d = PW(x1, yT, z0); }
        quad(a, bb, c, d, rgbs(sideC, SHD[q[2]], f, v));
        pixTex(a, bb, c, d, sideC, SHD[q[2]], f, (dx * 131 + dz * 71 + q[0] * 7 + q[1] * 13) | 0);
        if (rim) { const m = 0.22; const c2 = [c[0] + (bb[0] - c[0]) * m, c[1] + (bb[1] - c[1]) * m, c[2]], d2 = [d[0] + (a[0] - d[0]) * m, d[1] + (a[1] - d[1]) * m, d[2]]; quad(d, c, c2, d2, rgbs(rim, SHD[q[2]], f, v)); }
      }
    }
    // permukaan atas
    if (CAMP[1] > yT) {
      let col = topC, vv = v;
      if (water) vv = 0.9 + 0.1 * Math.sin(t * 2 + dx * 0.8 + dz * 1.1);
      const ta = PW(x0, yT, z0), tb = PW(x1, yT, z0), tc = PW(x1, yT, z1), td = PW(x0, yT, z1);
      quad(ta, tb, tc, td, rgbs(col, SHD.top, f, vv));
      if (!water) pixTex(ta, tb, tc, td, col, SHD.top, f, (dx * 97 + dz * 57) | 0);
    }
    // pohon / kaktus
    const tr = wd.T[i];
    if (tr && !water) {
      const cx = dx * BS, cz = dz * BS, hv = hsh(dx, dz, S0 + 9), tw = 4;
      if (tr === 3) { const hgt = (2 + (hv > 0.5 ? 1 : 0)) * BS; boxW(cx - 5, yT, cz - 5, cx + 5, yT + hgt, cz + 5, PAL.cactus, f, v); }
      else {
        const th = (4 + (hv > 0.6 ? 1 : 0)) * BS, lc = tr === 2 ? PAL.spruce : (b === 3 ? PAL.leaves : PAL.leavesD);
        boxW(cx - tw, yT, cz - tw, cx + tw, yT + th, cz + tw, PAL.log, f, v);
        boxW(cx - BS * 1.5, yT + th - BS, cz - BS * 1.5, cx + BS * 1.5, yT + th + BS, cz + BS * 1.5, lc, f, v);
        boxW(cx - BS * 0.5, yT + th + BS, cz - BS * 0.5, cx + BS * 0.5, yT + th + BS * 1.6, cz + BS * 0.5, lc, f, v);
      }
    }
  }
}

// ---------- latar panggung neon ----------
function rnd(i, k) { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); }
function stageBg() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#0a0d1e'); g.addColorStop(1, '#1b1034');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const beat = (t % 0.5) / 0.5, pulse = Math.pow(1 - beat, 3);
  const rg = ctx.createRadialGradient(W / 2, H * 0.5, 0, W / 2, H * 0.5, H * 0.7);
  rg.addColorStop(0, `hsla(${(t * 40) % 360}, 80%, 55%, ${0.16 + 0.12 * pulse})`); rg.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 70; i++) {
    const sp = 0.3 + rnd(i, 1) * 0.7;
    const x = ((rnd(i, 2) * W + t * sp * W * 0.05) % W + W) % W;
    const y = ((rnd(i, 3) * H - t * sp * H * 0.06 + Math.sin(t * 2 + i) * 14) % H + H) % H;
    const r = 1 + rnd(i, 4) * 3;
    ctx.fillStyle = `hsla(${(i * 7 + t * 30) % 360}, 80%, 70%, ${0.25 + 0.5 * rnd(i, 5)})`;
    ctx.beginPath(); ctx.arc(x, y, r * Math.min(W, H) / 500, 0, Math.PI * 2); ctx.fill();
  }
  const f = PW(0, 0, 0), sc = FOC / f[2], rx = 24 * sc, ry = Math.max(rx * Math.sin(cs.pitch * D2R) * 1.05, 2);
  ctx.fillStyle = 'rgba(8,10,24,0.85)'; ctx.beginPath(); ctx.ellipse(f[0], f[1], rx, ry, 0, 0, 7); ctx.fill();
  for (let k = 0; k < 3; k++) {
    const ph = (beat + k / 3) % 1, rr = rx * (0.35 + 0.85 * ph);
    ctx.strokeStyle = `hsla(${(t * 60 + k * 50) % 360}, 90%, 65%, ${(1 - ph) * 0.8})`;
    ctx.lineWidth = Math.max(1, SC * 0.18); ctx.beginPath(); ctx.ellipse(f[0], f[1], rr, Math.max(rr * ry / rx, 1), 0, 0, 7); ctx.stroke();
  }
}
function groundShadow() {
  const f = PW(RG.J.hips[0], 0, RG.J.hips[2]), sc = FOC / f[2], rx = 11 * sc * (1 - Math.min(0.5, pose.jump / 40)), ry = Math.max(rx * Math.sin(cs.pitch * D2R), 1.5);
  ctx.fillStyle = 'rgba(0,0,0,0.38)'; ctx.beginPath(); ctx.ellipse(f[0], f[1], rx, ry, 0, 0, 7); ctx.fill();
}

// ==========================================================================
//  RASTERIZER 3D karakter (z-buffer + tekstur perspektif-benar)
// ==========================================================================
const Q = Math.min(1, 900 / Math.max(W, H));
const BW = Math.max(2, Math.round(W * Q)), BH = Math.max(2, Math.round(H * Q));
let B = ST.buf;
if (!B || B.w !== BW || B.h !== BH) {
  const cv = mk(BW, BH), g = cv.getContext('2d');
  B = ST.buf = { w: BW, h: BH, cv, g, img: g.createImageData(BW, BH), z: new Float32Array(BW * BH) };
}
let S = null;
const LGT = (() => { const v = [-0.3, 0.6, 0.75], l = Math.hypot(v[0], v[1], v[2]); return [v[0]/l, v[1]/l, v[2]/l]; })();

function raster(vs, rect, shade, outer, solid) {
  const TD = S.d, TW = S.w, op = S.opaque, zb = B.z, im = B.img.data, bw = B.w, bh = B.h, EPS = 0.0008;
  const rx = rect[0], ry = rect[1], rw = rect[2], rh = rect[3];
  for (let n = 0; n < 2; n++) {
    const A = vs[0], Bv = vs[n + 1], C = vs[n + 2];
    const area = (Bv.x - A.x) * (C.y - A.y) - (Bv.y - A.y) * (C.x - A.x);
    if (Math.abs(area) < 1e-6) continue;
    const inv = 1 / area;
    const x0 = Math.max(0, Math.floor(Math.min(A.x, Bv.x, C.x))), x1 = Math.min(bw - 1, Math.ceil(Math.max(A.x, Bv.x, C.x)));
    const y0 = Math.max(0, Math.floor(Math.min(A.y, Bv.y, C.y))), y1 = Math.min(bh - 1, Math.ceil(Math.max(A.y, Bv.y, C.y)));
    for (let y = y0; y <= y1; y++) {
      const py = y + 0.5;
      for (let x = x0; x <= x1; x++) {
        const px = x + 0.5;
        const w0 = ((Bv.x - px) * (C.y - py) - (Bv.y - py) * (C.x - px)) * inv;
        const w1 = ((C.x - px) * (A.y - py) - (C.y - py) * (A.x - px)) * inv;
        const w2 = 1 - w0 - w1;
        if (w0 < -EPS || w1 < -EPS || w2 < -EPS) continue;
        const iw = w0 * A.iw + w1 * Bv.iw + w2 * C.iw, k = y * bw + x;
        if (iw <= zb[k]) continue;
        let r, g, b;
        if (solid) { r = solid[0]; g = solid[1]; b = solid[2]; }
        else {
          const s = (w0 * A.s + w1 * Bv.s + w2 * C.s) / iw, tt = (w0 * A.t + w1 * Bv.t + w2 * C.t) / iw;
          let tx = Math.floor(rx + s * rw), ty = Math.floor(ry + tt * rh);
          tx = tx < rx ? rx : tx > rx + rw - 1 ? rx + rw - 1 : tx;
          ty = ty < ry ? ry : ty > ry + rh - 1 ? ry + rh - 1 : ty;
          const o = (ty * TW + tx) * 4;
          if (TD[o + 3] < 128 || (outer && op && TD[o] + TD[o + 1] + TD[o + 2] < 60)) continue;
          r = TD[o]; g = TD[o + 1]; b = TD[o + 2];
        }
        const q = k * 4;
        im[q] = r * shade; im[q + 1] = g * shade; im[q + 2] = b * shade; im[q + 3] = 255;
        zb[k] = iw;
      }
    }
  }
}
function faceRects(tx) {
  const u = tx.u, v = tx.v, w = tx.w, h = tx.h, d = tx.d;
  const r = { right: [u, v + d, d, h], front: [u + d, v + d, w, h], left: [u + d + w, v + d, d, h],
              back: [u + 2 * d + w, v + d, w, h], top: [u + d, v, w, d], bot: [u + d + w, v, w, d] };
  if (tx.seg >= 0) for (const n of ['right', 'front', 'left', 'back']) { r[n][1] += tx.seg * 6; r[n][3] = 6; }
  if (tx.mir) { const a = r.right; r.right = r.left; r.left = a; }
  return r;
}
function capColor(rect) {
  let r = 0, g = 0, b = 0, n = 0;
  const y = Math.min(S.h - 1, rect.y);
  for (let x = rect.x0; x < rect.x1; x++) { const o = (y * S.w + x) * 4; r += S.d[o]; g += S.d[o + 1]; b += S.d[o + 2]; n++; }
  return n ? [r / n, g / n, b / n] : [128, 128, 128];
}
function drawBox(M, bx, e, tx, outer) {
  const X0 = bx[0] - e, X1 = bx[0] + bx[3] + e, Y0 = bx[1] - e, Y1 = bx[1] + bx[4] + e, Z0 = bx[2] - e, Z1 = bx[2] + bx[5] + e;
  const Wd = X1 - X0, Hd = Y1 - Y0, Dd = Z1 - Z0, MV = mul(CAM, M), Kk = S.k, r = faceRects(tx);
  const F = [
    ['front', [X0, Y1, Z1], [Wd, 0, 0], [0, -Hd, 0]], ['back', [X1, Y1, Z0], [-Wd, 0, 0], [0, -Hd, 0]],
    ['right', [X0, Y1, Z0], [0, 0, Dd], [0, -Hd, 0]], ['left', [X1, Y1, Z1], [0, 0, -Dd], [0, -Hd, 0]],
    ['top', [X0, Y1, Z0], [Wd, 0, 0], [0, 0, Dd]], ['bot', [X0, Y0, Z1], [Wd, 0, 0], [0, 0, -Dd]]];
  for (const f of F) {
    const nm = f[0];
    let cap = false;
    if (tx.seg === 0 && nm === 'bot') cap = true;
    if (tx.seg === 1 && nm === 'top') cap = true;
    if (cap && outer) continue;
    const p0 = ap(MV, f[1][0], f[1][1], f[1][2]), u = lin(MV, f[2][0], f[2][1], f[2][2]), v = lin(MV, f[3][0], f[3][1], f[3][2]);
    const nx = -(u[1] * v[2] - u[2] * v[1]), ny = -(u[2] * v[0] - u[0] * v[2]), nz = -(u[0] * v[1] - u[1] * v[0]);
    if (nx * -p0[0] + ny * -p0[1] + nz * (CD - p0[2]) <= 0) continue;
    const nl = Math.hypot(nx, ny, nz) || 1;
    const shade = Math.min(1, 0.55 + 0.6 * Math.max(0, (nx * LGT[0] + ny * LGT[1] + nz * LGT[2]) / nl));
    const pts = [p0, [p0[0] + u[0], p0[1] + u[1], p0[2] + u[2]],
      [p0[0] + u[0] + v[0], p0[1] + u[1] + v[1], p0[2] + u[2] + v[2]], [p0[0] + v[0], p0[1] + v[1], p0[2] + v[2]]];
    const st = [[0, 0], [1, 0], [1, 1], [0, 1]];
    const vs = pts.map((q, i) => {
      const iw = 1 / (CD - q[2]), s0 = tx.mir ? 1 - st[i][0] : st[i][0];
      return { x: (W / 2 + FOC * q[0] * iw) * Q, y: (H / 2 - FOC * q[1] * iw) * Q, iw, s: s0 * iw, t: st[i][1] * iw };
    });
    if (cap) {
      const fr = r.front, row = tx.seg === 0 ? (fr[1] + fr[3]) * Kk - 1 : fr[1] * Kk;
      const c = capColor({ y: Math.floor(row), x0: Math.floor(fr[0] * Kk), x1: Math.floor((fr[0] + fr[2]) * Kk) });
      raster(vs, [0, 0, 1, 1], 1, false, [c[0] * shade, c[1] * shade, c[2] * shade]);
    } else {
      const q = r[nm]; raster(vs, [q[0] * Kk, q[1] * Kk, q[2] * Kk, q[3] * Kk], shade, outer, null);
    }
  }
}
function drawRig(rg) {
  const AW = AWd, legacy = S.legacy;
  drawBox(rg.Mhd, [-4, 0, -4, 8, 8, 8], 0, { u: 0, v: 0, w: 8, h: 8, d: 8, seg: -1 }, false);
  drawBox(rg.Mt, [-4, 0, -2, 8, 12, 4], 0, { u: 16, v: 16, w: 8, h: 12, d: 4, seg: -1 }, false);
  drawBox(rg.Mhd, [-4, 0, -4, 8, 8, 8], 0.5, { u: 32, v: 0, w: 8, h: 8, d: 8, seg: -1 }, true);
  if (!legacy) drawBox(rg.Mt, [-4, 0, -2, 8, 12, 4], 0.25, { u: 16, v: 32, w: 8, h: 12, d: 4, seg: -1 }, true);
  for (const s of [-1, 1]) {
    const c = s > 0 ? 'l' : 'r';
    const L = s > 0 ? (legacy ? { u: 0, v: 16, mir: true } : { u: 16, v: 48 }) : { u: 0, v: 16 };
    const Lo = s > 0 ? { u: 0, v: 48 } : { u: 0, v: 32 };
    for (const seg of [0, 1]) {
      const M = rg.legs[c][seg], bx = [-2, -6, -2, 4, 6, 4];
      drawBox(M, bx, 0, Object.assign({ w: 4, h: 12, d: 4, seg }, L), false);
      if (!legacy) drawBox(M, bx, 0.25, Object.assign({ w: 4, h: 12, d: 4, seg }, Lo), true);
    }
    const A = s > 0 ? (legacy ? { u: 40, v: 16, mir: true } : { u: 32, v: 48 }) : { u: 40, v: 16 };
    const Ao = s > 0 ? { u: 48, v: 48 } : { u: 40, v: 32 };
    for (const seg of [0, 1]) {
      const M = rg.arms[c][seg], bx = seg ? [-AW / 2, -6, -2, AW, 6, 4] : [-AW / 2, -4, -2, AW, 6, 4];
      drawBox(M, bx, 0, Object.assign({ w: AW, h: 12, d: 4, seg }, A), false);
      if (!legacy) drawBox(M, bx, 0.25, Object.assign({ w: AW, h: 12, d: 4, seg }, Ao), true);
    }
  }
}

// ---------- jalankan ----------
ST.info = { L1, L2, LC, L: LOOP, mode: MODE, world: '', seed: SEEDSTR };
S = getSkin(skinSrc);
if (BG === 'world') { prepWorld(); drawSkyAndFog(); drawWorld(false); groundShadow(); }
else stageBg();
if (S.ready) {
  B.img.data.fill(0); B.z.fill(0);
  drawRig(RG);
  B.g.putImageData(B.img, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(B.cv, 0, 0, W, H);
} else {
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.font = Math.round(H / 30) + 'px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('memuat skin...', W / 2, H / 2);
}
if (BG === 'world') drawWorld(true);
})();
