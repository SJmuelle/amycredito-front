import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormTerminarComponent } from './form-terminar.component';

describe('FormTerminarComponent', () => {
  let component: FormTerminarComponent;
  let fixture: ComponentFixture<FormTerminarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormTerminarComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormTerminarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
