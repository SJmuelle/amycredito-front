import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormDetalleCreditoComponent } from './form-detalle-credito.component';

describe('FormDetalleCreditoComponent', () => {
  let component: FormDetalleCreditoComponent;
  let fixture: ComponentFixture<FormDetalleCreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormDetalleCreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormDetalleCreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
