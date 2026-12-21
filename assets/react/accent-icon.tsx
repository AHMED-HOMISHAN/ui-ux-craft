import { accentIcon, type AccentIconProps } from './accent-icons.js';

// The renderer accepts only built-in shapes. The parent supplies the accessible name.
export function AccentIcon({ name, ...options }: AccentIconProps) {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-grid', placeItems: 'center', flex: 'none' }}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: accentIcon(name, options) }}
    />
  );
}
