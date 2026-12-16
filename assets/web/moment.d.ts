export function prepareMoment(url: string, source?: string): Promise<unknown>;
export function playMoment(
  element: HTMLElement,
  url: string,
  options?: { rounds?: number; peak?: number; onPeak?: () => void; source?: string },
): Promise<boolean>;
export function stopMoment(element: HTMLElement): void;
