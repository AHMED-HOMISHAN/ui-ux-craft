// Plays a small Lottie at one of the product's few important moments, without costing the rest of the app.
//
//   <span class="moment" data-size…>the still drawing, already visible</span>
//   prepareMoment('lottie/success_light.json');                     earlier, while the user is busy
//   playMoment(element, 'lottie/success_light.json');               once
//   playMoment(element, 'lottie/empty_light.json', { rounds: 3 });  loops three times, then rests
//
// - The still drawing is there from the first paint. The animation replaces it when it is ready, or never.
// - The player (about 45 KB zipped) is fetched on the first moment only, never with the page.
// - A moment that is not ready in time is skipped: a late celebration feels like a slow app.
// - Off screen it pauses. With reduced motion nothing is downloaded at all.
const PLAYER = new URL('lottie_light.min.js', import.meta.url).href;
const PATIENCE = 400;
const files = new Map();
const running = new WeakMap();
let player;

const prefersStill = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadPlayer(source) {
  player ??= new Promise((resolve, reject) => {
    const script = Object.assign(document.createElement('script'), { src: source, onload: () => resolve(window.lottie), onerror: reject });
    document.head.append(script);
  }).catch((error) => { player = undefined; throw error; });
  return player;
}

export function prepareMoment(url, source = PLAYER) {
  if (prefersStill()) return Promise.resolve(null);
  if (!files.has(url)) files.set(url, fetch(url).then((response) => (response.ok ? response.json() : Promise.reject(new Error(`${response.status} ${url}`)))));
  return Promise.all([loadPlayer(source), files.get(url)]).catch(() => { files.delete(url); return null; });
}

/** `peak` is a share of the length, 0 to 1: `onPeak` runs there once, for a haptic that lands with the picture. */
export async function playMoment(element, url, { rounds = 1, peak, onPeak, source } = {}) {
  stopMoment(element);
  const ticket = {};
  running.set(element, ticket);
  const late = new Promise((resolve) => { setTimeout(resolve, PATIENCE, null); });
  const ready = await Promise.race([prepareMoment(url, source), late]);
  if (!ready || running.get(element) !== ticket) return false;

  const [lottie, data] = ready;
  const stage = document.createElement('span');
  stage.style.cssText = 'position:absolute;inset:0';
  element.style.position = 'relative';
  const animation = lottie.loadAnimation({ container: stage, renderer: 'svg', loop: rounds > 1 ? rounds - 1 : rounds === Infinity, autoplay: false, animationData: structuredClone(data) });
  const still = [...element.children];
  for (const child of still) child.style.visibility = 'hidden';
  element.append(stage);

  const watcher = new IntersectionObserver(([entry]) => {
    if (!ticket.done) animation[entry.isIntersecting ? 'play' : 'pause']();
  });
  ticket.stop = () => {
    watcher.disconnect();
    animation.destroy();
    stage.remove();
    for (const child of still) child.style.visibility = '';
  };
  animation.addEventListener('complete', () => { ticket.done = true; watcher.disconnect(); });
  if (onPeak) {
    const check = () => {
      if (animation.currentFrame / animation.totalFrames < peak) return;
      animation.removeEventListener('enterFrame', check);
      onPeak();
    };
    animation.addEventListener('enterFrame', check);
  }
  watcher.observe(element);
  return true;
}

export function stopMoment(element) {
  running.get(element)?.stop?.();
  running.delete(element);
}
