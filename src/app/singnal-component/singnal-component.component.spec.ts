import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SingnalComponentComponent } from './singnal-component.component';

describe('SingnalComponentComponent', () => {
  let component: SingnalComponentComponent;
  let fixture: ComponentFixture<SingnalComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SingnalComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SingnalComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
