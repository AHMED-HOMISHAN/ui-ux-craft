// One field or one group of options: label, required mark, help, error, and the links a screen reader needs.
//
//   <ui-field label="Mobile" required [error]="errors().phone" [answered]="!phoneRule(phone())">
//     <input uiControl class="input" …>
//   </ui-field>
//   <ui-field group label="When?" required [error]="errors().time" [answered]="!!time()">…choices…</ui-field>
//
// The rule and its sentence come from the logic layer; this file only shows them (references/validation.md).
import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, Directive, inject, input } from '@angular/core';

let count = 0;

@Component({
  selector: 'ui-field',
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: ':host { display: block; }',
  template: `
    <ng-template #words>
      <p class="field-error" [id]="id + '-error'" [hidden]="!error()">{{ error() }}</p>
      @if (help()) { <p class="field-help" [id]="id + '-help'">{{ help() }}</p> }
    </ng-template>
    <ng-template #content><ng-content /></ng-template>

    @if (group()) {
      <fieldset class="field" data-signal="pulse" [class.is-invalid]="error()" [class.is-answered]="answered()" [attr.aria-describedby]="describedBy()">
        <legend class="field-label">
          {{ label() }} @if (required()) { <span class="req" role="img" [attr.aria-label]="requiredWord()">{{ mark() }}</span> }
        </legend>
        <div class="field-box" [id]="id"><ng-container [ngTemplateOutlet]="content" /></div>
        <ng-container [ngTemplateOutlet]="words" />
      </fieldset>
    } @else {
      <div class="field" [attr.data-signal]="signal()" [class.is-invalid]="error()" [class.is-answered]="answered()">
        <label class="field-label" [class.plain]="!question()" [attr.for]="id">
          {{ label() }} @if (required()) { <span class="req" aria-hidden="true">{{ mark() }}</span> }
        </label>
        <ng-container [ngTemplateOutlet]="content" />
        <ng-container [ngTemplateOutlet]="words" />
      </div>
    }
  `,
})
export class UiField {
  readonly label = input.required<string>();
  /** A set of options instead of one control: a fieldset, with the red line around all of them. */
  readonly group = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  /** The sentence that says how to fix it. Nothing means the field is fine. */
  readonly error = input<string | undefined>();
  /** The rule passes: the required mark has done its work and leaves. */
  readonly answered = input(false, { transform: booleanAttribute });
  readonly help = input<string>();
  /** One style in a form: `*`, or the word. */
  readonly mark = input('*');
  /** Read aloud for a group, which has no aria-required of its own. Translate it. */
  readonly requiredWord = input('Required');
  readonly signal = input<'shake' | 'pulse'>('shake');
  /** The label of one control is a question that heads this part of the form, like a group's: "How much?" */
  readonly question = input(false, { transform: booleanAttribute });

  readonly id = `ui-field-${count++}`;
  readonly describedBy = computed(
    () => [this.help() && `${this.id}-help`, this.error() && `${this.id}-error`].filter(Boolean).join(' ') || null,
  );
}

/** Ties the control inside a <ui-field> to its label, its error and its state. */
@Directive({
  selector: '[uiControl]',
  host: {
    '[id]': 'field.id',
    '[attr.aria-required]': 'field.required() || null',
    '[attr.aria-invalid]': 'field.error() ? true : null',
    '[attr.aria-describedby]': 'field.describedBy()',
  },
})
export class UiControl {
  readonly field = inject(UiField);
}
