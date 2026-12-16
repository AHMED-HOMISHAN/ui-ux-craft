// The drawn icon family (references/icons.md). Decoration: the words beside it carry the meaning.
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, inject, input, numberAttribute } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';
import { drawnIcon } from './drawn-icons.js';

@Component({
  selector: 'ui-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true', '[innerHTML]': 'drawing()' },
  styles: ':host { display: inline-grid; place-items: center; flex: none; }',
  template: '',
})
export class DrawnIcon {
  readonly name = input.required<string>();
  readonly size = input(28, { transform: numberAttribute });
  readonly outline = input(false, { transform: booleanAttribute });
  readonly face = input(true, { transform: booleanAttribute });

  private readonly sanitizer = inject(DomSanitizer);
  // Built from the drawings in this project, never from user text. Angular's sanitizer would strip the <svg>.
  protected readonly drawing = computed(() =>
    this.sanitizer.bypassSecurityTrustHtml(
      drawnIcon(this.name(), { size: this.size(), outline: this.outline(), face: this.face() }),
    ),
  );
}
