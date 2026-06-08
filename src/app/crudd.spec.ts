import { TestBed } from '@angular/core/testing';

import { Crudd } from './cruddservices';

describe('Crudd', () => {
  let service: Crudd;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Crudd);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
