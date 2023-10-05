import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridHistoricoComponent } from './grid-historico.component';

describe('GridHistoricoComponent', () => {
  let component: GridHistoricoComponent;
  let fixture: ComponentFixture<GridHistoricoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridHistoricoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridHistoricoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
