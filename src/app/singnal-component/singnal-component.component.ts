import { ChangeDetectionStrategy, Component, effect, signal } from '@angular/core';

@Component({
  selector: 'app-singnal-component',
  imports: [],
  templateUrl: './singnal-component.component.html',
  styleUrl: './singnal-component.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SingnalComponentComponent {
  normalCounter = 0;
  counter = signal(0);
  // counter: WritableSignal<number> = signal(0);
  
  constructor() {
    this.counter.set(5);
   // setTimeout(() => {
      //this.normalCounter = 50;
      this.counter.set(100);
      //console.log('normalCounter updated to', this.normalCounter);
     // console.log('signal counter updated to', this.counter());
    //}, 5000);

    effect(() => 
    console.log('The value of counter is :', this.counter()));
   }
  
  incrementNormalCounter() {
    this.counter.update(value => value + 1);
  }

}
