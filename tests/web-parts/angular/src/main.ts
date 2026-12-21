import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { bootstrapApplication } from '@angular/platform-browser';
import { check, isFine, t, type Errors } from '../../demo.js';
import { ChoiceTile } from './craft/choice-tile';
import { AccentIcon } from './craft/accent-icon';
import { DrawnIcon } from './craft/drawn-icon';
import { UiControl, UiField } from './craft/field';
import { formAttention } from './craft/form-attention';
import { MessageSheet } from './craft/message-sheet';

@Component({
  selector: 'app-root',
  imports: [AccentIcon, ChoiceTile, DrawnIcon, MessageSheet, ReactiveFormsModule, UiControl, UiField],
  template: `
    <main>
      <h1>{{ t.title }}</h1>
      <form #form [formGroup]="booking" novalidate (ngSubmit)="submit(form)">
        <div class="space"></div>
        <ui-field [label]="t.name" required [help]="t.nameHelp" [error]="shown().name" [answered]="!now().name">
          <input uiControl class="input" formControlName="name">
        </ui-field>
        <ui-field group [label]="t.time" required [requiredWord]="t.required" [error]="shown().time" [answered]="!now().time">
          <label uiChoice [label]="t.am" [detail]="t.amDetail"><input type="radio" formControlName="time" value="am"><ui-icon name="sun" /></label>
          <label uiChoice [label]="t.pm" [detail]="t.pmDetail"><input type="radio" formControlName="time" value="pm"><ui-icon name="moon" /></label>
        </ui-field>
        <ui-field group [label]="t.terms" required [requiredWord]="t.required" [error]="shown().terms" [answered]="!now().terms">
          <label uiChoice [label]="t.accept"><input type="checkbox" formControlName="terms"></label>
        </ui-field>
        <div class="row">
          <button class="btn wide press">{{ t.send }}</button>
          <button type="button" class="btn danger press" (click)="asking.set(true)">{{ t.open }}</button>
          <p role="status">{{ status() }}</p>
        </div>
      </form>
      <ui-message-sheet [(open)]="asking" loses [heading]="t.ask" [subject]="t.subject" [confirm]="t.yes" [keep]="t.no" (confirmed)="cancelled()">
        <ui-accent-icon icon name="cancelled" size="64" />{{ t.said }}
      </ui-message-sheet>
    </main>
  `,
})
class App {
  protected readonly t = t;
  protected readonly booking = inject(NonNullableFormBuilder).group({ name: '', time: '', terms: false });
  private readonly changes = toSignal(this.booking.valueChanges);
  protected readonly rejected = signal<Errors>({});
  protected readonly now = computed(() => {
    this.changes(); // the form tells when; its raw value tells what
    return check(this.booking.getRawValue());
  });
  protected readonly shown = computed<Errors>(() => {
    const [old, now] = [this.rejected(), this.now()];
    return { name: old.name && now.name, time: old.time && now.time, terms: old.terms && now.terms };
  });
  protected readonly asking = signal(false);
  protected readonly status = signal('');
  private readonly attend = formAttention();

  protected submit(form: HTMLFormElement) {
    this.rejected.set(this.now());
    if (isFine(this.now())) this.status.set(t.sent);
    else this.attend(form);
  }

  protected cancelled() {
    this.asking.set(false);
    this.status.set(t.gone);
  }
}

void bootstrapApplication(App);
