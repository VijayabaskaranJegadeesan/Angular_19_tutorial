import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attribute-component',
  imports: [CommonModule, FormsModule],
  templateUrl: './attribute-component.component.html',
  styleUrls: ['./attribute-component.component.scss']
})
export class AttributeComponentComponent {
  textColor: string = 'text-success';
  isTextGreen: boolean = false;

  userClass: string = '';
  styleColor: string = 'orange';

  changeColor(color: string) {
    this.textColor = color;
  }
 
  updateTextColor(userClass: string) {
    this.userClass = userClass;
  }

  changeColorStyle(ngStyleColor: string) {
    this.styleColor = ngStyleColor;
  }

}
