export type AccentGlyph =
  | 'home' | 'discover' | 'booking' | 'favorite' | 'profile' | 'orders'
  | 'calendar' | 'library' | 'settings' | 'tasks' | 'dashboard' | 'album'
  | 'video' | 'palette' | 'office' | 'gift' | 'price' | 'bookmark'
  | 'budget' | 'leaf' | 'bulb' | 'coffee' | 'camera' | 'printer'
  | 'tools' | 'add' | 'bell' | 'muted' | 'reminder' | 'confirmed'
  | 'cancelled' | 'chat' | 'messages' | 'invitation' | 'addMember' | 'removeMember'
  | 'phone' | 'location' | 'support' | 'sound' | 'silent' | 'audio'
  | 'wallet' | 'map' | 'shield' | 'lock' | 'document' | 'categories'
  | 'folder' | 'bank' | 'clock' | 'team' | 'online' | 'offline'
  | 'warning';
export const accentGlyphs: readonly AccentGlyph[];
export const accentTabs: readonly AccentGlyph[];
export type AccentOptions = {
  size?: number;
  muted?: boolean;
  /** Omit for a two-tone icon. Pass a boolean only for names in accentTabs. */
  selected?: boolean;
  dark?: boolean;
  highContrast?: boolean;
};
export type AccentIconProps = AccentOptions & { name: AccentGlyph };
/** Decorative inline SVG from the built-in catalogue. Label its parent control. */
export function accentIcon(name: AccentGlyph, options?: AccentOptions): string;
