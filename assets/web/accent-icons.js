// ui-ux-craft · 40-unit line icons with one accent. See the skill's MIT LICENSE.
// accentIcon('album', { size: 36 }) or accentIcon('home', { selected: true }).
// The labelled parent owns interaction, focus, selection and disabled state.
// Set the --accent-icon-* properties on that surface to use your own palette.

export const accentTabs = Object.freeze([
  'home', 'discover', 'booking', 'favorite', 'profile', 'orders', 'calendar', 'library', 'settings', 'tasks', 'dashboard',
]);

export const accentGlyphs = Object.freeze([
  ...accentTabs,
  'album', 'video', 'palette', 'office', 'gift', 'price', 'bookmark',
  'budget', 'leaf', 'bulb', 'coffee', 'camera', 'printer', 'tools',
  'add', 'bell', 'muted', 'reminder', 'confirmed', 'cancelled', 'chat',
  'messages', 'invitation', 'addMember', 'removeMember', 'phone', 'location', 'support',
  'sound', 'silent', 'audio', 'wallet', 'map', 'shield', 'lock',
  'document', 'categories', 'folder', 'bank', 'clock', 'team', 'online',
  'offline', 'warning',
]);

const prefers = query => globalThis.matchMedia?.(query).matches ?? false;

export function accentIcon(glyph, {
  selected,
  size = selected === undefined ? 28 : 24,
  muted = false,
  dark = prefers('(prefers-color-scheme: dark)'),
  highContrast = prefers('(prefers-contrast: more)'),
} = {}) {
  if (!Number.isFinite(size) || size <= 0) throw new RangeError('Expected a positive icon size');
  const tab = selected !== undefined;
  if (tab && (typeof selected !== 'boolean' || !accentTabs.includes(glyph))) {
    throw new TypeError('Use a boolean selected state on a glyph from accentTabs');
  }
  const filled = selected === true;
  const token = (role, light, night) => `var(--accent-icon-${role}, ${dark ? night : light})`;
  const active = token('selected', '#174d82', '#91caff');
  const neutral = highContrast ? token('strong', '#14202e', '#f5f5f7') : token('line', '#536478', '#b4c3d3');
  const ink = filled ? active : neutral;
  const accent = highContrast ? active : token('detail', '#2165a8', '#91caff');
  const detail = filled ? token('surface', '#ffffff', '#1c1c1e') : (muted || tab ? ink : accent);
  const scale = size / 40;
  const weight = (Math.min(2.5, Math.max(1.45, 1.95 * scale)) + (highContrast ? 0.45 : 0)) / scale;
  const parts = [];
  const pen = (color, fill) => fill ? `fill="${color}"` : `stroke="${color}"`;
  const line = (d, color = ink) => parts.push(`<path d="${d}" stroke="${color}"/>`);
  const body = d => parts.push(`<path d="${d}" ${pen(ink, filled)}/>`);
  const box = (x, y, w, h, r, color = ink, fill = false) =>
    parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ${pen(color, fill)}/>`);
  const ring = (x, y, r, color = ink) => parts.push(`<circle cx="${x}" cy="${y}" r="${r}" stroke="${color}"/>`);
  const dot = (x, y, r, color) => parts.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`);

  switch (glyph) {
    case 'home':
      body('M5 17 L20 4 L35 17 L35 32 Q35 35 32 35 L8 35 Q5 35 5 32 Z');
      line('M15 31 L15 22 L25 22 L25 31', detail);
      break;
    case 'discover':
      if (filled) {
        dot(20, 20, 15, ink);
      } else {
        ring(20, 20, 15);
      }
      line('M13 27 L17 17 L27 13 L23 23 Z', detail);
      break;
    case 'booking':
      box(5, 7, 30, 28, 5, ink, filled);
      line('M13 4 L13 9 M27 4 L27 9');
      line('M13 22 L18 27 L28 16', detail);
      break;
    case 'favorite':
      body('M20 34 L7 21 C-3 10 10 -1 20 10 C30 -1 43 10 33 21 Z');
      line('M26 12 Q30 11 30 16', detail);
      break;
    case 'profile':
      if (filled) {
        dot(20, 12, 8, ink);
      } else {
        ring(20, 12, 8);
      }
      body('M5 35 Q5 23 20 23 Q35 23 35 35 Z');
      line('M15 28 Q20 32 25 28', detail);
      break;
    case 'orders':
      body('M7 12 L33 12 L36 32 Q36 35 32 35 L8 35 Q4 35 4 32 Z');
      line('M14 12 L14 10 C14 2 26 2 26 10 L26 12');
      line('M14 20 Q20 28 26 20', detail);
      break;
    case 'calendar':
      box(4, 8, 32, 27, 5, ink, filled);
      line('M12 4 L12 10 M28 4 L28 10');
      line('M10 16 L30 16 M13 23 L16 23 M23 23 L26 23 M13 29 L16 29', detail);
      break;
    case 'library':
      box(5, 6, 9, 28, 2, ink, filled);
      box(17, 6, 7, 28, 2, ink, filled);
      body('M26 9 L31 8 L36 32 L31 33 Z');
      line('M8 13 L11 13 M8 27 L11 27', detail);
      break;
    case 'settings':
      body('M17 4 L23 4 L25 9 L31 8 L35 14 L32 19 L35 25 L31 31 L25 30 L23 36 L17 36 L15 30 L9 31 L5 25 L8 19 L5 14 L9 8 L15 9 Z');
      ring(20, 20, 6, detail);
      break;
    case 'tasks':
      box(7, 6, 26, 30, 5, ink, filled);
      line('M13 15 L16 18 L21 12 M13 25 L16 28 L21 22', detail);
      line('M25 15 L28 15 M25 25 L28 25', detail);
      break;
    case 'dashboard':
      box(5, 5, 13, 13, 3, ink, filled);
      box(22, 5, 13, 13, 3, ink, filled);
      box(5, 22, 13, 13, 3, ink, filled);
      box(22, 22, 13, 13, 3, ink, filled);
      line('M26 28 L31 28 M28.5 25.5 L28.5 30.5', detail);
      break;
    case 'album':
      box(4, 6, 32, 28, 6);
      ring(14, 15, 4, detail);
      line('M5 29 L13 22 L18 26 L26 17 L36 27');
      break;
    case 'video':
      box(4, 8, 23, 24, 5);
      line('M27 16 L36 11 L36 29 L27 24 Z', detail);
      break;
    case 'palette':
      line('M20 5 C0 5 0 35 19 35 Q25 35 23 29 Q21 24 28 24 C40 24 37 5 20 5 Z');
      dot(12, 17, 2, detail);
      dot(20, 12, 2, detail);
      dot(28, 16, 2, detail);
      dot(12, 25, 2, detail);
      break;
    case 'office':
      box(8, 5, 24, 30, 3);
      line('M4 35 L36 35 M14 12 L16 12 M24 12 L26 12 M14 19 L16 19 M24 19 L26 19');
      line('M16 34 L16 26 L24 26 L24 34', detail);
      break;
    case 'gift':
      box(4, 13, 32, 7, 2);
      line('M7 20 L7 34 L33 34 L33 20');
      line('M20 13 L20 34 M20 13 C4 13 10 -4 20 13 C30 -4 36 13 20 13', detail);
      break;
    case 'price':
      line('M5 6 L20 6 L36 22 L22 36 L5 19 Z');
      ring(13, 14, 3, detail);
      line('M19 26 L26 19', detail);
      break;
    case 'bookmark':
      line('M9 35 L9 8 Q9 5 12 5 L28 5 Q31 5 31 8 L31 35 L20 28 Z');
      line('M15 15 L25 15', detail);
      break;
    case 'budget':
      box(5, 5, 30, 30, 5);
      line('M11 28 L29 28');
      line('M13 22 L13 25 M20 16 L20 25 M27 11 L27 25', detail);
      break;
    case 'leaf':
      line('M9 29 C-3 9 23 9 34 5 C34 23 29 38 9 29 Z');
      line('M5 35 L25 15 M16 24 L16 18', detail);
      break;
    case 'bulb':
      line('M14 28 C14 22 8 22 8 16 C8 0 32 0 32 16 C32 22 26 22 26 28 Z M16 34 L24 34');
      line('M20 28 L20 19 L16 15 M20 19 L24 15', detail);
      break;
    case 'coffee':
      line('M5 16 L29 16 L29 23 Q29 34 17 34 Q5 34 5 23 Z M29 18 C39 16 39 27 29 27');
      line('M13 11 Q9 9 13 5 M21 11 Q17 9 21 5', detail);
      break;
    case 'camera':
      line('M5 12 L12 12 L16 7 L24 7 L28 12 L35 12 L35 33 L5 33 Z');
      ring(20, 22, 6, detail);
      break;
    case 'printer':
      box(4, 13, 32, 16, 4);
      line('M10 13 L10 5 L30 5 L30 13 M10 29 L10 22 L30 22 L30 29');
      line('M10 29 L10 35 L30 35 L30 29 M27 18 L30 18', detail);
      break;
    case 'tools':
      line('M8 35 L5 32 L19 18 C15 9 23 3 28 5 L23 11 L29 17 L35 11 C37 17 31 25 23 21 Z');
      line('M11 29 L16 24', detail);
      break;
    case 'add':
      ring(20, 20, 15);
      line('M12 20 L28 20 M20 12 L20 28', detail);
      break;
    case 'bell':
      line('M6 29 Q10 24 10 17 C10 2 30 2 30 17 Q30 24 34 29 Z');
      line('M16 33 Q20 38 24 33 M20 4 L20 6', detail);
      break;
    case 'muted':
      line('M10 17 Q10 23 6 29 L26 29 M13 9 C21 2 30 8 30 17 L31 22 M17 34 L23 34');
      line('M6 5 L34 35', detail);
      break;
    case 'reminder':
      ring(20, 22, 13);
      line('M6 11 L11 6 M29 6 L34 11');
      line('M20 14 L20 22 L26 25', detail);
      break;
    case 'confirmed':
      ring(20, 20, 15);
      line('M12 20 L18 26 L29 14', detail);
      break;
    case 'cancelled':
      box(6, 7, 28, 28, 4);
      line('M6 15 L34 15 M13 4 L13 10 M27 4 L27 10');
      line('M15 20 L25 30 M25 20 L15 30', detail);
      break;
    case 'chat':
      line('M5 11 Q5 6 10 6 L30 6 Q35 6 35 11 L35 24 Q35 29 30 29 L17 29 L9 35 L9 29 Q5 29 5 24 Z');
      line('M12 14 L28 14 M12 21 L22 21', detail);
      break;
    case 'messages':
      box(4, 5, 25, 20, 5);
      line('M34 14 L35 27 Q35 31 30 31 L30 36 L23 31 L14 31');
      line('M11 15 L22 15', detail);
      break;
    case 'invitation':
      box(4, 9, 32, 23, 4);
      line('M5 11 L20 23 L35 11');
      line('M6 30 L15 21 M34 30 L25 21', detail);
      break;
    case 'addMember':
      ring(15, 12, 7);
      line('M4 33 Q4 20 19 24');
      line('M23 25 L36 25 M29.5 18.5 L29.5 31.5', detail);
      break;
    case 'removeMember':
      ring(15, 12, 7);
      line('M4 33 Q4 20 19 24');
      line('M23 25 L36 25', detail);
      break;
    case 'phone':
      line('M6 6 L13 5 L17 14 L13 18 Q16 24 23 27 L27 23 L35 27 L34 34 C20 39 1 20 6 6 Z');
      line('M23 6 Q33 7 34 17 M23 12 Q27 13 28 17', detail);
      break;
    case 'location':
      line('M20 36 Q7 24 7 16 C7 0 33 0 33 16 Q33 24 20 36 Z');
      ring(20, 16, 5, detail);
      break;
    case 'support':
      line('M5 23 L5 19 C5 0 35 0 35 19 L35 26 Q35 34 24 34');
      box(5, 18, 7, 11, 3);
      box(28, 18, 7, 11, 3);
      dot(21, 34, 2.5, detail);
      break;
    case 'sound':
      line('M5 15 L11 15 L20 7 L20 33 L11 25 L5 25 Z');
      line('M26 14 Q32 20 26 26 M31 9 Q40 20 31 31', detail);
      break;
    case 'silent':
      line('M5 15 L11 15 L20 7 L20 33 L11 25 L5 25 Z');
      line('M26 16 L35 25 M35 16 L26 25', detail);
      break;
    case 'audio':
      line('M13 29 L13 9 L33 5 L33 25');
      line('M13 15 L33 11', detail);
      ring(9, 30, 4, detail);
      ring(29, 26, 4, detail);
      break;
    case 'wallet':
      box(5, 11, 30, 22, 4);
      line('M6 12 L26 5 L28 11');
      line('M35 18 L27 18 C21 18 21 26 27 26 L35 26', detail);
      break;
    case 'map':
      line('M5 9 L15 5 L25 9 L35 5 L35 31 L25 35 L15 31 L5 35 Z');
      line('M15 6 L15 30 M25 10 L25 34', detail);
      break;
    case 'shield':
      line('M20 4 L34 10 C34 23 31 30 20 36 C9 30 6 23 6 10 Z');
      line('M14 19 L18 23 L26 15', detail);
      break;
    case 'lock':
      box(7, 16, 26, 19, 4);
      line('M12 16 L12 12 C12 2 28 2 28 12 L28 16');
      line('M20 24 L20 29', detail);
      dot(20, 23, 2, detail);
      break;
    case 'document':
      line('M8 5 L24 5 L32 13 L32 35 L8 35 Z M24 5 L24 13 L32 13');
      line('M14 20 L26 20 M14 27 L23 27', detail);
      break;
    case 'categories':
      line('M20 5 L36 13 L20 21 L4 13 Z M4 27 L20 35 L36 27');
      line('M4 20 L20 28 L36 20', detail);
      break;
    case 'folder':
      line('M5 8 L16 8 L20 13 L35 13 L35 33 L5 33 Z');
      line('M11 20 L29 20', detail);
      break;
    case 'bank':
      line('M4 15 L20 5 L36 15 Z M5 34 L35 34 M8 30 L32 30');
      line('M11 19 L11 26 M20 19 L20 26 M29 19 L29 26', detail);
      break;
    case 'clock':
      ring(20, 20, 15);
      line('M20 11 L20 20 L26 24', detail);
      break;
    case 'team':
      ring(14, 13, 6);
      line('M4 33 C4 19 25 19 25 33 Z');
      line('M25 7 C33 7 33 19 25 19 M28 23 Q36 24 36 33 L31 33', detail);
      break;
    case 'online':
      line('M4 13 Q20 0 36 13 M9 20 Q20 10 31 20 M14 26 Q20 20 26 26');
      dot(20, 32, 2.5, detail);
      break;
    case 'offline':
      line('M4 13 Q8 9 11 9 M18 6 Q28 6 36 13 M9 20 Q13 16 17 16 M25 16 L31 20 M14 26 Q20 20 26 26');
      dot(20, 32, 2.5, detail);
      line('M6 4 L34 36', detail);
      break;
    case 'warning':
      line('M20 5 L36 34 L4 34 Z');
      line('M20 15 L20 22', detail);
      dot(20, 28, 1.7, detail);
      break;
    default:
      throw new RangeError('Unknown accent icon');
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="${size}" height="${size}"` +
    ` aria-hidden="true" focusable="false" fill="none" stroke-width="${weight}"` +
    ` stroke-linecap="round" stroke-linejoin="round">${parts.join('')}</svg>`;
}
