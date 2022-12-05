import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormFormaPagoComponent } from './form-forma-pago.component';

describe('FormFormaPagoComponent', () => {
  let component: FormFormaPagoComponent;
  let fixture: ComponentFixture<FormFormaPagoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormFormaPagoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormFormaPagoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
