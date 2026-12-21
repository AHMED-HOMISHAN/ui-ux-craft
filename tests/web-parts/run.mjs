// Builds the same form with every framework from the parts in assets/, then puts each build through the same checks in
// Chrome: required marks, an empty submit, fixing, choosing, the message sheet, reduced motion, RTL, dark, axe.
//
//   cd tests/web-parts && npm install --no-save <the packages in README.md> && npm test [react vue …]
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, '../..');
const names = process.argv.slice(2).length ? process.argv.slice(2) : ['html', 'react', 'vue', 'svelte', 'angular', 'native'];
const axe = fs.readFileSync(path.join(here, 'node_modules/axe-core/axe.min.js'), 'utf8');
const words = (await (async () => {
  globalThis.location = { search: '' };
  globalThis.document = { documentElement: { dataset: {} } };
  return import('./demo.js');
})()).t;

/* Build -------------------------------------------------------------------- */
const run = (command, args, options = {}) => execFileSync(command, args, { cwd: here, stdio: ['ignore', 'pipe', 'pipe'], encoding: 'utf8', ...options });
for (const name of names) {
  const folder = path.join(here, name, name === 'angular' ? 'src/craft' : 'craft');
  fs.rmSync(folder, { recursive: true, force: true });
  const framework = name === 'native' ? 'react-native' : name;
  run('python3', [path.join(skill, 'scripts/add_parts.py'), framework, folder, ...(name === 'react' ? ['--tailwind'] : [])]);
  try {
    if (name === 'angular') run('npx', ['ng', 'build'], { cwd: path.join(here, 'angular') });
    else run('npx', ['vite', 'build', '--logLevel', 'warn'], { env: { ...process.env, DEMO: name } });
    console.log(`built   ${name}`);
  } catch (error) {
    console.error(`FAILED to build ${name}\n${error.stdout}\n${error.stderr}`);
    process.exit(1);
  }
}

/* Check -------------------------------------------------------------------- */
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = http.createServer((request, response) => {
  if (request.url === '/favicon.ico') return response.writeHead(204).end();
  let file = path.join(here, 'dist', new URL(request.url, 'http://x').pathname);
  if (file.endsWith('/')) file += 'index.html';
  if (!fs.existsSync(file)) return response.writeHead(404).end();
  response.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
  fs.createReadStream(file).pipe(response);
}).listen(0);
const browser = await chromium.launch({ channel: 'chrome' });
fs.mkdirSync(path.join(here, 'shots'), { recursive: true });
let failed = 0;

async function open(name, { theme = 'light', lang = 'en', reduced = false, width = 390 } = {}) {
  const page = await browser.newPage({ viewport: { width, height: 700 }, colorScheme: theme, reducedMotion: reduced ? 'reduce' : 'no-preference' });
  page.problems = [];
  page.on('pageerror', (error) => page.problems.push(String(error)));
  page.on('console', (message) => { if (['error', 'warning'].includes(message.type())) page.problems.push(message.text()); });
  // Every signal is recorded with the element it moved.
  await page.addInitScript(() => {
    window.signals = [];
    const animate = Element.prototype.animate;
    Element.prototype.animate = function record(frames, options) {
      window.signals.push({ kind: frames[0].boxShadow ? 'pulse' : 'shake', on: this.tagName });
      return animate.call(this, frames, options);
    };
  });
  await page.goto(`http://localhost:${server.address().port}/${name}/?lang=${lang}&theme=${theme}`);
  await page.getByRole('button').first().waitFor();
  return page;
}

for (const name of names) {
  const native = name === 'native';
  const results = [];
  const soon = async (test) => { // some frameworks draw on the next frame
    for (let tries = 0; tries < 20; tries += 1) { if (await test()) return true; await page.waitForTimeout(25); }
    return false;
  };
  const check = (what, ok, seen = '') => {
    results.push(ok);
    if (!ok) { failed += 1; console.log(`  FAIL  ${name}: ${what}  ${typeof seen === 'string' ? seen : JSON.stringify(seen)}`); }
  };
  const shot = (page, label) => page.screenshot({ path: path.join(here, `shots/${name}-${label}.png`) });

  let page = await open(name);
  const t = words;
  const send = () => page.getByRole('button', { name: t.send, exact: true }).click();
  const input = () => page.getByRole('textbox');
  const said = (text) => page.getByText(text).filter({ visible: true }).count();
  const status = async (text) => { // a dialog's close event arrives a moment after the dialog has gone
    await page.waitForFunction((wanted) => document.querySelector('[role=status]').textContent === wanted, text, { timeout: 1000 }).catch(() => {});
    return page.getByRole('status').textContent();
  };
  const marks = () => page.getByText('*', { exact: true }).filter({ visible: true }).count();

  if (name === 'react') { // the one built with Tailwind
    const look = await page.getByTestId('utility').evaluate((element) => { element.style.display = 'block'; const style = getComputedStyle(element); return [style.backgroundColor, style.color, style.borderRadius, style.opacity]; });
    check('Tailwind: the tokens are utilities', JSON.stringify(look) === '["rgb(225, 236, 247)","rgb(32, 85, 138)","16px","1"]', look);
    const size = await page.getByRole('status').evaluate((element) => getComputedStyle(element).fontSize);
    check('Tailwind: text sizes too', size === '13px', size);
    const margin = await page.getByRole('button', { name: t.open }).evaluate((element) => getComputedStyle(element).marginBottom);
    check('Tailwind: a utility wins over a part', margin === '4px', margin);
  }
  check('three required marks before anything', await marks() === 3, await marks());
  check('no error on a fresh form', await said(t.noName) + await said(t.noTime) + await said(t.noTerms) === 0);

  await send();
  await page.waitForTimeout(1100);
  check('a message on each of the three', await said(t.noName) === 1 && await said(t.noTime) === 1 && await said(t.noTerms) === 1);
  check('the first one has the focus', await input().evaluate((element) => element === document.activeElement));
  check('and is on the screen', await input().evaluate((element) => { const box = element.getBoundingClientRect(); return box.top > 0 && box.bottom < innerHeight; }));
  const line = await input().evaluate((element) => { const style = getComputedStyle(element); return { line: style.borderTopColor, ring: style.outlineStyle === 'none' ? '0px' : style.outlineWidth }; });
  check('its line is red, with nothing drawn over it', line.line === 'rgb(179, 38, 30)' && line.ring === '0px', line);
  if (native) {
    check('the name is read with what is wrong', (await input().getAttribute('aria-label')).includes(t.noName));
  } else {
    check('it is marked invalid, with its message attached', await input().evaluate((element, text) => element.getAttribute('aria-invalid') === 'true'
      && element.getAttribute('aria-describedby').split(' ').some((id) => document.getElementById(id)?.textContent.includes(text)), t.noName));
    check('one shake, on the input only', JSON.stringify(await page.evaluate(() => window.signals)) === '[{"kind":"shake","on":"INPUT"}]', await page.evaluate(() => window.signals));
  }
  await shot(page, 'rejected');
  if (!native) check('the message is right under the field, the help after it', await page.evaluate(() => {
    const top = (el) => el.getBoundingClientRect().top;
    const field = document.querySelector('.field.is-invalid');
    return top(field.querySelector('.field-error')) < top(field.querySelector('.field-help'));
  }));

  await input().fill('Sara');
  check('the red leaves as soon as it is fixed', await soon(async () => await said(t.noName) === 0) && await said(t.noTime) === 1);
  check('and so does the required mark', await soon(async () => await marks() === 2), await marks());

  await page.evaluate(() => { window.signals.length = 0; });
  await send();
  if (!native) {
    check('the red line around a group stays while it beats', await soon(() => page.evaluate(() => {
      const box = document.querySelector('.field.is-invalid .field-box');
      const beats = box.getAnimations().find((a) => a.constructor.name === 'Animation');
      return Boolean(beats) && beats.effect.getKeyframes().every((frame) => frame.boxShadow.includes('6.5px'));
    })));
  }
  await page.waitForTimeout(1100);
  if (!native) {
    check('the second submit goes to the next one, with a pulse', JSON.stringify(await page.evaluate(() => window.signals)) === '[{"kind":"pulse","on":"DIV"}]', await page.evaluate(() => window.signals));
    check('with the first option focused', await page.evaluate(() => document.activeElement?.type === 'radio'));
  }

  if (native) check('the pulse beats', await page.evaluate(() => [...document.querySelectorAll('div')].some((el) => { const s = getComputedStyle(el); return s.pointerEvents === 'none' && s.borderTopWidth !== '0px' && Number(s.opacity) > 0; })));
  const morning = page.getByRole('radio', { name: new RegExp(t.am) });
  await morning.click();
  const beating = () => page.evaluate((onNative) => (onNative
    ? [...document.querySelectorAll('div')].some((el) => { const s = getComputedStyle(el); return s.pointerEvents === 'none' && s.borderTopWidth !== '0px' && Number(s.opacity) > 0; })
    : document.getAnimations().some((a) => a.constructor.name === 'Animation')), native);
  check('the pulse stops with the answer', await (async () => { await page.waitForTimeout(80); return !(await beating()); })());
  check('the option is chosen', await morning.isChecked());
  check('its error is gone', await soon(async () => await said(t.noTime) === 0));
  const terms = page.getByRole('checkbox');
  await terms.focus();
  await page.keyboard.press('Space');
  check('the checkbox answers the keyboard', await terms.isChecked());
  await page.waitForTimeout(250);
  await shot(page, 'chosen');
  await send();
  check('a correct form is sent', await status(t.sent) === t.sent);

  if (!native) { // While it works, nothing sends it again: not Enter in a field, not the keyboard on the button
    const sends = () => page.evaluate(() => window.sends);
    await page.evaluate((label) => {
      window.sends = 0;
      const form = document.querySelector('main form');
      form.addEventListener('submit', () => { window.sends += 1; });
      window.button = [...form.querySelectorAll('button')].find((el) => el.textContent.trim() === label);
      window.button.setAttribute('aria-busy', 'true');
    }, t.send);
    for (let times = 0; times < 3; times += 1) await input().press('Enter');
    await page.evaluate(() => window.button.focus());
    await page.keyboard.press('Enter');
    await page.keyboard.press('Space');
    check('a form that is being sent is not sent again', await sends() === 0, await sends());
    // The guard is for the form being sent. A busy button of another kind still answers: "Stop" beside an upload
    const answered = await page.evaluate(() => {
      const heard = [];
      const add = (parent, html) => { const box = document.createElement('div'); box.innerHTML = html; parent.append(box); return box; };
      const outside = add(document.body, '<button type="button" aria-busy="true">Stop</button>');
      const inside = add(document.querySelector('main form'), '<button type="button" aria-busy="true">Stop</button>');
      const own = add(document.body, '<form><input name="q"><button aria-busy="true">Search</button></form>');
      outside.firstChild.addEventListener('click', () => heard.push('outside'));
      inside.firstChild.addEventListener('click', () => heard.push('inside'));
      own.firstChild.addEventListener('submit', (event) => { event.preventDefault(); heard.push('own form'); });
      outside.firstChild.click();
      inside.firstChild.click();
      own.querySelector('button').click();
      own.firstChild.requestSubmit();
      for (const box of [outside, inside, own]) box.remove();
      return heard.join(', ');
    });
    check('a busy button that sends nothing still answers', answered.startsWith('outside, inside'), answered);
    check("the project's own forms are left alone", answered.endsWith('own form, own form'), answered);
    await page.evaluate(() => window.button.removeAttribute('aria-busy'));
    await input().press('Enter');
    check('and Enter works again afterwards', await sends() === 1, await sends());
  }

  // The message sheet
  const opener = page.getByRole('button', { name: t.open, exact: true });
  const sheet = page.getByRole('dialog', { name: t.ask });
  await opener.click();
  await sheet.waitFor();
  await page.waitForTimeout(400);
  const box = await sheet.boundingBox();
  check('the sheet floats at the bottom', Math.abs(700 - (box.y + box.height) - 16) <= 1 && box.x >= 15, box);
  await shot(page, 'sheet');
  if (!native) {
    await page.mouse.click(box.x + 6, box.y + box.height / 2);
    check('its own padding does not close it', await sheet.isVisible());
  }
  await page.keyboard.press('Escape');
  await sheet.waitFor({ state: 'hidden' });
  check('Esc means nothing happened', await status(t.sent) === t.sent);
  if (!native) check('focus returns to its button', await opener.evaluate((element) => element === document.activeElement));
  await opener.click();
  await sheet.waitFor();
  await page.mouse.click(200, 40);
  await sheet.waitFor({ state: 'hidden' });
  check('the backdrop too, and it opens again', await status(t.sent) === t.sent);
  await opener.click();
  await sheet.waitFor();
  await page.waitForTimeout(350);
  await page.getByRole('button', { name: t.no, exact: true }).click();
  await sheet.waitFor({ state: 'hidden' });
  await opener.click();
  await sheet.waitFor();
  await page.waitForTimeout(350);
  await page.getByRole('button', { name: t.yes, exact: true }).click();
  await sheet.waitFor({ state: 'hidden' });
  check('the main button does it', await status(t.gone) === t.gone);
  check('nothing in the console', page.problems.length === 0, page.problems);
  await page.close();

  // Reduced motion: no signal, the rest stays
  page = await open(name, { reduced: true });
  await send();
  await page.waitForTimeout(400);
  check('reduced motion: no signal', await page.evaluate(() => window.signals.length) === 0);
  check('reduced motion: message and focus stay', await said(t.noName) === 1 && await input().evaluate((element) => element === document.activeElement));
  await page.close();

  if (!native) {
    // The first option can't be chosen: the focus goes to the first one that can
    page = await open(name, { reduced: true });
    await input().fill('Sara');
    await page.getByRole('radio').first().evaluate((radio) => { radio.disabled = true; });
    await send();
    await page.waitForTimeout(200);
    check('a disabled option is passed over', await page.evaluate(() => document.activeElement === document.querySelectorAll('[type=radio]')[1]));

    // On a long page the first error stops near the upper third, not in the middle or under the header
    const stop = await page.evaluate(async () => {
      const form = document.querySelector('main form');
      form.insertAdjacentHTML('beforebegin', '<div id="above" style="height: 1200px"></div>');
      form.insertAdjacentHTML('afterend', '<div id="below" style="height: 1200px"></div>');
      scrollTo(0, 0);
      form.requestSubmit();
      await new Promise((done) => { setTimeout(done, 300); });
      const at = document.querySelector('.field.is-invalid').getBoundingClientRect().top / innerHeight;
      document.querySelector('#above').remove();
      document.querySelector('#below').remove();
      scrollTo(0, 0);
      return at;
    });
    check('the first error stops near the upper third', stop > 0.15 && stop < 0.32, stop);

    // A long question at the largest text: the mark stays beside its last word
    const ring = await page.evaluate(() => { const box = document.querySelector('.field-box'); return box.getBoundingClientRect().top - box.closest('.field').querySelector('.field-label').getBoundingClientRect().bottom; });
    check('the red line is clear of the question above it', ring >= 9, ring);
    const mark = await page.evaluate(() => {
      document.documentElement.style.fontSize = '32px';
      const label = document.querySelector('legend.field-label');
      const req = label.querySelector('.req');
      const walker = document.createTreeWalker(label, NodeFilter.SHOW_TEXT);
      walker.nextNode().textContent = 'When should we come to look at the car and take it with us';
      const range = document.createRange();
      range.setStart(label, 0); range.setEndBefore(req);
      const words = [...range.getClientRects()].filter((r) => r.width > 1).at(-1);
      const at = req.getBoundingClientRect();
      return { apart: at.left - words.right, lines: Math.round(label.getBoundingClientRect().height / 47) };
    });
    check('the mark stays beside the last word', mark.lines > 1 && mark.apart >= 0 && mark.apart < 16, mark);
    await page.close();

    // Parts the form does not use: a phone with its code, short tiles, the bar at the thumb
    page = await open(name);
    const parts = await page.evaluate(() => {
      document.querySelector('main').insertAdjacentHTML('beforeend', `
        <div class="field is-invalid" id="p"><label class="field-label plain" for="tel">Mobile</label>
          <div class="phone"><span class="code">+00</span><input class="input" id="tel" inputmode="tel"></div><p class="field-error">Nine digits</p></div>
        <div class="field"><label class="field-label" for="much">How much?</label><div class="amount"><span class="code">$</span><input class="input" id="much" inputmode="decimal"></div></div>
        <dialog class="ask" id="pick"><div class="card"><label class="choice in-row"><input type="radio" name="y"><span class="name">One</span></label></div><label class="choice in-row"><input type="radio" name="y"><span class="name">Two</span></label></dialog>
        <div class="tiles times"><label class="choice press"><input type="radio" name="x"><span><span class="name">9:30</span></span></label>
          <label class="choice press"><input type="radio" name="x" disabled><span><span class="name">10:00</span><span class="detail">Booked</span></span></label></div>
        <div class="tiles" id="three">${'<label class="choice press"><input type="radio" name="z"><span class="name">A</span></label>'.repeat(3)}</div>
        <div style="height: 900px"></div><div class="action-bar" id="alone"><button class="btn press">Book</button></div><div class="action-bar" id="last"><span>3 to go</span><button class="btn press">Book</button></div>`);
      const look = (el) => { const s = getComputedStyle(el); return [s.borderTopColor, s.borderTopWidth, s.boxShadow, s.backgroundColor].join(' '); };
      const tel = document.querySelector('#tel');
      const bare = look(tel);
      const red = getComputedStyle(tel.parentElement).boxShadow;
      document.querySelector('#p').classList.remove('is-invalid');
      tel.focus({ preventScroll: true });
      scrollTo(0, 0);
      const bar = document.querySelector('#last').getBoundingClientRect();
      const right = (el) => el.getBoundingClientRect().right;
      const row = document.querySelector('#three');
      const gap = Math.abs(right(row) - right(row.lastElementChild));
      const alone = document.querySelector('#alone').clientWidth - document.querySelector('#alone .btn').offsetWidth;
      const button = document.querySelector('#last .btn');
      document.documentElement.style.setProperty('--radius-control', '3px');
      const corners = [button, tel.parentElement, document.querySelector('form .input'), row.lastElementChild].map((el) => getComputedStyle(el).borderTopLeftRadius);
      document.documentElement.style.removeProperty('--radius-control');
      const pick = document.querySelector('#pick');
      pick.showModal();
      const fill = (el) => getComputedStyle(el).backgroundColor;
      const sheet = {};
      for (const theme of ['light', 'dark']) {
        document.documentElement.dataset.theme = theme;
        for (const el of pick.querySelectorAll('.choice')) el.style.transition = 'none';
        sheet[theme] = [fill(pick), ...[...pick.querySelectorAll('.choice')].map(fill)];
      }
      document.documentElement.dataset.theme = 'light';
      pick.close();
      const much = document.querySelector('#much');
      const amount = { size: parseFloat(getComputedStyle(much).fontSize), look: look(much) };
      return { gap, alone, corners, sheet, amount, bare, focused: look(tel), red, ring: getComputedStyle(tel.parentElement).boxShadow, height: tel.parentElement.offsetHeight,
        times: [...document.querySelectorAll('.times .choice')].map((el) => el.offsetHeight), bar: [bar.bottom, bar.width] };
    });
    const nothing = (look) => look.includes(' 0px none rgba(0, 0, 0, 0)');
    check('phone: one box, the input inside draws none', nothing(parts.bare) && nothing(parts.focused) && parts.red.includes('179, 38, 30') && parts.ring.includes('32, 85, 138') && parts.height === 48, parts);
    check('amount: the same box, larger digits', parts.amount.size === 20 && nothing(parts.amount.look), parts.amount);
    check('a choice inside a sheet can be seen, in both modes', Object.values(parts.sheet).every(([sheet, inCard, bare]) => inCard !== sheet && bare !== sheet), parts.sheet);
    check('short tiles are as low as a button', parts.times[0] === 48 && parts.times[1] === 48, parts.times);
    check('three tiles fill their row', parts.gap < 1, parts.gap);
    check('a button alone fills the bar', parts.alone === 32, parts.alone);
    check('one token changes every corner', parts.corners.every((corner) => corner === '3px'), parts.corners);
    check('the action bar stays at the bottom', parts.bar[0] === 700 && parts.bar[1] === 390, parts.bar);
    await page.close();
  }

  // Light and dark, both directions, small phone, axe
  const other = (await browserWords());
  for (const [theme, lang, width] of [['light', 'en', 390], ['dark', 'en', 390], ['light', 'ar', 360], ['dark', 'ar', 360]]) {
    page = await open(name, { theme, lang, width, reduced: true });
    const w = lang === 'ar' ? other : t;
    await page.getByRole('button', { name: w.send, exact: true }).click();
    await page.waitForTimeout(400);
    await page.getByRole('radio', { name: new RegExp(w.pm) }).click({ force: true });
    await page.waitForTimeout(300);
    await shot(page, `${theme}-${lang}`);
    const label = `${theme} ${lang} ${width}`;
    check(`${label}: no sideways scroll`, await page.evaluate(() => document.documentElement.scrollWidth) <= width);
    await page.evaluate(axe);
    const audit = async () => (await page.evaluate(() => window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })))
      .violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target + ' ' + (n.any[0]?.message ?? '')).join(' | ')}`);
    let found = await audit();
    check(`${label}: axe, form`, found.length === 0, found);
    await page.getByRole('button', { name: w.open, exact: true }).click();
    await page.waitForTimeout(400);
    found = await audit();
    check(`${label}: axe, sheet`, found.length === 0, found);
    const calendar = await page.locator('svg').evaluateAll((icons, theme) => icons.some(svg => {
      const box = svg.getBoundingClientRect();
      if (box.width !== 64 || box.height !== 64) return false;
      const strokes = new Set(Array.from(svg.querySelectorAll('path, rect'), el => getComputedStyle(el).stroke));
      return strokes.has(theme === 'dark' ? 'rgb(145, 202, 255)' : 'rgb(33, 101, 168)');
    }), theme);
    check(`${label}: the cancellation icon uses the theme accent`, calendar);
    await shot(page, `${theme}-${lang}-sheet`);
    await page.close();
  }
  console.log(`${results.every(Boolean) ? 'passed ' : 'FAILED '} ${name}  ${results.filter(Boolean).length}/${results.length}`);
}
await browser.close();
server.close();
process.exit(failed ? 1 : 0);

async function browserWords() {
  globalThis.location = { search: '?lang=ar' };
  return (await import('./demo.js?ar')).t;
}
