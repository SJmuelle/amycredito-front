import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreacionCreditoComponent } from './creacion-credito.component';

describe('CreacionCreditoComponent', () => {
  let component: CreacionCreditoComponent;
  let fixture: ComponentFixture<CreacionCreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreacionCreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreacionCreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
