// One option among several, selected the same way everywhere (references/surfaces.md §4). A real radio or checkbox is
// projected inside, so arrows, Space, forms, formControlName and screen readers work by themselves.
//
//   <label uiChoice label="Morning" detail="8 to 12"><input type="radio" name="time" value="am" …></label>
import { booleanAttribute, ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'label[uiChoice]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'choice press', '[class.in-row]': '!tile()' },
  template: `
    <ng-content select="input" />
    <ng-content />
    <span [class.grow]="!tile()">
      <span class="name">{{ label() }}</span>
      @if (detail()) { <span class="detail">{{ detail() }}</span> }
    </span>
  `,
})
export class ChoiceTile {
  readonly label = input.required<string>();
  readonly detail = input<string>();
  /** A tile in a grid instead of a row. */
  readonly tile = input(false, { transform: booleanAttribute });
}
