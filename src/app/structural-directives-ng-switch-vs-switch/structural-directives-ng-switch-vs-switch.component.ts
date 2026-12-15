import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-structural-directives-ng-switch-vs-switch',
  imports: [],
  templateUrl: './structural-directives-ng-switch-vs-switch.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './structural-directives-ng-switch-vs-switch.component.scss'
})
export class StructuralDirectivesNgSwitchVsSwitchComponent {

  grade: number = 0;

  setGrade(value: number) {
    this.grade = value;
  }

}
