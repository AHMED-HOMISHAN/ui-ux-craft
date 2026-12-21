// Exercise the shipped SVG renderer and keep its public names in sync with Flutter and TypeScript.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';

const read = file => readFileSync(new URL('../../assets/' + file, import.meta.url), 'utf8');
const source = read('web/accent-icons.js');
const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(source).toString('base64');
const { accentGlyphs, accentTabs, accentIcon } = await import(moduleUrl);
const dart = read('flutter/accent_icon.dart').split('enum AccentGlyph {')[1].split(';')[0];
const members = dart.split(',').map(item => item.trim());
const nameOf = item => item.split('(')[0];
const types = read('web/accent-icons.d.ts').split('export type AccentGlyph =')[1].split(';')[0];
assert.equal(new Set(accentGlyphs).size, 55);
assert.equal(new Set(accentTabs).size, 11);
assert.deepEqual(accentGlyphs, members.map(nameOf));
assert.deepEqual(accentTabs, members.filter(item => item.includes('isTab: true')).map(nameOf));
assert.deepEqual(accentGlyphs, Array.from(types.matchAll(/'(\w+)'/g), match => match[1]));
assert.throws(() => accentIcon('unknown'), RangeError);
assert.throws(() => accentIcon('album', { selected: false }), TypeError);
assert.throws(() => accentIcon('home', { selected: 'true' }), TypeError);
for (const size of [0, -1, NaN, Infinity, '24']) assert.throws(() => accentIcon('bell', { size }), RangeError);

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  const count = await page.evaluate(async url => {
    const { accentGlyphs, accentTabs, accentIcon } = await import(url);
    const host = document.body.appendChild(document.createElement('div'));
    let count = 0;
    for (const dark of [false, true]) {
      for (const name of accentGlyphs) {
        const cases = [{ size: 36 }, { size: 24, muted: true }, { highContrast: true }];
        if (accentTabs.includes(name)) cases.push({ selected: false }, { selected: true });
        for (const options of cases) {
          const check = (value, reason) => {
            if (!value) throw Error(name + ' ' + JSON.stringify({ dark, ...options }) + ' ' + reason);
          };
          host.innerHTML = accentIcon(name, { dark, ...options });
          const svg = host.firstElementChild;
          const size = options.size ?? (options.selected === undefined ? 28 : 24);
          check(svg.getAttribute('aria-hidden') === 'true' && svg.getAttribute('focusable') === 'false', 'decoration');
          check(svg.width.baseVal.value === size && svg.height.baseVal.value === size, 'size');
          const { x, y, width, height } = svg.getBBox();
          check(width >= 17 && height >= 17 && x >= 0 && y >= 0 && x + width <= 40 && y + height <= 40, 'bounds');
          const styles = Array.from(svg.children, el => getComputedStyle(el));
          const colours = new Set(styles.flatMap(s => [s.fill, s.stroke]).filter(c => c !== 'none'));
          check(!colours.has('rgb(0, 0, 0)'), 'missing paint');
          if (options.selected) {
            const active = dark ? 'rgb(145, 202, 255)' : 'rgb(23, 77, 130)';
            check(styles.some(s => s.fill === active), 'missing filled selection');
          } else {
            check(colours.size === (options.muted || options.selected === false ? 1 : 2), 'colour roles');
          }
          count++;
        }
      }
    }
    host.style.setProperty('--accent-icon-detail', '#007977');
    host.innerHTML = accentIcon('album');
    if (![...host.querySelectorAll('path, circle, rect')].some(p => getComputedStyle(p).stroke === 'rgb(0, 121, 119)')) {
      throw Error('Ignored the product accent');
    }
    return count;
  }, moduleUrl);
  console.log('passed  line icons  ' + count + ' render cases');
} finally {
  await browser.close();
}
