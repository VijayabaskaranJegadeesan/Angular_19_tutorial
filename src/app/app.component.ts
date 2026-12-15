import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
    RouterLink,
    RouterLinkActive
    //DirectivesComponent,
    //StructuralDirectivesNgifVsIfComponent,
    //StructuralDirectivesNgforVsForComponent,
    //StructuralDirectivesNgSwitchVsSwitchComponent,
    //AttributeComponentComponent, SingnalComponentComponent,
    //LinkedSignalComponent, UserComponent
    ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Angular_22_tutorial';
}
