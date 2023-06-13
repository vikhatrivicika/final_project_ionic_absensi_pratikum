import { TestBed } from '@angular/core/testing';

import { ScanMahasiswaService } from './scan-mahasiswa.service';

describe('ScanMahasiswaService', () => {
  let service: ScanMahasiswaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ScanMahasiswaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
