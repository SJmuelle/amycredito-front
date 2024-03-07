import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdjuntoCreditoComponent } from './adjunto-credito.component';

describe('AdjuntoCreditoComponent', () => {
  let component: AdjuntoCreditoComponent;
  let fixture: ComponentFixture<AdjuntoCreditoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AdjuntoCreditoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdjuntoCreditoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
