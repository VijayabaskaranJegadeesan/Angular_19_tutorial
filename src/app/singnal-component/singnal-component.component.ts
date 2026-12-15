import { ChangeDetectionStrategy, Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-singnal-component',
  imports: [],
  templateUrl: './singnal-component.component.html',
  styleUrl: './singnal-component.component.scss',
  // OnPush works well with signals: the view refreshes whenever a signal it reads changes.
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SingnalComponentComponent {
  // 1. signal(): a writable value. Read it by calling it: counter()
  counter = signal(0);
  // Same thing with an explicit type:
  // counter: WritableSignal<number> = signal(0);

  // 2. computed(): a read-only value derived from other signals.
  //    It recalculates automatically when counter changes, and cannot be set directly.
  doubleCounter = computed(() => this.counter() * 2);
  isEven = computed(() => this.counter() % 2 === 0);

  constructor() {
    // 3. effect(): runs a side effect (here a console log) whenever a signal it reads changes.
    effect(() => console.log('The value of counter is :', this.counter()));
  }

  // update(): set a new value based on the current one
  increment() {
    this.counter.update(value => value + 1);
  }

  decrement() {
    this.counter.update(value => value - 1);
  }

  // set(): replace the value outright
  reset() {
    this.counter.set(0);
  }

}
