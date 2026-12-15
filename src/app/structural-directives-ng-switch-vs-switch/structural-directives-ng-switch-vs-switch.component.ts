import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-structural-directives-ng-switch-vs-switch',
  imports: [CommonModule],
  templateUrl: './structural-directives-ng-switch-vs-switch.component.html',
  styleUrl: './structural-directives-ng-switch-vs-switch.component.scss'
})
export class StructuralDirectivesNgSwitchVsSwitchComponent {

  grade: number = 0;

  setGrade(value: number) {
    this.grade = value;
  }

}
