export type Words = Record<'title' | 'name' | 'nameHelp' | 'time' | 'am' | 'amDetail' | 'pm' | 'pmDetail' | 'terms' | 'accept' | 'send'
  | 'sent' | 'open' | 'ask' | 'said' | 'subject' | 'yes' | 'no' | 'gone' | 'required' | 'noName' | 'noTime' | 'noTerms', string>;
export type Errors = { name?: string; time?: string; terms?: string };
export const lang: string;
export const t: Words;
export function check(values: { name: string; time: string; terms: boolean }): Errors;
export function isFine(errors: Errors): boolean;
