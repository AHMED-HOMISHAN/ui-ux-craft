// Every picture in the showcase is drawn here: no photos, no downloads, one family.
// The motif is the arcs stars leave on a long exposure, all turning around one point.

const seeded = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

/** Star trails around (cx, cy). Faint at the edges, so text can sit on them. */
export function trails({ cx, cy, from = 26, to = 330, step = 11, seed = 7, opacity = 0.5 }) {
  const random = seeded(seed);
  let paths = '';
  for (let r = from; r < to; r += step) {
    const start = random() * 360;
    const sweep = 50 + random() * 70;
    for (const offset of [0, 180]) {
      const at = (deg) => {
        const a = ((deg + offset) * Math.PI) / 180;
        return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      };
      const fade = opacity * (1 - (r - from) / (to - from)) * (0.45 + random() * 0.55);
      paths += `<path d="M${at(start)}A${r} ${r} 0 0 1 ${at(start + sweep)}" opacity="${fade.toFixed(2)}"/>`;
    }
  }
  return `<g class="trails">${paths}</g><circle cx="${cx}" cy="${cy}" r="3" fill="#ffe3cd"/><circle cx="${cx}" cy="${cy}" r="9" fill="none" stroke="#ffb98a" opacity=".55"/>`;
}

const ground = {
  dunes: [
    'M0 178C60 150 120 148 190 168S330 190 400 156V275H0Z',
    'M0 214C80 176 150 186 220 206S340 214 400 190V275H0Z',
    'M0 246C90 222 170 228 250 242S360 246 400 232V275H0Z',
  ],
  peaks: [
    'M0 190L58 138 92 160 150 96 206 156 244 128 300 172 346 146 400 184V275H0Z',
    'M0 222L70 184 130 212 196 172 262 214 330 188 400 220V275H0Z',
    'M0 248C100 232 190 240 270 244S370 244 400 240V275H0Z',
  ],
  coast: [
    'M0 176C40 160 88 158 128 176L150 186H0Z',
    'M0 186H400V275H0Z',
    'M400 214C340 206 300 226 250 238S120 250 0 246V275H400Z',
  ],
};
const shades = {
  dunes: ['#2c4a74', '#203a60', '#14294a'],
  peaks: ['#34507a', '#223d63', '#13284a'],
  coast: ['#24426b', '#2d5580', '#14294a'],
};

const tent = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
  <ellipse cx="0" cy="1" rx="62" ry="7" fill="#ffb98a" opacity=".22"/>
  <path d="M-40 0L0-46 40 0Z" fill="#ffb98a"/><path d="M0-46L40 0H18Z" fill="#e58f59"/>
  <path d="M-11 0L0-27 11 0Z" fill="#fff1e4"/><path d="M0-46V-53" stroke="#ffe3cd" stroke-width="2.5" stroke-linecap="round"/></g>`;
const telescope = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})" stroke="#0a1729" stroke-linecap="round" fill="none">
  <path d="M0-24L-11 0M0-24L11 0M0-24V0" stroke-width="3"/><path d="M-13-17L17-37" stroke-width="9"/><path d="M15-36L21-40" stroke-width="13" stroke-linecap="butt"/></g>`;

let pictures = 0; // gradient ids must differ: one inside a hidden screen paints nothing

/** A place at night. The sky's glow is light on the horizon, not decoration. */
export function scene(kind, { seed = 11, arcs = true, camp = true } = {}) {
  const random = seeded(seed);
  const id = `sky-${(pictures += 1)}`;
  const stars = Array.from({ length: 46 }, () => {
    const y = random() * 150;
    return `<circle cx="${(random() * 400).toFixed(0)}" cy="${y.toFixed(0)}" r="${(0.5 + random() * 1.1).toFixed(1)}" opacity="${(0.9 - y / 260).toFixed(2)}"/>`;
  }).join('');
  const [a, b, c] = ground[kind];
  const [sa, sb, sc] = shades[kind];
  const water = kind === 'coast'
    ? '<g stroke="#9cc3f5" stroke-width="1.6" stroke-linecap="round" opacity=".4"><path d="M206 200h54M232 210h70M180 221h40M318 199h36"/></g>' : '';
  return `<svg viewBox="0 0 400 275" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="${id}" x2="0" y2="1"><stop stop-color="#0b1b33"/><stop offset=".5" stop-color="#1b3a63"/><stop offset=".68" stop-color="#6d6f8e"/><stop offset=".78" stop-color="#f0a67c"/></linearGradient></defs>
    <rect width="400" height="275" fill="url(#${id})"/><g fill="#fff">${stars}</g>
    ${arcs ? trails({ cx: 284, cy: 62, to: 230, step: 13, seed, opacity: 0.62 }) : ''}
    <path d="${a}" fill="${sa}"/><path d="${b}" fill="${sb}"/>${water}<path d="${c}" fill="${sc}"/>
    ${camp ? tent(118, 240, 0.9) + telescope(204, 243, 0.8) : ''}</svg>`;
}

/** The real phase for a date: the strip shows why one night beats another. */
export function moonAge(date) {
  const synodic = 29.530588;
  const days = (date - Date.UTC(2000, 0, 6, 18, 14)) / 86400000;
  return (((days % synodic) + synodic) % synodic) / synodic;
}
export function moon(date) {
  const phase = moonAge(date);
  const r = 11;
  const rx = Math.abs(Math.cos(2 * Math.PI * phase)) * r;
  const waxing = phase < 0.5;
  const gibbous = phase > 0.25 && phase < 0.75;
  const lit = `M12 1A${r} ${r} 0 0 ${waxing ? 1 : 0} 12 23A${rx.toFixed(2)} ${r} 0 0 ${gibbous === waxing ? 1 : 0} 12 1Z`;
  return `<svg class="moon" viewBox="0 0 24 24" aria-hidden="true"><circle class="disc" cx="12" cy="12" r="${r}"/><path class="lit" d="${lit}"/></svg>`;
}

const figures = {
  // The plough; the small star beside its handle is Suha, the app's name.
  suha: { box: '0 0 210 100', stars: [[12, 66], [58, 34], [88, 40], [122, 44], [130, 80], [186, 84], [192, 38]], lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]], extra: '<circle cx="64" cy="26" r="2.6" style="fill:#ffb98a"/>' },
};
export function constellation(name, { draw = false, size = 3.4 } = {}) {
  const { box, stars, lines, extra = '' } = figures[name];
  return `<svg class="constellation${draw ? ' draw' : ''}" viewBox="${box}" width="100%" height="100%" aria-hidden="true">
    ${lines.map(([a, b], i) => `<line pathLength="1" style="--i:${i}" x1="${stars[a][0]}" y1="${stars[a][1]}" x2="${stars[b][0]}" y2="${stars[b][1]}"/>`).join('')}
    ${stars.map(([x, y], i) => `<circle style="--i:${i}" cx="${x}" cy="${y}" r="${size}"/>`).join('')}${extra}</svg>`;
}

/** A still preview of the meeting point. A real product puts its map provider's static image here. */
export const map = () => `<svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><rect width="64" height="44" fill="#dfe6e1"/>
  <path d="M0 4H20V18H0ZM44 26H64V44H44Z" fill="#b9d8bf"/><path d="M-2 22H66M26-2V46M44-2V46" stroke="#fff" stroke-width="5"/>
  <path d="M35 33C29 26 26 22 26 17.5A9 9 0 0 1 44 17.5C44 22 41 26 35 33Z" fill="#1d4677"/><circle cx="35" cy="17.5" r="3.4" fill="#fff"/></svg>`;

const spark = (x, y, r, fill) => `<path d="M${x} ${y - r}Q${x + r * 0.14} ${y - r * 0.14} ${x + r} ${y}Q${x + r * 0.14} ${y + r * 0.14} ${x} ${y + r}Q${x - r * 0.14} ${y + r * 0.14} ${x - r} ${y}Q${x - r * 0.14} ${y - r * 0.14} ${x} ${y - r}Z" fill="${fill}"/>`;
const sights = {
  // Three things seen in one sky, so each gets its own outline and its own colour: a handful, a cloud, a disc.
  pleiades: spark(15, 17, 7.5, '#d7e9fd') + spark(28, 13, 5.5, '#8ec2f7') + spark(30, 26, 8, '#fff') + spark(17, 31, 5.5, '#8ec2f7') + spark(23, 22, 4, '#fff'),
  nebula: '<path d="M3 30C8 21 14 22 18 15C21 9 30 5 41 8C35 11 37 16 41 18C33 18 32 25 37 30C30 28 26 33 20 33C14 33 10 29 3 30Z" fill="#8f7fe0" opacity=".75"/><path d="M9 28C14 25 16 19 21 16C25 13 30 13 33 14C29 17 30 22 32 25C27 24 24 29 19 29C15 29 13 27 9 28Z" fill="#ffb98a"/><path d="M17 25C19 21 22 19 26 18C24 21 25 23 26 24C23 24 21 27 17 25Z" fill="#fff3e6"/><g fill="#fff"><circle cx="9" cy="12" r="1.3"/><circle cx="15" cy="7" r=".9"/><circle cx="35" cy="37" r="1.3"/><circle cx="8" cy="37" r=".9"/><circle cx="39" cy="24" r=".9"/></g>',
  galaxy: '<g transform="rotate(-28 22 22)"><ellipse cx="22" cy="22" rx="17" ry="7.5" fill="#c9c2f8"/><path d="M8 22C12 16.5 24 15.5 30 19M36 22C32 27.5 20 28.5 14 25" fill="none" stroke="#17325a" stroke-width="1.8" stroke-linecap="round"/><circle cx="22" cy="22" r="4.2" fill="#fff3e6"/></g>',
};
export const sight = (name) => `<svg viewBox="0 0 44 44" aria-hidden="true">${sights[name]}</svg>`;

/** The mark: Suha, the faint star people find beside a bright one. */
/** The person's picture until they add one: a small ringed planet with the family's face. */
export const avatar = () => `<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="#2c5590"/>
<circle cx="13" cy="20" r="1.2" fill="#fff"/><circle cx="50" cy="13" r="1.5" fill="#fff"/><circle cx="20" cy="51" r="1" fill="#fff"/><circle cx="45" cy="52" r="1.2" fill="#fff"/>
<g fill="none" stroke-linecap="round"><path d="M16.5 39.5C8 46 12 48.5 26 43" stroke="#ffe0c2" stroke-width="3.2"/><circle cx="32" cy="32" r="14.5" fill="#ffb98a" stroke="#0b1c33" stroke-width="2"/>
<path d="M16.5 40.5C9 47.5 24 46.5 37.5 38.200S57 19.5 46.5 22.8" stroke="#0b1c33" stroke-width="6.4"/><path d="M16.5 40.500C9 47.5 24 46.5 37.5 38.200S57 19.5 46.5 22.8" stroke="#ffe0c2" stroke-width="3"/>
<path d="M27 26.600L27 28.200M35 26.600L35 28.2" stroke="#0b1c33" stroke-width="2.4"/><path d="M28.8 31.200Q31 33.6 33.2 31.2" stroke="#0b1c33" stroke-width="2"/></g></svg>`;
/** A few faint stars for a small night surface. The trails stay on home. */
export function dust(seed = 4) {
  const random = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: 26 }, () => `<circle cx="${(random() * 358).toFixed(1)}" cy="${(random() * 96).toFixed(1)}" r="${(0.5 + random() * 0.7).toFixed(2)}" fill="#fff" opacity="${(0.15 + random() * 0.2).toFixed(2)}"/>`).join('');
}
export const mark = () => `<svg viewBox="0 0 40 40" width="40" height="40" aria-hidden="true">${spark(17, 22, 12.5, '#fff')}${spark(29.5, 11, 5.5, '#ffb98a')}</svg>`;
