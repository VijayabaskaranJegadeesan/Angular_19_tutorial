import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy } from '@angular/core';
import { Observable, of } from 'rxjs';
import { CustomPipe } from "../custom.pipe";
  
@Component({
  selector: 'app-built-in-pipes',
  imports: [CommonModule, CustomPipe],
  templateUrl: './built-in-pipes.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './built-in-pipes.component.scss'
})
export class BuiltInPipesComponent {
  mobileNumber: any = '1234567890';
  angularPipes: string = 'use pipes to format data in angular templates';
  personData:any={ name: 'John Doe', age: 30, dob: new Date(1993, 4, 15) }
  currentDate: Date = new Date();
  //items = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

  items: Observable<string[]> = of(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']);

}
