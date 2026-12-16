// The drawn icon family (references/icons.md). Decoration: the words beside it carry the meaning.
import { drawnIcon } from './drawn-icons.js';

export function DrawnIcon({ name, size = 28, outline = false, face = true }: {
  name: string;
  size?: number;
  outline?: boolean;
  face?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ display: 'inline-grid', placeItems: 'center', flex: 'none' }}
      // The markup is built from the drawings in this project, never from user text. Lines get heavier in the browser when
      // the system asks for more contrast, which the server can't know: that difference is expected.
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: drawnIcon(name, { size, outline, face }) }}
    />
  );
}
