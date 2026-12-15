import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LinkedSignalComponent } from './linked-signal.component';

describe('LinkedSignalComponent', () => {
  let component: LinkedSignalComponent;
  let fixture: ComponentFixture<LinkedSignalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LinkedSignalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LinkedSignalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should recalculate the total when the quantity changes', () => {
    expect(component.total()).toBe(10);
    component.increaseQuantity();
    component.increaseQuantity();
    expect(component.total()).toBe(30);
  });

  it('should let the total be overridden, until the quantity changes', () => {
    component.increaseQuantity();           // quantity 2 -> total 20
    component.applyDiscount();              // overridden -> 18
    expect(component.total()).toBe(18);

    component.increaseQuantity();           // quantity 3 -> recalculated, discount gone
    expect(component.total()).toBe(30);
  });

  it('should not go below a quantity of 1', () => {
    component.decreaseQuantity();
    expect(component.quantity()).toBe(1);
    expect(component.total()).toBe(10);
  });
});
