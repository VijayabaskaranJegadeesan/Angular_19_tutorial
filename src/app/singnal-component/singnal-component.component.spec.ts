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

  it('should update computed values when the counter changes', () => {
    component.increment();
    component.increment();
    component.increment();
    expect(component.counter()).toBe(3);
    expect(component.doubleCounter()).toBe(6);
    expect(component.isEven()).toBeFalse();

    component.decrement();
    expect(component.doubleCounter()).toBe(4);
    expect(component.isEven()).toBeTrue();
  });

  it('should reset the counter to 0', () => {
    component.increment();
    component.reset();
    expect(component.counter()).toBe(0);
    expect(component.doubleCounter()).toBe(0);
  });

  it('should show the new value on screen after a click', () => {
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector<HTMLButtonElement>('.btn-primary')!.click();
    fixture.detectChanges();
    expect(el.textContent).toContain('counter (signal): 1');
    expect(el.textContent).toContain('doubleCounter (computed): 2');
  });
});
