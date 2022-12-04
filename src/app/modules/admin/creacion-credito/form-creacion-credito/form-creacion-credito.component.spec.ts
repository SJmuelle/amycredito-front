import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCreacionCreditoComponent } from './form-creacion-credito.component';

describe('FormCreacionCreditoComponent', () => {
  let component: FormCreacionCreditoComponent;
  let fixture: ComponentFixture<FormCreacionCreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormCreacionCreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCreacionCreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
