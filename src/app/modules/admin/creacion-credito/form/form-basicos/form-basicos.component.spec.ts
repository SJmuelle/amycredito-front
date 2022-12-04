import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBasicosComponent } from './form-basicos.component';

describe('FormBasicosComponent', () => {
  let component: FormBasicosComponent;
  let fixture: ComponentFixture<FormBasicosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormBasicosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormBasicosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
