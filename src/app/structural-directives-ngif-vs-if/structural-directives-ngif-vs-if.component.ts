import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-structural-directives-ngif-vs-if',
  imports: [FormsModule],
  templateUrl: './structural-directives-ngif-vs-if.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './structural-directives-ngif-vs-if.component.scss'
})
export class StructuralDirectivesNgifVsIfComponent {
  isChecked: boolean = false;
  isInputBox: boolean = true;
  input1: string = '';
  input2: string = '';

 toggleCheckbox() {
   this.isChecked = !this.isChecked;
 }

  showField() {
    return this.isInputBox = true;
  }
 
  hideField() {
      return  this.isInputBox = false;
  } 

}