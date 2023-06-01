import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { JwtHelperService } from '@auth0/angular-jwt';

@Injectable({
  providedIn: 'root',
})

// awal pake reqres in
export class ApiServiceService {
  constructor(private http: HttpClient) {}

  public apiLogin(form: any) {
    return this.http.post(
      environment.apiUrl + '/api/login',
      {
        email: form.email,
        password: form.password,
      },
      {
        responseType: 'json',
      }
    );
  }

  public apiRegister(form: any) {
    return this.http.post(
      environment.apiUrl + '/api/register',
      {
        nim: form.nim,
        email: form.email,
        password: form.password,
      },
      {
        responseType: 'json',
      }
    );
  }

  // MAHASISWA
  public getProfileMahasiswa(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(environment.apiUrl + '/api/mahasiswa/profil', {
      headers,
    });
  }

  public getHistoryMahasiswa(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(environment.apiUrl + '/api/mahasiswa/history-absen', {
      headers,
    });
  }

  public setProfileMahasiswa(form: any, token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `${environment.apiUrl}/api/mahasiswa/set-profile`;
    const body = {
      name: form.name_tmu,
      class: form.class_tmu,
      faculty: form.faculty_tmu,
      study_program: form.study_program_tmu,
      place_of_birth: form.place_of_birth_tmu,
      date_of_birth: form.date_of_birth_tmu,
      handphone: form.handphone_tmu,
      photo: form.photo_tmu,
      _method: 'PUT',
    };

    return this.http.post(url, body, {
      headers: headers,
      responseType: 'json',
    });
  }

  public setPasswordMahasiswa(form: any, token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `${environment.apiUrl}/api/mahasiswa/set-password`;
    const body = {
      password: form.password,
    };

    return this.http.post(url, body, {
      headers: headers,
      responseType: 'json',
    });
  }

  public getBeforeAbsenMahasiswa(token: string, id: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(
      environment.apiUrl + '/api/mahasiswa/before-absensi/' + id,
      {
        headers,
      }
    );
  }

  public absenMahasiswa(form: any, token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `${environment.apiUrl}/api/mahasiswa/absensi`;
    const body = {
      latitude: form.latitude,
      longitude: form.longitude,
      serial_number: form.serial_number,
      id_tml: form.id_tml,
    };

    return this.http.post(url, body, {
      headers: headers,
      responseType: 'json',
    });
  }

  // DOSEN
  public getProfileDosen(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(environment.apiUrl + '/api/dosen/profil', {
      headers,
    });
  }

  public getBeforeAbsenDosen(token: string, id: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(
      environment.apiUrl + '/api/dosen/before-absensi/' + id,
      {
        headers,
      }
    );
  }

  public absenDosen(form: any, token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `${environment.apiUrl}/api/dosen/absensi`;
    const body = {
      latitude: form.latitude,
      longitude: form.longitude,
      serial_number: form.serial_number,
      id_tml: form.id_tml,
    };

    return this.http.post(url, body, {
      headers: headers,
      responseType: 'json',
    });
  }

  public getHistoryDosen(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(environment.apiUrl + '/api/dosen/history-absen', {
      headers,
    });
  }

  public getHistoryAbsenMahasiswa(token: string, id: any, tanggal: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(
      environment.apiUrl +
        '/api/dosen/history-absen-mahasiswa/' +
        id +
        '/' +
        tanggal,
      {
        headers,
      }
    );
  }

  public setProfileDosen(form: any, token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `${environment.apiUrl}/api/dosen/set-profile`;
    const body = {
      name: form.name_tmu,
      faculty: form.faculty_tmu,
      study_program: form.study_program_tmu,
      place_of_birth: form.place_of_birth_tmu,
      date_of_birth: form.date_of_birth_tmu,
      handphone: form.handphone_tmu,
      photo: form.photo_tmu,
      _method: 'PUT',
    };

    return this.http.post(url, body, {
      headers: headers,
      responseType: 'json',
    });
  }

  public setPasswordDosen(form: any, token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    const url = `${environment.apiUrl}/api/dosen/set-password`;
    const body = {
      password: form.password,
    };

    return this.http.post(url, body, {
      headers: headers,
      responseType: 'json',
    });
  }

  public getJadwalDosen(token: string) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(environment.apiUrl + '/api/dosen/history-jadwal', {
      headers,
    });
  }

  public getCsvMahasiswa(token: string, id: any) {
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);
    return this.http.get(environment.apiUrl + '/api/dosen/csv/' + id, {
      headers,
    });
  }
}
