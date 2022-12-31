import { TestBed } from '@angular/core/testing';

import { StepCreacionService } from './step-creacion.service';

describe('StepCreacionService', () => {
  let service: StepCreacionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StepCreacionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
