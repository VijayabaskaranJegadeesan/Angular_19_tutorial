import { Routes } from '@angular/router';
import { AttributeComponentComponent } from './attribute-component/attribute-component.component';
import { BuiltInPipesComponent } from './built-in-pipes/built-in-pipes.component';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { LinkedSignalComponent } from './linked-signal/linked-signal.component';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { SingnalComponentComponent } from './singnal-component/singnal-component.component';
import { StructuralDirectivesNgSwitchVsSwitchComponent } from './structural-directives-ng-switch-vs-switch/structural-directives-ng-switch-vs-switch.component';
import { StructuralDirectivesNgforVsForComponent } from './structural-directives-ngfor-vs-for/structural-directives-ngfor-vs-for.component';
import { StructuralDirectivesNgifVsIfComponent } from './structural-directives-ngif-vs-if/structural-directives-ngif-vs-if.component';
import { UserComponent } from './user/user.component';
    
export const routes: Routes = [
    // {path:'', component:UserComponent},
    {path: '', redirectTo: 'user', pathMatch: 'full' },
    { path: 'user', component: UserComponent },
    { path: 'data-binding', component: DataBindingComponent },
    { path: 'attribute-component', component: AttributeComponentComponent },
    { path: 'structural-directive-ngIf', component: StructuralDirectivesNgifVsIfComponent },
    { path: 'structural-directive-ngFor', component: StructuralDirectivesNgforVsForComponent },
    {path: 'structural-directive-ngSwitch', component: StructuralDirectivesNgSwitchVsSwitchComponent},
    {path: 'signal-component', component: SingnalComponentComponent},
    { path: 'linked-signal', component: LinkedSignalComponent },
    {path: 'built-in-pipes', component: BuiltInPipesComponent},
    {path: '**', component: PageNotFoundComponent }


];
