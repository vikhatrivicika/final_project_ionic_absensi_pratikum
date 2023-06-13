import { TestBed } from '@angular/core/testing';

import { ScanDosenService } from './scan-dosen.service';

describe('ScanDosenService', () => {
  let service: ScanDosenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScanDosenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
