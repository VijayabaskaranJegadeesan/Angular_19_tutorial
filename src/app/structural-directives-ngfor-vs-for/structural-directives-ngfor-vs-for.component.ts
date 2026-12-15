import { Component, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-structural-directives-ngfor-vs-for',
  imports: [],
  templateUrl: './structural-directives-ngfor-vs-for.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './structural-directives-ngfor-vs-for.component.scss'
})
export class StructuralDirectivesNgforVsForComponent {
  employees: any[] = [
    { id: 1, name: 'John Doe', email: 'john.doe@example.com', position: 'Developer' , dept: 'IT'},
    { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com', position: 'Designer', dept: 'IT' },
    { id: 3, name: 'Mike Johnson', email: 'mike.johnson@example.com', position: 'Manager', dept: 'HR'}
  ];

  companyList: string[] = ['Google', 'Apple', 'Microsoft', 'Amazon', 'Facebook'];

}
