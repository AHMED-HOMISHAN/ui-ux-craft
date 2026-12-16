export const drawings: Record<string, string[]>;
/** An `<svg>` as a string, built only from the drawings in this file: safe to insert as HTML. */
export function drawnIcon(name: string, options?: { size?: number; outline?: boolean; face?: boolean }): string;
