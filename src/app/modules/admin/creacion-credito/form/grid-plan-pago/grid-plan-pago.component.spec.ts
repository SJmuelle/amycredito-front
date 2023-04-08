import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridPlanPagoComponent } from './grid-plan-pago.component';

describe('GridPlanPagoComponent', () => {
  let component: GridPlanPagoComponent;
  let fixture: ComponentFixture<GridPlanPagoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridPlanPagoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridPlanPagoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
