import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TasaInteresAnualComponent } from './tasa-interes-anual.component';

describe('TasaInteresAnualComponent', () => {
  let component: TasaInteresAnualComponent;
  let fixture: ComponentFixture<TasaInteresAnualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TasaInteresAnualComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TasaInteresAnualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
