// The painted motifs and backgrounds, shared by the Hindi and English pages. Load in <head>, before the page draws.
// One ink line, flat mineral colours, light from the upper left.
const C = { ink:'#2b0f14', cloth:'#a5182c', red:'#b3122b', haldi:'#f8b41c', pink:'#f59ab0', rose:'#d8336a', leaf:'#4f9a45', dark:'#1c6b4a', lime:'#a9cf5a', white:'#fffaf0', orange:'#ee6a1f' };
const P = (d, f, w = 1.5, s = C.ink) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const at = (x, y, s, art, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${Array.isArray(s) ? s.join(' ') : s})">${art}</g>`;
// a rope, stem or neck: ink underneath, colour on top
const cord = (d, w, f) => P(d, 'none', w + 2.6) + P(d, 'none', w, f);

const petal = (l, w, a, base, tip) => at(0, 0, 1,
  P(`M0 0C${-w} ${-l * .28} ${-w} ${-l * .7} 0 ${-l}C${w} ${-l * .7} ${w} ${-l * .28} 0 0Z`, base) +
  `<path fill="${tip}" d="M0 ${-l + 1.5}C${-w * .62} ${-l * .8} ${-w * .74} ${-l * .62} ${-w * .62} ${-l * .46}Q${-w * .2} ${-l * .66} 0 ${-l * .6}Q${w * .2} ${-l * .66} ${w * .62} ${-l * .46}C${w * .74} ${-l * .62} ${w * .62} ${-l * .8} 0 ${-l + 1.5}Z"/>` +
  P(`M0 ${-l * .1}V${-l * .52}M${-w * .22} ${-l * .14}Q${-w * .4} ${-l * .3} ${-w * .34} ${-l * .42}M${w * .22} ${-l * .14}Q${w * .4} ${-l * .3} ${w * .34} ${-l * .42}`, 'none', .8, tip), a);
const bloom = (a, b, t, rows) => rows.map(([l, w, ...as]) => as.map(r => petal(l, w, r, a, t)).join('')).join(`<path d="M-15-20Q0-42 15-20Z" fill="${b}"/>`);
const ROWS = [[50, 13, -33, 33, -12, 12], [46, 12, -78, 78, -56, 56], [36, 14, -96, 96, -66, 66, -36, 36], [41, 15, 0]];
const leafOval = (rx, ry, f, vein) => {
  const n = 22, pt = (i, k) => { const t = i / n * 6.283 + .35, r = k * (1 + (i % 2 ? .05 : -.03)); return [(rx * r * Math.cos(t)).toFixed(1), (ry * r * Math.sin(t)).toFixed(1)]; };
  let d = '', v = '';
  for (let i = 0; i < n; i++) { const [x, y] = pt(i, 1), [qx, qy] = pt(i + .5, 1.1); d += (i ? '' : `M${x} ${y}`) + `Q${qx} ${qy} ${pt(i + 1, 1).join(' ')}`; if (i % 2) v += `M${rx * .08} ${-ry * .1}L${pt(i, .86).join(' ')}`; }
  return P(d + 'Z', f) + P(v, 'none', 1.2, vein) + `<ellipse cx="${rx * .08}" cy="${-ry * .1}" rx="3" ry="2.2" fill="${vein}"/>`;
};
const A = {
  lotus: bloom(C.pink, C.haldi, C.rose, ROWS),
  white: bloom(C.white, C.haldi, C.pink, ROWS),
  half: bloom(C.pink, C.haldi, C.rose, [[50, 13, -20, 20], [47, 14, -40, 40], [44, 15, -17, 17], [42, 14, 0]]) + P('M-20-6Q-26-20-24-28Q-12-18-8-4M20-6Q26-20 24-28Q12-18 8-4', C.dark),
  bud: petal(42, 12, -9, C.pink, C.rose) + petal(42, 12, 9, C.pink, C.rose) + petal(40, 12, 0, C.pink, C.rose) + P('M-9-2Q-17-12-13-24Q-3-14 0-2Q3-14 13-24Q17-12 9-2Z', C.dark),
  pad: leafOval(46, 29, C.leaf, C.lime),
  pad2: leafOval(46, 25, C.dark, C.leaf),
  leaf: P('M0 0C-12-8-13-26 0-40C13-26 12-8 0 0Z', C.leaf) + P('M0-3V-33M0-12L-6-19M0-12L6-19M0-21L-5-27M0-21L5-27', 'none', 1, C.lime),
  fish: P('M-34 0Q-52-20-64-17Q-56-2-64 17Q-52 18-34 0Z', C.orange) + P('M-10-15Q2-30 20-23L14-12M-4 14Q0 27 12 24L12 12', C.orange) +
    P('M-38 0C-20-24 22-24 44-2C22 21-20 21-38 0Z', C.white) + P('M-26-9Q-20-4-26 1Q-20 5-27 8M-16-13Q-9-7-16-2Q-9 4-16 12M-6-16Q2-9-6-3Q2 4-6 14M4-16Q12-9 4-3Q12 4 4 14', 'none', 1.2, C.red) +
    P('M20-15Q12 0 20 14C30 11 38 5 44-2C38-8 30-13 20-15Z', C.orange) + `<circle cx="30" cy="-4" r="4.4" fill="${C.white}" stroke="${C.ink}" stroke-width="1.3"/><circle cx="31" cy="-4" r="1.8" fill="${C.ink}"/>`,
  sun: Array.from({ length: 16 }, (_, i) => at(0, 0, 1, i % 2 ? P('M-5-24Q-8-32 0-38Q6-42 1-49Q14-40 6-24Z', C.orange) : P('M-6-23L0-52L6-23Z', C.red), i * 22.5)).join('') +
    `<circle r="25" fill="${C.haldi}" stroke="${C.ink}" stroke-width="1.5"/><circle r="19" fill="none" stroke="${C.red}" stroke-width="2"/>` + Array.from({ length: 8 }, (_, i) => at(0, 0, 1, `<path d="M0-4Q-5-11 0-16Q5-11 0-4Z" fill="${C.red}"/>`, i * 45)).join('') + `<circle r="4" fill="${C.red}"/>`,
  // egret, feet at 0,0, looking right
  egret: P('M-6-74L-3-38L-8-2M10-72L8-36L14-2M-8-2L4 0M-8-2L-18 1M14-2L27 0M14-2L4 2', 'none', 3) +
    P('M38-112C32-84 8-68-18-68C-40-68-62-58-78-40C-74-62-60-84-36-100C-12-116 18-126 38-112Z', C.white) +
    cord('M28-106C54-122 44-146 28-158C12-170 14-196 36-198', 9.5, C.white) + P('M20-116Q34-118 36-104Q28-94 18-96Z', C.white, 0) +
    P('M44-203L92-190L44-193Z', C.haldi) + P('M30-206C40-210 50-204 48-197C44-190 32-190 28-196Z', C.white) + `<circle cx="40" cy="-200" r="1.9" fill="${C.ink}"/>` +
    P('M30-204Q12-206 0-190M29-200Q14-200 6-182', 'none', 1.8, C.white) +
    P('M14-108C-6-104-26-94-42-76M10-98C-8-94-24-86-36-74M22-112C-10-114-40-100-60-68M-2-86C-14-84-24-78-32-72', 'none', 1.3, '#8d9ba3'),
};
const kids = (names, k = A) => '<defs>' + names.map(n => `<g id="${n}">${k[n]}</g>`).join('') + '</defs>';
const use = (n, x, y, s = 1, r = 0) => `<use href="#${n}" transform="translate(${x} ${y}) rotate(${r}) scale(${Array.isArray(s) ? s.join(' ') : s})"/>`;

const uri = (w, h, s) => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${s}</svg>`)}")`;
// One running vine, for the margins. Stem swings one way, the motif fills the other.
const vine = (w, h, bays, ground, stem, k) => {
  const c = w / 2, a = w * .3, xy = (x, y) => `${x} ${y}`, L = h * bays.length;
  let d = `M${xy(c, 0)}`, curl = '', art = '', leaves = '';
  bays.forEach(([name, s, r = 0, dy = 0], i) => {
    const y = i * h, q = i % 2 ? 1 : -1, X = c + q * a * 1.33;
    d += `C${xy(X, y + h * .3)} ${xy(X, y + h * .7)} ${xy(c, y + h)}`;
    curl += `M${xy(c - q * 1, y + 2)}Q${xy(c - q * w * .4, y + h * .02)} ${xy(c - q * w * .4, y + h * .24)}M${xy(c, y + h - 2)}Q${xy(c - q * w * .36, y + h * .98)} ${xy(c - q * w * .38, y + h * .8)}`;
    leaves += use('leaf', c + q * a * .86, y + h * .5, k * .62, q > 0 ? 40 : -40) + use('leaf', c + q * a * .6, y + h * .24, k * .55, q > 0 ? 150 : -150);
    art += use(name, c - q * w * .1, y + h * .5 + dy, s, r);
  });
  const names = [...new Set(bays.map(b => b[0]).concat('leaf'))];
  return uri(w, L, kids(names) + `<rect width="${w}" height="${L}" fill="${ground}"/>` + leaves + P(curl, 'none', k * 3.4) + P(curl, 'none', k * 1.8, stem) + P(d, 'none', k * 6) + P(d, 'none', k * 3.6, stem) + art);
};

const stem = d => cord(d, 4, C.leaf);
const arch = (cx, y, w, k, foot) => { // cusped arch: w = half width, k = scale of the crown, y = where it springs
  const pts = [[w, 0], [w * .93, -52 * k], [w * .73, -92 * k], [w * .45, -118 * k], [w * .17, -130 * k]];
  const arc = (a, b) => { const r = (Math.hypot(a[0] - b[0], a[1] - b[1]) * .55).toFixed(1); return `A${r} ${r} 0 0 1 ${cx + b[0]} ${y + b[1]}`; };
  const L = pts.map(([x, v]) => [-x, v]), R = [...pts].reverse();
  return `M${cx - w} ${foot}V${y}` + L.slice(1).map((p, i) => arc(L[i], p)).join('') + `Q${cx - 6} ${y - 134 * k} ${cx} ${y - 158 * k}Q${cx + 6} ${y - 134 * k} ${cx + R[0][0]} ${y + R[0][1]}` + R.slice(1).map((p, i) => arc(R[i], p)).join('') + `V${foot}Z`;
};
const frameArch = d => P(d, 'none', 27) + P(d, 'none', 24, C.haldi) + P(d, 'none', 15) + P(d, 'none', 12.5, C.cloth) + P(d, 'none', 3.5, C.haldi) + `<path d="${d}" fill="var(--green)" stroke="${C.ink}" stroke-width="1.5"/>`;

const root = document.documentElement.style;
root.setProperty('--vine', vine(56, 104, [['lotus', .5, 0, 12], ['bud', .62, 0, 12], ['white', .5, 0, 12], ['bud', .62, 0, 12]], '#ffd566', C.dark, .85));
const sprig = f => `<path fill="${f}" d="M0 26Q-3 10 0-4Q3 10 0 26ZM0 18Q-16 16-18 2Q-4 4 0 18ZM0 18Q16 16 18 2Q4 4 0 18ZM0-2Q-12-6-11-18Q-3-16 0-9Q3-16 11-18Q12-6 0-2ZM0-12Q-7-20 0-29Q7-20 0-12Z"/>`;
root.setProperty('--print', uri(96, 112, [[24, 28], [72, 84]].map(([x, y]) => at(x, y, .82, sprig('#b92b3e'))).join('')));
root.setProperty('--water', uri(120, 44, P('M0 12q15-7 30 0t30 0t30 0t30 0M-30 34q15-7 30 0t30 0t30 0t30 0t30 0', 'none', 1.3, '#1b6568')));
root.setProperty('--wrap', uri(56, 56, `<rect width="56" height="56" fill="${C.haldi}"/>` + P('M28 3Q44 14 44 28T28 53Q12 42 12 28T28 3Z', C.red) + P('M28 14Q36 20 36 28T28 42Q20 36 20 28T28 14Z', C.pink, 1.2) + P('M0 14Q8 20 8 28T0 42M56 14Q48 20 48 28T56 42', C.dark, 1.2)));
root.setProperty('--bud', uri(64, 64, at(32, 58, 1.25, A.bud)));
root.setProperty('--bloom', uri(110, 64, at(55, 51, .92, A.lotus)));

const PAINT = {
  knob: () => P('M46 18H34Q30 6 20 10Q6 14 3 35Q6 56 20 60Q30 64 34 52H46Z', C.cloth, 2) + P('M34 18V52M27 10Q22 35 27 60', 'none', 2, C.haldi) + P('M12 24Q8 34 11 44', 'none', 2.5, C.pink) + `<rect x="38" y="12" width="8" height="46" fill="${C.haldi}" stroke="${C.ink}" stroke-width="2"/>`,
  tassel: () => P('M20 2V38M34 2V38', 'none', 9) + P('M20 2V38M34 2V38', 'none', 6, C.cloth) + P('M17 8l6 5M17 18l6 5M17 28l6 5M31 8l6 5M31 18l6 5M31 28l6 5', 'none', 1.6, C.haldi) + cord('M20 38Q20 52 27 60Q34 52 34 38M27 60V84', 5, C.cloth) +
  P('M12 186L17 110H37L42 186Q38 192 34 187Q30 194 27 188Q23 194 20 187Q16 192 12 186Z', C.cloth, 2) + P('M20 184L22 112M27 186V112M34 184L32 112', 'none', 1.8, '#e8566b') + P('M14 112Q14 90 27 88Q40 90 40 112Q27 119 14 112Z', C.haldi, 2) + P('M15 106Q27 113 39 106', 'none', 2, C.red) + `<circle cx="27" cy="80" r="9.5" fill="${C.leaf}" stroke="${C.ink}" stroke-width="2"/>`,
  window: (d = arch(165, 170, 92, .5, 318)) => P('M12 112H318V404H12Z', C.haldi, 2.5) + P('M22 122H308V394H22Z', C.cloth, 1.5) + P('M165 8V-2', 'none', 2) +
  P('M2 112Q18 100 26 84Q70 30 165 26Q260 30 304 84Q312 100 328 112Q246 82 165 82T2 112Z', C.pink, 2.5) + P('M26 98Q80 52 165 50T304 98M60 62Q110 38 165 38T270 62', 'none', 2, C.rose) + P('M165 26Q153 18 165 2Q177 18 165 26Z', C.haldi, 2) + P('M90 40Q80 32 88 20Q98 30 90 40ZM240 40Q230 32 238 20Q248 30 240 40Z', C.haldi, 2) +
  use('lotus', 46, 160, .5) + use('lotus', 284, 160, .5) + [208, 252, 296].map((y, i) => use(i % 2 ? 'bud' : 'half', 46, y, .55) + use(i % 2 ? 'bud' : 'half', 284, y, .55)).join('') +
  frameArch(d).replace('var(--green)', C.white) + P('M10 312H320V328H10Z', C.haldi, 2) + P('M30 328H300V336H30Z', C.white, 2) + P('M92 312H238V384L226 376 214 384 202 376 190 384 178 376 165 384 152 376 140 384 128 376 116 384 104 376 92 384Z', C.pink, 2) + P('M100 312V366H230V312', 'none', 3, C.rose) + use('lotus', 165, 356, .72) + use('leaf', 128, 356, .6, -60) + use('leaf', 202, 356, .6, 60) +
  [42, 66, 264, 288].map(x => P(`M${x - 7} 336H${x + 7}L${x + 4} 352Q${x} 364 ${x + 5} 380H${x - 5}Q${x} 364 ${x - 4} 352Z`, C.haldi, 1.5)).join(''),
};
