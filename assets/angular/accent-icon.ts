import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { accentIcon, type AccentGlyph } from './accent-icons.js';

@Component({
  selector: 'ui-accent-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[innerHTML]': 'drawing()' },
  styles: ':host { display: inline-grid; place-items: center; flex: none; }',
  template: '',
})
export class AccentIcon {
  readonly name = input.required<AccentGlyph>();
  readonly size = input<number, unknown>(undefined, { transform: numberAttribute });
  readonly muted = input(false, { transform: booleanAttribute });
  readonly selected = input<boolean>();
  readonly dark = input<boolean>();
  readonly highContrast = input<boolean>();

  private readonly sanitizer = inject(DomSanitizer);
  // Only the fixed paths from accentIcon enter this SVG. No user markup is accepted.
  protected readonly drawing = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(accentIcon(this.name(), {
      size: this.size(), muted: this.muted(), selected: this.selected(),
      dark: this.dark(), highContrast: this.highContrast(),
    })),
  );
}
