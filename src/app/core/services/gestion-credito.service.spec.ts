import { TestBed } from '@angular/core/testing';

import { GestionCreditoService } from './gestion-credito.service';

describe('GestionCreditoService', () => {
  let service: GestionCreditoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestionCreditoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
