import { AfterContentChecked, AfterContentInit, AfterViewChecked, AfterViewInit, Component, DoCheck, OnChanges, OnDestroy, OnInit, SimpleChanges, ChangeDetectionStrategy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from "@angular/router";

@Component({
  selector: 'app-user',
  imports: [FormsModule],
  templateUrl: './user.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './user.component.scss'
})
export class UserComponent implements OnChanges, OnInit, DoCheck, AfterContentInit,
  AfterContentChecked, AfterViewInit, AfterViewChecked, OnDestroy{
  userName: string = '';
  password: string = '';

  constructor(private router: Router) { 
  console.log("Constructor called");

  }
  
  ngOnChanges(changes: SimpleChanges): void {
    //use for component input property changes
    //Note: this component has no @Input() properties, so Angular never calls this hook here.
    console.log("1. ngOnchanges called");
  }

    ngOnInit(): void {
    //use for component initialization and API calls 
    console.log("2. ngOnInit called");
  }

  ngDoCheck(): void {
    // use for every change detection 
    //throw new Error('Method not implemented.');
    console.log("3. ngDoCheck called");
  }


  ngAfterContentInit(): void {
    //throw new Error('Method not implemented.');
    console.log("4. ngAfterContentInit called");
  }

      ngAfterContentChecked(): void {
        //throw new Error('Method not implemented.');
        console.log ("5. ngAfterContentChecked called");
      }
  
  ngAfterViewChecked(): void {
    //throw new Error('Method not implemented.');
    console .log("7. ngAfterViewChecked called");

  }
  ngAfterViewInit(): void {
    //throw new Error('Method not implemented.');
    console.log("6. ngAfterViewInit called");
  }

    ngOnDestroy(): void {
    //destroy
      //throw new Error('Method not implemented.');
      console.log("8. ngOnDestroy called");
  
  }


  loginData() {
    // alert(`User Name: ${this.userName}\nPassword: ${this.password}`);
    //verify login credentials (this is just a simple example)
    //this.router.navigateByUrl('/structural-directives-ngif-vs-if');
    this.router.navigate(['data-binding']);
  }

}
