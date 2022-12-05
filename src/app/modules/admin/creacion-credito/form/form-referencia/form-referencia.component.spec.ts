import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormReferenciaComponent } from './form-referencia.component';

describe('FormReferenciaComponent', () => {
  let component: FormReferenciaComponent;
  let fixture: ComponentFixture<FormReferenciaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormReferenciaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormReferenciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
