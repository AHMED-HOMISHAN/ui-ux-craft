import { drawnIcon } from '../drawn-icons.js';
import { showErrors, clearError } from '../field-attention.js';
import { playMoment, prepareMoment, stopMoment } from '../moment.js';
import { avatar, constellation, dust, map, mark, moon, moonAge, scene, sight, trails } from './art.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;
const set = (selector, text) => { for (const el of $$(selector)) el.textContent = text; };

/* Content ----------------------------------------------------------------- */
const nights = [7, 8, 14, 15].map((day) => new Date(Date.UTC(2027, 0, day, 18)));
const format = (date, options) => new Intl.DateTimeFormat('ar-u-nu-latn', { timeZone: 'UTC', ...options }).format(date);
const hijri = (date) => new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
const isMoonless = (date) => moonAge(date) < 0.06 || moonAge(date) > 0.94;
const monthDay = (date) => `${date.getUTCDate()} يناير`;

// The places. Every screen that names one, or its price, is written from this list, never from the page.
const sites = [
  { id: 'dunes', name: 'المخيم', place: 'المخيم', km: 85, drive: 'ساعة وربع', price: 180, tag: 'متاح 7 يناير', seed: 11 },
  { id: 'peaks', name: 'المرصد', place: 'المرصد', km: 140, drive: 'ساعتين', price: 240, tag: 'متاح 8 يناير', seed: 23 },
  { id: 'coast', name: 'الشاطئ', place: 'الشاطئ', km: 110, drive: 'ساعة ونصف', price: 210, tag: 'متاح 14 يناير', seed: 31 },
];
const siteOf = (id) => sites.find((each) => each.id === id) ?? sites[0];
const picture = (site) => scene(site.id, { seed: site.seed, arcs: false, camp: site.id === 'dunes' });

for (const el of $$('[data-icon]')) {
  el.innerHTML = drawnIcon(el.dataset.icon, { size: el.dataset.size, outline: 'outline' in el.dataset });
}
$('[data-mark]').innerHTML = mark();
$('[data-trails]').innerHTML = trails({ cx: 52, cy: 60, to: 250, step: 14, opacity: 0.34 });
$('[data-map]').innerHTML = map();
for (const el of $$('[data-figure]')) el.innerHTML = constellation(el.dataset.figure, { draw: true });

// Each card carries its place in the route, so the screen it opens can't show another one.
const card = (site) => `
  <button class="card site press" data-go="trip/${site.id}">
    <span class="pic">${picture(site)}<span class="pill tag">${site.tag}</span></span>
    <span class="in"><span>${site.name}</span>
      <span class="facts-line"><span class="small muted"><bdi>${site.km} كم</bdi></span><span class="price num">${site.price} <small>ريال</small></span></span></span>
  </button>`;
for (const list of $$('[data-sites]')) list.innerHTML = sites.map(card).join('');

const seen = [
  ['pleiades', 'الثريا', 'بالعين المجردة، أول الليل'],
  ['nebula', 'سديم الجبار', 'بالتلسكوب، بعد التاسعة'],
  ['galaxy', 'مجرة المرأة المسلسلة', 'بالمنظار، جهة الغرب'],
].map(([figure, name, how]) => `<li><span class="figure">${sight(figure)}</span><span class="grow"><span>${name}</span><br><span class="small muted">${how}</span></span></li>`).join('');
for (const list of $$('[data-seen]')) list.innerHTML = seen;

$('[data-nights]').innerHTML = nights.map((date, i) => `
  <label class="choice"><input type="radio" name="night" value="${i}" aria-describedby="night-error">
    ${moon(date)}<span class="name num">${date.getUTCDate()}</span>
    <span class="caption">${format(date, { weekday: 'long' })}</span><span class="caption muted">${isMoonless(date) ? 'بلا قمر' : 'نصف قمر'}</span></label>`).join('');

$('[data-avatar]').innerHTML = avatar();
$('[data-dust]').innerHTML = dust();
// Selected is the filled drawing, the others are its outline: the same grammar as the tab bar.
for (const el of $$('[data-both]')) el.innerHTML = drawnIcon(el.dataset.both, { size: 22 }) + drawnIcon(el.dataset.both, { size: 22, outline: true });

/* The place being looked at ------------------------------------------------- */
let site = sites[0];
function showSite() {
  set('[data-site-name]', site.name);
  set('[data-site-tag]', site.tag);
  set('[data-site-drive]', site.drive);
  set('[data-site-far]', site.km);
  set('[data-site-place]', site.place);
  set('[data-site-price]', site.price);
  const cover = $('[data-site-cover]');
  cover.querySelector(':scope > svg')?.remove();
  cover.insertAdjacentHTML('afterbegin', picture(site));
  for (const el of $$('[data-site-pic]')) el.innerHTML = picture(site);
}

/* Moving between screens --------------------------------------------------- */
// The one saved booking. Every screen that mentions it is written from here, never from the open form.
let booking = null;
let cancelled = null;
const file = (name) => `lottie/${name}_${root.dataset.theme}.json`;
const lastFocus = {}; // where each screen was left, so the way back lands there again
const needsBooking = ['ticket', 'upcoming'];
const withSite = ['trip', 'book'];

/** how: 'push' a new step, 'back' through the history, or 'load' the first screen. */
function go(route, how = 'push') {
  const [asked, wanted] = route.split('/');
  let id = document.getElementById(asked)?.classList.contains('view') ? asked : 'home';
  if (wanted) site = siteOf(wanted);
  // A ticket exists only while its booking does: back, forward, reload or a link after cancelling land on the trips.
  if (needsBooking.includes(id) && !booking) id = 'trips';
  const leaving = $('.view:not([hidden])');
  if (leaving && how !== 'load') lastFocus[leaving.id] = document.activeElement;
  // An offer and a booking never share one face.
  $('[data-offer]').hidden = Boolean(booking);
  $('[data-mine]').hidden = !booking;
  $('[data-notice-mine]').hidden = !booking;
  if (id !== 'trips') cancelled = null; // said once
  $('[data-none]').hidden = Boolean(cancelled);
  $('[data-gone]').hidden = !cancelled;
  if (id === 'trips' && booking) {
    id = 'upcoming';
    $('[data-ticket-title]').textContent = 'تذكرتك';
  }
  if (withSite.includes(id)) showSite();
  if (id === 'notices') { // read once, so the dot and its words go
    $('[data-bell] .dot')?.remove();
    $('[data-bell]').setAttribute('aria-label', 'الإشعارات');
  }
  for (const view of $$('.view')) view.hidden = view.id !== id;
  const tab = $(`[data-tab="${id === 'upcoming' ? 'trips' : id}"]`);
  $('.tabs').style.display = tab ? '' : 'none';
  for (const each of $$('[data-tab]')) each.removeAttribute('aria-current');
  tab?.setAttribute('aria-current', 'page');
  for (const el of $$('[data-moment]')) stopMoment(el);
  if (id === 'book') {
    prepareMoment(file('success')); // ready before it is needed
    $('[data-submit]').textContent = booking ? 'حفظ التغيير' : 'تأكيد الحجز';
    if (booking) fillFrom(booking); // a change that was not saved is gone
    refresh(); // the price is the place's
  }
  if (id === 'trips' && !cancelled) playMoment($('#trips .moment'), file('empty'), { rounds: 3 });
  const hash = withSite.includes(id) ? `${id}/${site.id}` : id;
  if (how === 'push') history.pushState({ id }, '', `#${hash}`);
  else if (hash !== route) history.replaceState({ id }, '', `#${hash}`); // the address says where we really are
  scrollTo(0, 0);
  if (how === 'load') return;
  // Focus follows the screen: back to where it was left, or to the new screen's title.
  const before = how === 'back' ? lastFocus[id] : null;
  if (before?.isConnected && before !== document.body && !before.closest('[hidden]')) before.focus();
  else {
    const heading = $(`#${id} h1`);
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
  }
}
addEventListener('popstate', () => go(location.hash.slice(1) || 'home', 'back'));

// A button outside this example still answers, in words, instead of doing nothing.
const note = $('[data-note]');
let noteTimer;
addEventListener('click', (event) => {
  const target = event.target.closest('[data-go]');
  if (target) go(target.dataset.go);
  if (event.target.closest('[data-later]')) {
    note.textContent = 'هذا الجزء ليس في المثال';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { note.textContent = ''; }, 2400);
  }
});

/* Appearance: a setting, so it lives in the account ------------------------- */
const deviceIsDark = matchMedia('(prefers-color-scheme: dark)');
const looks = $$('[data-look]');
let look = new URLSearchParams(location.search).get('theme') ?? 'device';
function showLook() {
  root.dataset.theme = look === 'device' ? (deviceIsDark.matches ? 'dark' : 'light') : look;
  for (const option of looks) {
    const isOn = option.dataset.look === look;
    option.setAttribute('aria-checked', String(isOn));
    option.tabIndex = isOn ? 0 : -1; // one stop for Tab; the arrows move inside
  }
}
for (const option of looks) option.addEventListener('click', () => { look = option.dataset.look; showLook(); });
// Arrows choose as they move, like native radio buttons; in RTL the left arrow goes to the next one.
$('.segments').addEventListener('keydown', (event) => {
  const at = looks.indexOf(event.target);
  if (at < 0) return;
  const isRtl = getComputedStyle(event.currentTarget).direction === 'rtl';
  const step = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: isRtl ? 1 : -1, ArrowRight: isRtl ? -1 : 1 }[event.key];
  const next = step ? (at + step + looks.length) % looks.length
    : event.key === 'Home' ? 0 : event.key === 'End' ? looks.length - 1 : -1;
  if (next < 0) return;
  event.preventDefault();
  look = looks[next].dataset.look;
  showLook();
  looks[next].focus();
});
deviceIsDark.addEventListener('change', showLook);
showLook();

/* Changing your mind -------------------------------------------------------- */
const question = $('.ask:not(#cost)');
$('[data-cancel]').addEventListener('click', () => {
  if (!booking) return; // nothing left to cancel
  question.returnValue = '';
  question.showModal();
});
for (const sheet of $$('.ask')) sheet.addEventListener('click', (event) => { // the backdrop: nothing changes
  const card = sheet.getBoundingClientRect();
  const isInside = event.clientY >= card.top && event.clientY <= card.bottom && event.clientX >= card.left && event.clientX <= card.right;
  if (event.target === sheet && !isInside) sheet.close();
});
$('[data-cost]').addEventListener('click', () => $('#cost').showModal());
question.addEventListener('close', () => {
  if (question.returnValue !== 'cancel' || !booking) return;
  cancelled = booking;
  booking = null;
  $('[data-gone-what]').textContent = `${siteOf(cancelled.site).name}، ${people(cancelled.guests)}`;
  $('[data-gone-when]').textContent = dayOf(cancelled);
  const phone = form.phone.value;
  form.reset();
  form.phone.value = phone; // known by now, so it isn't asked for again
  guests = 2;
  refresh();
  go('trips');
});
$('[data-copy]').addEventListener('click', async ({ currentTarget }) => {
  await navigator.clipboard.writeText($('[data-number]').textContent);
  currentTarget.textContent = 'نُسخ';
  setTimeout(() => { currentTarget.textContent = 'نسخ'; }, 1600);
});

/* Booking ------------------------------------------------------------------ */
const form = $('form');
const seats = 8;
let guests = 2;

// The same number in any digits or form: ٥٠١٢٣٤٥٦٧, ۵۰۱۲۳۴۵۶۷, 0501234567, +966 50 123 4567.
const toLatin = (text) => text.replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) % 16));
/** The local digits, or null when something other than digits, spaces, dashes or a leading + was typed. */
function localPhone(value) {
  const typed = toLatin(value).replace(/[\s\-().]/g, '');
  if (!/^\+?\d*$/.test(typed)) return null;
  return typed.replace(/^(\+|00)?966/, '').replace(/^0/, '');
}

function rules() {
  const data = new FormData(form);
  const errors = {};
  if (!data.get('night')) errors.night = 'اختر ليلة لنحجز مقاعدك';
  if (!data.get('stay')) errors.stay = 'اختر العودة أو المبيت';
  const phone = localPhone(form.phone.value);
  if (phone === null) errors.phone = 'اكتب أرقاماً فقط، مثل 5X XXX XXXX';
  else if (!/^5\d{8}$/.test(phone)) errors.phone = 'أدخل رقماً يبدأ بـ 5 من 9 أرقام';
  return errors;
}
const stayPrice = () => Number(new FormData(form).get('stay') ?? 0);
const total = () => guests * (site.price + stayPrice());
const people = (count) => (count === 1 ? 'شخص واحد' : count === 2 ? 'شخصان' : `${count} أشخاص`);

const dayOf = ({ night }) => `${format(nights[night], { weekday: 'long' })} ${monthDay(nights[night])}`;

/** Writes the saved booking into every screen that shows it. */
function showBooking() {
  const { night, stay, guests: count } = booking;
  const place = siteOf(booking.site);
  const nextDay = new Date(nights[night].getTime() + 86400000);
  set('[data-mine-site]', place.name);
  set('[data-mine-price]', place.price);
  for (const el of $$('[data-mine-pic]')) el.innerHTML = picture(place);
  for (const el of $$('[data-change]')) el.dataset.go = `book/${place.id}`; // a change starts from the booked place
  set('[data-mine-date]', dayOf(booking));
  set('[data-ticket-date]', `${dayOf(booking)} · ${hijri(nights[night])}`);
  set('[data-ticket-back]', stay ? `${format(nextDay, { weekday: 'long' })} 8:00 ص` : '11:30 م');
  set('[data-ticket-kind]', stay ? 'مع المبيت' : 'بدون مبيت');
  set('[data-ticket-people]', people(count));
  set('[data-cost-trip]', count * place.price);
  set('[data-cost-stay]', count * stay);
  set('[data-ticket-total]', count * (place.price + stay));
  $('[data-cost-row]').hidden = !stay;
}
function fillFrom({ night, stay, guests: count }) {
  $(`[name=night][value="${night}"]`).checked = true;
  $(`[name=stay][value="${stay}"]`).checked = true;
  guests = count;
  refresh();
}

function refresh() {
  $('#guests').textContent = guests;
  $('[data-step="-1"]').disabled = guests === 1;
  $('[data-step="1"]').disabled = guests === seats;
  set('[data-people]', people(guests));
  set('[data-total]', total());
  set('[data-sum-trip]', guests * site.price);
  set('[data-sum-stay]', guests * stayPrice());
  set('[data-made-of]', stayPrice() ? `رحلة ${guests * site.price} + مبيت ${guests * stayPrice()}` : `الرحلة، ${people(guests)}`);
  $('[data-sum-row]').hidden = !stayPrice();
  const errors = rules();
  for (const field of $$('.field', form)) field.classList.toggle('is-answered', !errors[(field.querySelector('.field-box') ?? field.querySelector('input')).id]);
  const picked = new FormData(form).get('night');
  const hint = $('[data-hint]');
  hint.hidden = picked === null;
  if (picked !== null) {
    hint.textContent = isMoonless(nights[picked]) ? 'لا قمر هذه الليلة: أفضل وقت للنجوم الخافتة' : 'نصف قمر: جميل للتصوير، والنجوم الخافتة أقل';
  }
}
for (const button of $$('[data-step]')) button.addEventListener('click', () => { guests += Number(button.dataset.step); refresh(); });

form.addEventListener('input', (event) => {
  refresh();
  const field = event.target.closest('.field');
  const id = (field.querySelector('.field-box') ?? event.target).id;
  if (!rules()[id]) clearError(field);
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!showErrors(form, rules())) return;
  $('[data-ticket-title]').textContent = booking ? 'تغيّر موعدك' : 'حُجزت ليلتك';
  booking = { site: site.id, night: Number(new FormData(form).get('night')), stay: stayPrice(), guests };
  showBooking();
  go('ticket');
  playMoment($('#ticket .moment'), file('success'), { peak: 0.33, onPeak: () => navigator.vibrate?.(15) });
});

refresh();
go(location.hash.slice(1) || 'home', 'load');
