// Everything that moves on the page, in the page's own language. <html lang> decides which.
{
const WHATSAPP = ''; // Pragyan's number with country code, digits only, e.g. 91XXXXXXXXXX
const INBOX = ''; // Web app link ending in /exec, from inbox/Code.gs. While empty, the form only writes a message to copy.

const HI = document.documentElement.lang === 'hi';
const $ = id => document.getElementById(id);

const HINDI = { // jyotish words as sky.js names them
  signs: ['मेष','वृषभ','मिथुन','कर्क','सिंह','कन्या','तुला','वृश्चिक','धनु','मकर','कुंभ','मीन'],
  naks: ['अश्विनी','भरणी','कृत्तिका','रोहिणी','मृगशिरा','आर्द्रा','पुनर्वसु','पुष्य','आश्लेषा','मघा','पूर्वा फाल्गुनी','उत्तरा फाल्गुनी','हस्त','चित्रा','स्वाति','विशाखा','अनुराधा','ज्येष्ठा','मूल','पूर्वाषाढ़ा','उत्तराषाढ़ा','श्रवण','धनिष्ठा','शतभिषा','पूर्वा भाद्रपद','उत्तरा भाद्रपद','रेवती'],
  tithi: { Shukla:'शुक्ल', Krishna:'कृष्ण', Pratipada:'प्रतिपदा', Dwitiya:'द्वितीया', Tritiya:'तृतीया', Chaturthi:'चतुर्थी', Panchami:'पंचमी', Shashthi:'षष्ठी', Saptami:'सप्तमी', Ashtami:'अष्टमी', Navami:'नवमी', Dashami:'दशमी', Ekadashi:'एकादशी', Dwadashi:'द्वादशी', Trayodashi:'त्रयोदशी', Chaturdashi:'चतुर्दशी', Purnima:'पूर्णिमा', Amavasya:'अमावस्या' } };
const WEST = ['Aries','Taurus','Gemini','Cancer','Leo','Virgo','Libra','Scorpio','Sagittarius','Capricorn','Aquarius','Pisces'];
// each graha: Hindi name, English name, mark in the English chart, its traditional colour, and ink that reads on that colour
const LOOK = { Surya:['सूर्य','Sun','Su','#c21f32','#fffdf6'], Chandra:['चंद्र','Moon','Mo','#fffdf6','#2b0f14'], Mangal:['मंगल','Mars','Ma','#ee6a1f','#2b0f14'], Budh:['बुध','Mercury','Me','#7cbf55','#2b0f14'], Guru:['गुरु','Jupiter','Ju','#f8b41c','#2b0f14'], Shukra:['शुक्र','Venus','Ve','#fbd0d6','#2b0f14'], Shani:['शनि','Saturn','Sa','#26457a','#fffdf6'], Rahu:['राहु','','Ra','#54636c','#fffdf6'], Ketu:['केतु','','Ke','#8a4a2a','#fffdf6'] };
const MARK = { Surya:'सू', Chandra:'चं', Mangal:'मं', Budh:'बु', Guru:'गु', Shukra:'शु', Shani:'श', Rahu:'रा', Ketu:'के' };

const mark = g => HI ? MARK[g] : LOOK[g][2];
const graha = g => HI ? LOOK[g][0] : LOOK[g][1] ? `${LOOK[g][1]} (${g})` : g;
const sign = i => HI ? HINDI.signs[i] : `${WEST[i]} (${SIGNS[i]})`;
const naks = n => HI ? HINDI.naks[NAKSHATRAS.indexOf(n)] : n;
const day = t => new Date(t).toLocaleDateString(HI ? 'hi-IN-u-nu-latn' : 'en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'long', year: 'numeric' });
const clock = t => {
  const [h, m] = new Date(t).toLocaleTimeString('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' }).split(':').map(Number), time = `${h % 12 || 12}:${String(m).padStart(2, '0')}`;
  return HI ? `${h < 4 ? 'रात' : h < 12 ? 'सुबह' : h < 16 ? 'दोपहर' : h < 20 ? 'शाम' : 'रात'} ${time} बजे` : `${time} ${h < 12 ? 'am' : 'pm'}`;
};
const T = HI ? {
  title: 'प्रज्ञान', chart: 'दिल्ली के आकाश की इस समय की कुंडली', broken: 'अभी गणना नहीं हो पाई। पन्ना फिर से खोलकर देखें।', lagna: 'लग्न', now: t => `दिल्ली, ${day(t)}, ${clock(t)}`, retro: 'वक्री', pada: 'चरण',
  level: { mahadasha: 'महादशा', antardasha: 'अंतर्दशा', pratyantar: 'प्रत्यंतर दशा' },
  period: (g, l, to) => `<b>${g} की ${l}</b> ${to} तक`, short: (g, l, to) => `${g} की ${l}, ${to} तक`,
  range: '1946 से आज तक की कोई तारीख भरें।', fill: 'कृपया इसे भरें।', mail: 'पूरा ईमेल पता लिखें, जैसे name@example.com', phone: 'पूरा फ़ोन नंबर लिखें।', either: 'फ़ोन नंबर या ईमेल, कोई एक भरें।', date: 'कृपया सही तारीख भरें।',
  send: 'प्रज्ञान को भेजें', privacy: 'यह जानकारी सिर्फ़ प्रज्ञान को जाएगी।',
  ready: 'आपका संदेश तैयार है।', sending: 'भेजा जा रहा है…', sent: e => `आपका संदेश प्रज्ञान तक पहुँच गया। वे ${e} पर जवाब देंगे।`,
  failed: 'पक्का नहीं हो पाया कि संदेश पहुँचा या नहीं। वह नीचे सुरक्षित है। एक मिनट बाद “पीछे जाएँ” दबाकर फिर से भेजें।',
  copy: 'संदेश कॉपी करें', copied: 'कॉपी हो गया', picked: 'संदेश चुन लिया गया है, अब कॉपी करें',
  msg: v => ['नमस्ते प्रज्ञान जी, मुझे आपसे कुछ पूछना है।', '', `विषय: ${v.topic}`, `नाम: ${v.name}`, v.email ? `ईमेल: ${v.email}` : null, v.phone ? `फ़ोन: ${v.phone}` : null, `जन्म की तारीख: ${v.dob}`, `जन्म का समय: ${v.tob || 'पता नहीं'}`, `जन्म की जगह: ${v.place}`, v.question ? `सवाल: ${v.question}` : null],
} : {
  title: 'Pragyan', chart: 'Kundli of the sky over New Delhi right now', broken: 'The calculation did not work. Please reload the page.', lagna: 'Lagna', now: t => `New Delhi, ${day(t)}, ${clock(t)}`, retro: 'retrograde', pada: 'pada',
  level: { mahadasha: 'mahadasha', antardasha: 'antardasha', pratyantar: 'pratyantar dasha' },
  period: (g, l, to, i) => `<b>${g} ${l}</b> ${['Main period', 'Within it', 'Within that'][i]}, until ${to}`, short: (g, l, to) => `${g} ${l}, until ${to}`,
  range: 'Enter a date between 1946 and today.', fill: 'Please fill this in.', mail: 'Enter a full email address, like name@example.com', phone: 'Enter a full phone number.', either: 'Give a phone number or an email.', date: 'Please enter a correct date.',
  send: 'Send to Pragyan', privacy: 'Your details go only to Pragyan.',
  ready: 'Your message is ready.', sending: 'Sending…', sent: e => `Pragyan has your message. He will reply to ${e}.`,
  failed: 'We could not confirm that this was sent. Your message is safe below. In a minute, press “Back” below and send it again.',
  copy: 'Copy message', copied: 'Copied', picked: 'Selected, now copy it',
  msg: v => ['Namaste Pragyan, I have something to ask you.', '', `About: ${v.topic}`, `Name: ${v.name}`, v.email ? `Email: ${v.email}` : null, v.phone ? `Phone: ${v.phone}` : null, `Date of birth: ${v.dob}`, `Time of birth: ${v.tob || 'not known'}`, `Place of birth: ${v.place}`, v.question ? `Question: ${v.question}` : null],
};

// ---- paintings ----
const all = q => document.querySelectorAll(q);
all('.knob').forEach(e => e.innerHTML = PAINT.knob());
all('.tassel').forEach(e => e.innerHTML = PAINT.tassel());
$('defs').innerHTML = kids(Object.keys(A)); $('frame').innerHTML = PAINT.window();
const ARCH = use('pad2', 18, 40, .7, -24) + use('pad', 24, 84, .5, 18) + use('lotus', 34, 40, .62, -24) + use('pad2', 312, 42, .7, 24) + use('pad', 306, 88, .5, -18) + use('white', 294, 40, .62, 24) + frameArch(arch(165, 104, 150, .56, 392)) +
  `<text class="title" x="165" y="${HI ? 66 : 68}" font-size="${HI ? 36 : 42}" font-weight="${HI ? 700 : 400}">${T.title}</text>` +
  stem('M44 480Q40 450 46 430M96 486Q100 460 92 446M140 486Q146 470 142 462') + use('pad2', 20, 452, .72, -6) + use('pad', 126, 474, .8, 5) + use('pad', 66, 470, .62, -8) + use('lotus', 48, 436, .95) + use('white', 98, 452, .7) + use('bud', 146, 462, .62, 8) +
  use('fish', 196, 456, .55, -6) + use('pad2', 316, 470, .8) + use('egret', 272, 482, [-.5, .5]) + use('pad', 240, 484, .5) + use('bud', 318, 462, .6, 6);
all('.scene').forEach(e => e.innerHTML = `<div><svg viewBox="0 0 330 486" aria-hidden="true">${ARCH}</svg><svg class="now" viewBox="-6 -6 412 412" role="img" aria-label="${T.chart}"></svg></div>`);
$('bank').innerHTML = use('pad2', 40, 120, 1.4, -8) + use('pad', 150, 172, 1.35, 5) + use('pad2', 262, 178, 1.05) + use('lotus', 78, 150, 1.6, -5) + use('white', 186, 166, 1.1, 6) + use('pad', 14, 188, 1.1) + use('bud', 132, 128, 1, -8) + use('fish', 372, 150, .95, -5) + use('fish', 474, 178, [-.7, .7], 4);
$('icon2').innerHTML = use('sun', 0, 0, .9);
$('icon3').innerHTML = P('M50 8Q30 34 41 52Q50 60 59 52Q70 34 50 8Z', C.orange, 2) + P('M50 26Q42 40 46 49Q50 53 54 49Q58 40 50 26Z', C.haldi, 0) + P('M8 56Q50 70 92 56Q86 90 50 90T8 56Z', C.cloth, 2) + P('M8 56Q50 42 92 56Q50 70 8 56Z', C.haldi, 2) + P('M50 50V60', 'none', 3) + P('M22 72Q50 84 78 72', 'none', 2, C.haldi);
[P('M4 23L24 6L44 23V43H4Z', C.haldi, 2) + P('M17 43V31Q24 21 31 31V43Z', C.cloth, 2), // house, list, chart, moon, person, message
  P('M7 4H41V44H7Z', C.white, 2) + P('M20 14H35M20 24H35M20 34H35', 'none', 2.5) + [C.red, C.haldi, C.leaf].map((c, i) => P(`M10.5 ${11 + 10 * i}H15.5V${16 + 10 * i}H10.5Z`, c, 1.5)).join(''),
  P('M5 5H43V43H5Z', C.white, 2) + P('M5 5L43 43M43 5L5 43M24 5L43 24L24 43L5 24Z', 'none', 2, C.red),
  P('M24 5a19 19 0 1 1 0 38a19 19 0 1 1 0-38Z', '#24506b', 2) + P('M24 5A19 19 0 0 1 24 43A11 19 0 0 0 24 5Z', C.white, 1.5),
  P('M7 44Q7 27 24 27T41 44Z', C.pink, 2) + P('M24 5a10 10 0 1 1 0 20a10 10 0 1 1 0-20Z', C.white, 2),
  P('M4 7H44V34H25L14 44V34H4Z', C.white, 2) + P('M12 16H36M12 24H28', 'none', 2.5, C.red)].forEach((d, i) => all('.tabs svg')[i].innerHTML = d);

// ---- the North Indian chart: house centres and sign-number spots in 400 x 400, houses 1 to 12 ----
const MID = [[200,104],[100,26],[34,100],[100,200],[34,300],[100,368],[200,300],[300,368],[366,300],[300,200],[366,100],[300,26]];
const NUM = [[200,176],[100,78],[78,100],[176,200],[78,300],[100,323],[200,225],[300,323],[323,300],[225,200],[323,100],[300,78]];
const LINES = 'M0 0H400V400H0ZM0 0L400 400M400 0L0 400M200 0L400 200L200 400L0 200Z';
const chart = () => '<path d="M0 0H400V400H0Z" fill="#fffdf6"/><path d="M200 0L100 100L200 200L300 100ZM0 200L100 100L200 200L100 300ZM200 400L100 300L200 200L300 300ZM400 200L300 100L200 200L300 300Z" fill="#ffdc6a"/>' + P(LINES, 'none', 6.5, C.red) + P(LINES, 'none', 1.8, '#ffdc6a');
const text = (cls, x, y, s) => `<text class="${cls}" x="${x}" y="${y}">${s}</text>`;
$('icon1').innerHTML = chart();

// The Moon as it is lit now. gap = degrees the Moon is ahead of the Sun. Thirty marks for thirty tithis.
const moonDisc = gap => {
  const lit = gap < 180 ? gap : 360 - gap, rx = (50 * Math.abs(Math.cos(lit * Math.PI / 180))).toFixed(1), now = Math.floor(gap / 12);
  return Array.from({ length: 30 }, (_, i) => at(0, 0, 1, P('M0-61Q-6-68 0-76Q6-68 0-61Z', i === now ? C.red : i < now ? C.haldi : C.white, 1.4), i * 12 + 6)).join('') +
    `<circle r="55" fill="${C.haldi}" stroke="${C.ink}" stroke-width="2"/><circle r="50" fill="#24506b"/><path transform="scale(${gap < 180 ? 1 : -1} 1)" d="M0-50A50 50 0 0 1 0 50A${rx} 50 0 0 ${lit < 90 ? 0 : 1} 0-50Z" fill="${C.white}"/><circle r="50" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
};
const deg = d => { const m = Math.floor(d * 60); return `${Math.floor(m / 60)}°${String(m % 60).padStart(2, '0')}′`; };
const draw = () => {
  const now = new Date(), s = sky(now, 28.6139, 77.209), [sun, moon] = s.grahas;
  const kundli = chart() + text('n', 200, 46, T.lagna) + MID.map(([cx, cy], h) => {
    const house = (s.lagna.sign + h) % 12, here = s.grahas.filter(g => g.sign === house);
    const corner = h % 6 === 1 || h % 6 === 5, per = corner ? (HI ? 4 : 3) : h % 3 === 0 ? 3 : 2, rows = Math.ceil(here.length / per), step = HI ? 31 : per > 2 ? 38 : 32;
    return text('n', ...NUM[h], house + 1) + here.map((g, i) => {
      const r = Math.floor(i / per), inRow = Math.min(per, here.length - r * per);
      return text('g', cx + (i % per - (inRow - 1) / 2) * step, cy + 3 + (corner ? (cy < 99 ? 1 : -1) * (r - (rows - 1) / 4) : r - (rows - 1) / 2) * 33, mark(g.name));
    }).join('');
  }).join('');
  all('.now').forEach(e => e.innerHTML = kundli);
  $('when').textContent = T.now(now);
  $('tithi').textContent = HI ? s.tithi.split(' ').map(w => HINDI.tithi[w]).join(' ') : s.tithi;
  $('rashi').textContent = sign(moon.sign); $('nak').textContent = naks(moon.nakshatra);
  $('icon2').innerHTML = moonDisc((moon.lon - sun.lon + 360) % 360);
  $('grahas').innerHTML = s.grahas.map((g, i) => `<tr><th scope="row"><i class="dot" style="--c:${LOOK[g.name][3]}"></i>${graha(g.name)}</th><td>${sign(g.sign)} <small>${deg(g.deg)}${g.retro && i < 7 ? ', ' + T.retro : ''}</small></td><td>${naks(g.nakshatra)} <small>${T.pada} ${g.pada}</small></td></tr>`).join('');
};
try { draw(); setInterval(draw, 60000); } catch (e) { all('.now').forEach(x => x.innerHTML = chart()); $('when').textContent = T.broken; all('#today .facts, #today details').forEach(x => x.hidden = true); console.error(e); }

// ---- which dasha is running ----
$('try').onsubmit = e => {
  e.preventDefault();
  const now = Date.now(), birth = Date.parse(`${$('bd').value}T${$('bt').value}:00+05:30`), ok = birth >= Date.UTC(1945, 11, 31, 18, 30) && birth <= now;
  $('tryerr').textContent = ok ? '' : T.range;
  $('answer').innerHTML = '';
  if (!ok) return;
  let rows;
  try { rows = dasha(sky(new Date(birth), 28.6139, 77.209).grahas[1].lon, birth, now).map(r => ({ ...r, p: r.periods[r.on], word: T.level[r.level] })); } catch (err) { console.error(err); $('tryerr').textContent = T.broken; return; }
  let wedge = '', tint = '';
  const bars = rows.map(({ periods, on, p, word }) => {
    const row = `<div style="${tint}">${wedge}<p>${T.short(graha(p.name), word, day(p.to))}</p></div><div class="bar" aria-hidden="true">${periods.map((q, i) => `<span style="flex:${q.share} 0 0;--c:${LOOK[q.name][3]};--t:${LOOK[q.name][4]}"${i === on ? ' class="on"' : ''}>${mark(q.name)}</span>`).join('')}</div>`;
    const left = periods.slice(0, on).reduce((a, q) => a + q.share, 0) * 100;
    wedge = `<svg class="zoom" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M${left} 0L0 100H100L${left + p.share * 100} 0Z" fill="${LOOK[p.name][3]}" stroke="${C.ink}" stroke-width="2" vector-effect="non-scaling-stroke"/></svg>`;
    tint = `--c:${LOOK[p.name][3]};--t:${LOOK[p.name][4]}`;
    return row;
  }).join('');
  $('answer').innerHTML = `<ul class="levels">${rows.map(({ p, word }, i) => `<li>${T.period(graha(p.name), word, day(p.to), i)}</li>`).join('')}</ul>` + $('after').innerHTML;
  $('answer').querySelector('.bars').innerHTML = bars;
  const d = $('bd').value, t = $('bt').value; // the birth this answer is about, even if the boxes change later
  $('answer').querySelector('a').addEventListener('click', () => { pick(0); if (!done) show(1); $('notime').checked = $('tob').disabled = false; $('dob').value = d; $('tob').value = t; $('dob').oninput(); $('tob').oninput(); });
  $('answer').scrollIntoView({ block: 'nearest' });
};

// ---- the form: birth details, then the question, then what happens next ----
const today = new Date(); $('bd').max = $('dob').max = new Date(today - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
// the services screen is the one list: each service there is also a choice in the form, and opens the form with itself chosen
$('topic').insertAdjacentHTML('afterbegin', [...all('#services ul')].map(g => `<optgroup label="${g.previousElementSibling.textContent}">${[...g.querySelectorAll('a')].map(a => `<option data-about="${a.querySelector('span').textContent} ${a.dataset.need || ''}" data-ask="${a.dataset.ask || ''}">${a.querySelector('b').textContent}</option>`).join('')}</optgroup>`).join(''));
$('topic').selectedIndex = 0;
all('#services li a').forEach((a, i) => { a.dataset.topic = i; all(`[data-topic="${a.dataset.key}"]`).forEach(b => b.dataset.topic = i); }); // data-key: a service that a button elsewhere also opens
const pick = i => { if (i !== undefined) $('topic').selectedIndex = i; const { about = '', ask = '' } = $('topic').selectedOptions[0].dataset; $('about-topic').textContent = about; $('about-topic').hidden = !about; const q = $('question'); q.placeholder = ask; q.required = !!ask; q.setCustomValidity(''); $('optional').hidden = !!ask; };
$('topic').onchange = () => pick(); pick();
all('[data-topic]').forEach(a => a.onclick = () => { history.replaceState(scrollY, ''); pick(+a.dataset.topic); if (!done) show(1); });
$('notime').onchange = e => { $('tob').disabled = e.target.checked; if (e.target.checked) $('tob').value = ''; };
// changing language, reloading, or the phone dropping the page while another app is open: what was typed comes back, in this tab only
const BOXES = ['dob', 'tob', 'place', 'name', 'question', 'phone', 'email', 'bd', 'bt'];
const save = () => [$('topic').selectedIndex, $('notime').checked, ...BOXES.map(id => $(id).value)];
const load = ([t, n, ...v]) => { pick(t); $('notime').checked = $('tob').disabled = n; v.forEach((x, i) => { $(BOXES[i]).value = x; $(BOXES[i]).setCustomValidity(''); }); };
try { const typed = JSON.parse(sessionStorage.typed); sessionStorage.removeItem('typed'); load(typed); } catch {}
const keep = () => { try { sessionStorage.typed = JSON.stringify(save()); } catch {} };
addEventListener('pagehide', keep); document.addEventListener('visibilitychange', () => { if (document.hidden) keep(); });
addEventListener('pageshow', () => { $('notime').onchange({ target: $('notime') }); pick(); either(); }); // the browser may bring back a half-filled form
// the browser's own warnings come in the phone's language, so say them in the page's
all('input, textarea').forEach(f => {
  f.oninvalid = () => { if (!f.validity.customError) f.setCustomValidity(f.id === 'phone' ? (f.validity.valueMissing ? T.either : T.phone) : f.id === 'email' && f.validity.valueMissing ? T.either : f.validity.valueMissing || f.id === 'name' || f.id === 'place' ? T.fill : f.type === 'email' ? T.mail : f.id === 'bd' ? T.range : T.date); };
  f.oninput = () => f.setCustomValidity('');
});
// a phone number or an email is enough
const either = () => { $('phone').required = !$('email').value.trim(); $('email').required = !$('phone').value.trim(); };
['phone', 'email'].forEach(id => $(id).oninput = () => { $('phone').setCustomValidity(''); $('email').setCustomValidity(''); either(); });
if (INBOX) { $('send').textContent = T.send; $('privacy').textContent = T.privacy; }

let done = false; // true while there is news on the ask screen that has not been seen yet, or has just been read
const step = (n, at = n) => { // a hidden second step is also disabled, so the browser checks only the step on screen
  $('s1').hidden = n !== 1; $('s2').hidden = $('s2').disabled = n !== 2; $('s3').hidden = n !== 3;
  all('.path li').forEach((li, i) => { if (i === at - 1) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); });
};
const showMessage = v => {
  const msg = T.msg(v).filter(l => l !== null).join('\n');
  $('msg').textContent = msg; $('copy').textContent = T.copy; step(3, 2);
  $('wa').hidden = !WHATSAPP; $('nowa').hidden = !!(WHATSAPP || INBOX);
  $('wa').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
};
const say = t => { $('status').textContent = t; if (t) { scrollTo(0, 0); $('status').focus({ preventScroll: true }); } };
let was; // the form as it was when Send was pressed, so Back from the message always returns to that message
const show = n => { if ($('send').disabled) n = 2; done = false; say(''); step(n); scrollTo(0, 0); $('s' + n).focus({ preventScroll: true }); };
all('.back').forEach(b => b.onclick = () => { if (!b.closest('fieldset')) { load(was); either(); show(2); } else if (history.state === 2) history.back(); else show(1); });
// the phone's own Back button goes from the question to the birth details, not out of the form
addEventListener('popstate', () => { if (done || view().id !== 'ask') return; show(history.state === 2 && !$('s1').querySelector(':invalid') ? 2 : 1); setTimeout(scrollTo, 0, 0, 0); }); // the last part because Safari goes back to the old scroll position after this
step(1); history.replaceState(null, '');
$('form').onsubmit = async e => {
  e.preventDefault();
  if ($('s2').disabled) { if (history.state !== 2) history.pushState(2, ''); show(2); return; }
  if ($('send').disabled) return; // Enter still submits while the button is off
  const v = Object.fromEntries(['topic', 'name', 'email', 'phone', 'dob', 'tob', 'place', 'question', 'website'].map(id => [id, $(id).value.trim()]));
  was = save().slice(0, -2); // without the two dasha boxes
  v.dob = day(v.dob + 'T12:00+05:30');
  if (!INBOX) { showMessage(v); say(T.ready); return; }
  $('form').inert = $('send').disabled = true; $('send').textContent = T.sending; // nothing can be changed once it is on its way
  try {
    const res = await (await fetch(INBOX, { method: 'POST', body: new URLSearchParams({ ...v, lang: HI ? 'hi' : 'en' }), signal: AbortSignal.timeout?.(30000) })).json();
    $('form').inert = false;
    if (!res.ok) throw new Error('refused');
    $('form').reset(); $('tob').disabled = false; pick(); step(0, 3); either(); done = true; history.replaceState(null, ''); say(T.sent(v.email || v.phone));
  } catch (err) { console.error(err); $('form').inert = false; showMessage(v); done = view().id !== 'ask'; say(T.failed); }
  $('send').disabled = false; $('send').textContent = T.send;
};
$('copy').onclick = async () => {
  try { await navigator.clipboard.writeText($('msg').textContent); $('copy').textContent = T.copied; }
  catch { getSelection().selectAllChildren($('msg')); $('copy').textContent = T.picked; }
};

// ---- screens: style.css shows the one named after # in the address; this keeps the menu, the title and the language switch in step ----
const title = document.title;
const view = () => { const v = $(location.hash.slice(1)); return v?.matches('.view') ? v : $('home'); };
const screen = e => {
  const v = view();
  all('.tabs a').forEach(a => { if (a.hash === '#' + v.id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  all('.lang a').forEach(a => a.hash = v.id === 'home' ? '' : v.id);
  document.title = v.id === 'home' ? title : `${v.querySelector('h1').textContent.trim()} | ${T.title}`;
  if (done && e.oldURL.endsWith('#ask')) { done = false; say(''); step(1); }
  if (e) { scrollTo(0, v.id === 'ask' ? 0 : history.state || 0); const h = v.querySelector('h1'); h.tabIndex = -1; h.focus({ preventScroll: true }); }
};
screen(); addEventListener('hashchange', screen);
document.querySelector('.tabs [href="#ask"]').onclick = () => { if (done && view().id === 'ask') show(1); }; // ask about someone else
document.querySelector('.skip').onclick = e => { e.preventDefault(); const h = view().querySelector('h1'); h.tabIndex = -1; h.focus(); };
}
