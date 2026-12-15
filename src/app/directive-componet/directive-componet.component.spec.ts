import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DirectiveComponetComponent } from './directive-componet.component';

describe('DirectiveComponetComponent', () => {
  let component: DirectiveComponetComponent;
  let fixture: ComponentFixture<DirectiveComponetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DirectiveComponetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DirectiveComponetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
