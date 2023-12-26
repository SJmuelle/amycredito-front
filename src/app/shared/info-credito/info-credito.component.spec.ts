import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoCreditoComponent } from './info-credito.component';

describe('InfoCreditoComponent', () => {
  let component: InfoCreditoComponent;
  let fixture: ComponentFixture<InfoCreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InfoCreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoCreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
