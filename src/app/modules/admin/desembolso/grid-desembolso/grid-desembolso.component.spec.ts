import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GridDesembolsoComponent } from './grid-desembolso.component';

describe('GridDesembolsoComponent', () => {
  let component: GridDesembolsoComponent;
  let fixture: ComponentFixture<GridDesembolsoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GridDesembolsoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GridDesembolsoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
