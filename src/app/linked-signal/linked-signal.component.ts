import { Component, linkedSignal, signal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-linked-signal',
  imports: [],
  templateUrl: './linked-signal.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './linked-signal.component.scss'
})
export class LinkedSignalComponent {
  quantitySignal = signal(1);
  price = 10;

  //Computed Signal - could npt be used to set value directly 
  // since WritableSignal is readonly, So we need to use linkedSignal
  /*total = computed(() => {
    return this.quantitySignal() * this.price;
  }) */
  //Linged Signal
   total = linkedSignal((() => {
    return this.quantitySignal() * this.price;
  }))
  
   /*total = linkedSignal(() => ({
      source: this.quantitySignal,
     computation: () => this.quantitySignal() * this.price
  })) */
  
  
  calculate() {
    this.quantitySignal.set(5)
  }

}
