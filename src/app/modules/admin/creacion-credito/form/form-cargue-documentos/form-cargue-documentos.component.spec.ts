import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCargueDocumentosComponent } from './form-cargue-documentos.component';

describe('FormCargueDocumentosComponent', () => {
  let component: FormCargueDocumentosComponent;
  let fixture: ComponentFixture<FormCargueDocumentosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ FormCargueDocumentosComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCargueDocumentosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
