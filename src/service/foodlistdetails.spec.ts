import { TestBed } from '@angular/core/testing';

import { FoodlistDetails } from './foodlistdetails';

describe('Foodlist', () => {
  let service: FoodlistDetails;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FoodlistDetails);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
