import { TestBed } from '@angular/core/testing';

import { Foodfilterdetails } from './foodfilterdetails';

describe('Foodfilterdetails', () => {
  let service: Foodfilterdetails;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Foodfilterdetails);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
