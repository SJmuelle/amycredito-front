import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListadoTodosCreditosComponent } from './listado-todos-creditos.component';

describe('ListadoTodosCreditosComponent', () => {
  let component: ListadoTodosCreditosComponent;
  let fixture: ComponentFixture<ListadoTodosCreditosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListadoTodosCreditosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListadoTodosCreditosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
