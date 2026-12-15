import { Component } from '@angular/core';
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
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Angular_19_tutorial';
}
