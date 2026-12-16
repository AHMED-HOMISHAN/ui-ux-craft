/** True when a click on an open `<dialog>` landed outside its card. Its own padding is not outside. */
export function isBackdropClick(event: { target: EventTarget | null; currentTarget: EventTarget | null; clientX: number; clientY: number }): boolean;
