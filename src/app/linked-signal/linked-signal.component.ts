import { ChangeDetectionStrategy, Component, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signal',
  imports: [],
  templateUrl: './linked-signal.component.html',
  styleUrl: './linked-signal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LinkedSignalComponent {
  quantity = signal(1);
  price = 10;

  // computed() would derive the total too, but it is read-only:
  //   total = computed(() => this.quantity() * this.price);
  //   this.total.set(...)  -> error, computed signals cannot be set
  //
  // linkedSignal() is a derived value that is ALSO writable:
  //  - it recalculates whenever quantity changes, and
  //  - you can still override it with set() / update() (e.g. a discount),
  //    until quantity changes again and it recalculates.
  total = linkedSignal(() => this.quantity() * this.price);

  // Long form, same behavior. Useful when you need the previous value:
  // total = linkedSignal({
  //   source: this.quantity,
  //   computation: (quantity, previous) => quantity * this.price,
  // });

  increaseQuantity() {
    this.quantity.update(q => q + 1);
  }

  decreaseQuantity() {
    this.quantity.update(q => Math.max(1, q - 1));
  }

  // Writing to the linked signal directly: something computed() cannot do.
  applyDiscount() {
    this.total.update(t => t * 0.9);
  }

}
