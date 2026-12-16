/** True when a click on an open <dialog> landed outside its card. Its own padding is not outside. */
export function isBackdropClick(event) {
  if (event.target !== event.currentTarget) return false;
  const card = event.currentTarget.getBoundingClientRect();
  return event.clientX < card.left || event.clientX > card.right || event.clientY < card.top || event.clientY > card.bottom;
}
