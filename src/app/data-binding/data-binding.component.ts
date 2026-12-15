import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './data-binding.component.scss'
})
export class DataBindingComponent {
  name: string = 'Vijay learning Angular';
  topic: string = 'Data Binding ';
  imageUrl: string = 'https://angular.io/assets/images/logos/angular/angular.png';
  random = "";
  onSave($event: MouseEvent) {
    // $event is the DOM event object; use $event.type to show what fired.
    alert('Button clicked! Data saved successfully. Event: ' + $event.type);
  }

  onSelect($event: Event) {
    // Read the chosen value from the element that fired the event.
    const value = ($event.target as HTMLSelectElement).value;
    alert('You selected: ' + value);
  }
}
