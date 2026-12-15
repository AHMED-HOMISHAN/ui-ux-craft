import { drawnIcon } from '../drawn-icons.js';
import { showErrors, clearError } from '../field-attention.js';
import { playMoment, prepareMoment, stopMoment } from '../moment.js';
import { avatar, constellation, dust, map, mark, moon, moonAge, scene, sight, trails } from './art.js';

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const root = document.documentElement;

/* Content ----------------------------------------------------------------- */
const nights = [7, 8, 14, 15].map((day) => new Date(Date.UTC(2027, 0, day, 18)));
const format = (date, options) => new Intl.DateTimeFormat('ar-u-nu-latn', { timeZone: 'UTC', ...options }).format(date);
const hijri = (date) => new Intl.DateTimeFormat('ar-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' }).format(date);
const isMoonless = (date) => moonAge(date) < 0.06 || moonAge(date) > 0.94;
const monthDay = (date) => `${date.getUTCDate()} يناير`;

for (const el of $$('[data-icon]')) {
  el.innerHTML = drawnIcon(el.dataset.icon, { size: el.dataset.size, outline: 'outline' in el.dataset });
}
$('[data-mark]').innerHTML = mark();
$('[data-trails]').innerHTML = trails({ cx: 52, cy: 60, to: 250, step: 14, opacity: 0.34 });
for (const el of $$('[data-scene]')) {
  el.innerHTML = scene(el.dataset.scene, { seed: Number(el.dataset.seed ?? 11), arcs: false });
  if (el.parentElement.matches('.cover')) el.replaceWith(...el.childNodes);
}
$('[data-map]').innerHTML = map();
for (const el of $$('[data-figure]')) el.innerHTML = constellation(el.dataset.figure, { draw: true });

$('[data-sites]').innerHTML = [
  ['dunes', 'مخيم الكثبان', '85 كم', 180, 'متاح 7 يناير', 11],
  ['peaks', 'مرصد القمة', '140 كم', 240, 'متاح 8 يناير', 23],
  ['coast', 'شاطئ الهدوء', '110 كم', 210, 'متاح 14 يناير', 31],
].map(([kind, name, far, price, tag, seed]) => `
  <button class="card site press" data-go="trip">
    <span class="pic">${scene(kind, { seed, arcs: false, camp: kind === 'dunes' })}<span class="pill tag">${tag}</span></span>
    <span class="in"><span>${name}</span>
      <span class="facts-line"><span class="small muted"><bdi>${far}</bdi></span><span class="price num">${price} <small>ريال</small></span></span></span>
  </button>`).join('');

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

/* Moving between screens --------------------------------------------------- */
// The one saved booking. Every screen that mentions it is written from here, never from the open form.
let booking = null;
let cancelled = null;
const file = (name) => `lottie/${name}_${root.dataset.theme}.json`;

function go(id, remember = true) {
  // An offer and a booking never share one face.
  $('[data-offer]').hidden = Boolean(booking);
  $('[data-mine]').hidden = !booking;
  if (id !== 'trips') cancelled = null; // said once
  $('[data-none]').hidden = Boolean(cancelled);
  $('[data-gone]').hidden = !cancelled;
  if (id === 'trips' && booking) {
    id = 'upcoming';
    $('[data-ticket-title]').textContent = 'تذكرتك';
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
  }
  if (id === 'trips' && !cancelled) playMoment($('#trips .moment'), file('empty'), { rounds: 3 });
  if (remember) history.pushState({ id }, '', `#${id}`);
  scrollTo(0, 0);
}
addEventListener('popstate', () => go(location.hash.slice(1) || 'home', false));
addEventListener('click', (event) => {
  const target = event.target.closest('[data-go]');
  if (target) go(target.dataset.go);
});

/* Appearance: a setting, so it lives in the account ------------------------- */
const deviceIsDark = matchMedia('(prefers-color-scheme: dark)');
let look = new URLSearchParams(location.search).get('theme') ?? 'device';
function showLook() {
  root.dataset.theme = look === 'device' ? (deviceIsDark.matches ? 'dark' : 'light') : look;
  for (const option of $$('[data-look]')) option.setAttribute('aria-checked', String(option.dataset.look === look));
}
for (const option of $$('[data-look]')) option.addEventListener('click', () => { look = option.dataset.look; showLook(); });
deviceIsDark.addEventListener('change', showLook);
showLook();

/* Changing your mind -------------------------------------------------------- */
const question = $('.ask:not(#cost)');
$('[data-cancel]').addEventListener('click', () => { question.returnValue = ''; question.showModal(); });
for (const sheet of $$('.ask')) sheet.addEventListener('click', (event) => { // the backdrop: nothing changes
  const card = sheet.getBoundingClientRect();
  const isInside = event.clientY >= card.top && event.clientY <= card.bottom && event.clientX >= card.left && event.clientX <= card.right;
  if (event.target === sheet && !isInside) sheet.close();
});
$('[data-cost]').addEventListener('click', () => $('#cost').showModal());
question.addEventListener('close', () => {
  if (question.returnValue !== 'cancel') return;
  cancelled = booking;
  booking = null;
  $('[data-gone-what]').textContent = `مخيم الكثبان، ${people(cancelled.guests)}`;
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

function rules() {
  const data = new FormData(form);
  const errors = {};
  if (!data.get('night')) errors.night = 'اختر ليلة لنحجز مقاعدك';
  if (!data.get('stay')) errors.stay = 'اختر العودة أو المبيت';
  if (!/^5\d{8}$/.test(form.phone.value.replace(/\D/g, '').replace(/^0/, ''))) errors.phone = 'أدخل رقماً يبدأ بـ 5 من 9 أرقام';
  return errors;
}
const tripPrice = 180;
const stayPrice = () => Number(new FormData(form).get('stay') ?? 0);
const total = () => guests * (tripPrice + stayPrice());
const people = (count) => (count === 1 ? 'شخص واحد' : count === 2 ? 'شخصان' : `${count} أشخاص`);
const set = (selector, text) => { for (const el of $$(selector)) el.textContent = text; };

const dayOf = ({ night }) => `${format(nights[night], { weekday: 'long' })} ${monthDay(nights[night])}`;

/** Writes the saved booking into every screen that shows it. */
function showBooking() {
  const { night, stay, guests: count } = booking;
  const nextDay = new Date(nights[night].getTime() + 86400000);
  set('[data-mine-date]', dayOf(booking));
  set('[data-ticket-date]', `${dayOf(booking)} · ${hijri(nights[night])}`);
  set('[data-ticket-back]', stay ? `${format(nextDay, { weekday: 'long' })} 8:00 ص` : '11:30 م');
  set('[data-ticket-kind]', stay ? 'مع المبيت' : 'بدون مبيت');
  set('[data-ticket-people]', people(count));
  set('[data-cost-trip]', count * tripPrice);
  set('[data-cost-stay]', count * stay);
  set('[data-ticket-total]', count * (tripPrice + stay));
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
  set('[data-sum-trip]', guests * tripPrice);
  set('[data-sum-stay]', guests * stayPrice());
  set('[data-made-of]', stayPrice() ? `رحلة ${guests * tripPrice} + مبيت ${guests * stayPrice()}` : `الرحلة، ${people(guests)}`);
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
  booking = { night: Number(new FormData(form).get('night')), stay: stayPrice(), guests };
  showBooking();
  go('ticket');
  playMoment($('#ticket .moment'), file('success'), { peak: 0.33, onPeak: () => navigator.vibrate?.(15) });
});

refresh();
go(location.hash.slice(1) || 'home', false);
