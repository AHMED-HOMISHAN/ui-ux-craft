// A question, warning or outcome, rising from the bottom (references/components.md §4). A native <dialog>: the page
// behind is inert, focus goes in and comes back, and Esc works.
//
//   <ui-message-sheet [(open)]="asking" loses heading="Cancel this booking?" subject="Friday 8 January, 2 people"
//     confirm="Cancel booking" keep="Keep it" (confirmed)="cancelBooking()">You won't be charged.</ui-message-sheet>
import { booleanAttribute, ChangeDetectionStrategy, Component, type ElementRef, effect, input, model, output, viewChild } from '@angular/core';
import { isBackdropClick } from './sheet.js';

let count = 0;

@Component({
  selector: 'ui-message-sheet',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <dialog
      #sheet
      class="ask"
      [class.calm]="!loses()"
      [attr.aria-labelledby]="id + '-title'"
      [attr.aria-describedby]="id + '-said'"
      (cancel)="leaving($event)"
      (close)="open.set(false)"
      (click)="pressed($event)"
    >
      <ng-content select="[icon]" />
      <h2 class="title" [id]="id + '-title'">{{ heading() }}</h2>
      <div class="said" [id]="id + '-said'"><ng-content /></div>
      @if (subject()) { <p class="which">{{ subject() }}</p> }
      <div class="answers">
        @if (keep()) { <button type="button" class="btn plain press" [disabled]="busy()" (click)="open.set(false)">{{ keep() }}</button> }
        <button type="button" class="btn press" [class.stop]="loses()" [attr.aria-busy]="busy() || null" (click)="agreed()">
          {{ confirm() }}
        </button>
      </div>
    </dialog>
  `,
})
export class MessageSheet {
  /** Esc, the backdrop and the quiet button set it to false: nothing happened. */
  readonly open = model.required<boolean>();
  /** Not "title": that attribute would put a tooltip on the whole element. */
  readonly heading = input.required<string>();
  readonly confirm = input.required<string>();
  readonly keep = input<string>();
  /** Names the one thing among several that is about to change. */
  readonly subject = input<string>();
  /** Something is lost: the title and the main button take the danger colour. */
  readonly loses = input(false, { transform: booleanAttribute });
  readonly busy = input(false, { transform: booleanAttribute });
  readonly confirmed = output<void>();

  protected readonly id = `ui-sheet-${count++}`;
  private readonly sheet = viewChild.required<ElementRef<HTMLDialogElement>>('sheet');

  constructor() {
    effect(() => {
      const element = this.sheet().nativeElement;
      if (this.open() && !element.open) element.showModal();
      if (!this.open() && element.open) element.close();
    });
  }

  // Methods, not expressions in the template: a handler that evaluates to false makes Angular cancel the event.
  protected leaving(event: Event): void {
    if (this.busy()) event.preventDefault();
  }

  protected pressed(event: MouseEvent): void {
    if (!this.busy() && isBackdropClick(event)) this.open.set(false);
  }

  protected agreed(): void {
    if (!this.busy()) this.confirmed.emit();
  }
}
