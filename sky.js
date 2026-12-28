// Sidereal (Lahiri) positions of the nine grahas and the lagna for a moment and place.
// Needs astronomy.js (Astronomy Engine) loaded first. Checked against Swiss Ephemeris with check.js and check.py.
const SIGNS = ['Mesha','Vrishabha','Mithuna','Karka','Simha','Kanya','Tula','Vrishchika','Dhanu','Makara','Kumbha','Meena'];
const NAKSHATRAS = ['Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra','Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni','Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha','Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha','Purva Bhadrapada','Uttara Bhadrapada','Revati'];
const TITHIS = ['Pratipada','Dwitiya','Tritiya','Chaturthi','Panchami','Shashthi','Saptami','Ashtami','Navami','Dashami','Ekadashi','Dwadashi','Trayodashi','Chaturdashi'];
const GRAHAS = [['Sun','Surya','सू'],['Moon','Chandra','चं'],['Mars','Mangal','मं'],['Mercury','Budh','बु'],['Jupiter','Guru','गु'],['Venus','Shukra','शु'],['Saturn','Shani','श']];

function sky(date, lat, lon) {
  const A = Astronomy, rad = Math.PI / 180, wrap = x => ((x % 360) + 360) % 360;
  const tropical = (body, d) => {
    const t = A.MakeTime(d);
    return A.SphereFromVector(A.RotateVector(A.Rotation_EQJ_ECT(t), A.GeoVector(body, t, true))).lon;
  };
  const time = A.MakeTime(date), T = time.tt / 36525;
  const ayanamsa = 23.857092 + 1.396971 * T + 0.000309 * T * T; // Lahiri, degrees
  const nutation = A.e_tilt(time).dpsi / 3600; // sidereal positions are measured without it
  const place = trop => {
    const l = wrap(trop - ayanamsa), n = l / (360 / 27);
    return { lon: l, sign: Math.floor(l / 30), deg: l % 30, nakshatra: NAKSHATRAS[Math.floor(n)], pada: Math.floor(n % 1 * 4) + 1 };
  };
  const later = new Date(+date + 36e5);
  const grahas = GRAHAS.map(([body, name, mark]) => {
    const l = tropical(body, date);
    return { name, english: body, mark, retro: wrap(tropical(body, later) - l) > 180, ...place(l - nutation) };
  });
  const node = 125.04452 - 1934.136261 * T; // mean lunar node
  grahas.push({ name: 'Rahu', english: 'North node', mark: 'रा', retro: true, ...place(node) },
              { name: 'Ketu', english: 'South node', mark: 'के', retro: true, ...place(node + 180) });

  const ramc = (A.SiderealTime(time) * 15 + lon) * rad, tilt = A.e_tilt(time).tobl * rad;
  const lagna = place(Math.atan2(Math.cos(ramc), -(Math.sin(ramc) * Math.cos(tilt) + Math.tan(lat * rad) * Math.sin(tilt))) / rad - nutation);

  const t = Math.floor(wrap(grahas[1].lon - grahas[0].lon) / 12);
  const paksha = t < 15 ? 'Shukla' : 'Krishna';
  const tithi = t === 14 ? 'Purnima' : t === 29 ? 'Amavasya' : `${paksha} ${TITHIS[t % 15]}`;
  return { grahas, lagna, tithi, ayanamsa };
}
// Vimshottari dasha running on `date` for a birth at `birth` with the Moon at sidereal longitude moonLon.
// Returns three rows (mahadasha, antardasha, pratyantar), each with its nine periods and the running one.
const DASHA = [['Ketu', 7], ['Shukra', 20], ['Surya', 6], ['Chandra', 10], ['Mangal', 7], ['Rahu', 18], ['Guru', 16], ['Shani', 19], ['Budh', 17]];
function dasha(moonLon, birth, date) {
  const YEAR = 365.25 * 864e5, n = moonLon / (360 / 27);
  let lord = Math.floor(n) % 9, start = birth - (n % 1) * DASHA[lord][1] * YEAR, span = 120 * YEAR;
  return ['mahadasha', 'antardasha', 'pratyantar'].map(level => {
    let t = start;
    const periods = DASHA.map((_, j) => {
      const [name, years] = DASHA[(lord + j) % 9], from = t;
      return { name, share: years / 120, from, to: t += span * years / 120 };
    });
    const on = periods.findIndex(p => date < p.to), now = periods[on];
    lord = DASHA.findIndex(d => d[0] === now.name); start = now.from; span = now.to - now.from;
    return { level, periods, on };
  });
}
if (typeof module !== 'undefined') module.exports = { sky, dasha, SIGNS };
