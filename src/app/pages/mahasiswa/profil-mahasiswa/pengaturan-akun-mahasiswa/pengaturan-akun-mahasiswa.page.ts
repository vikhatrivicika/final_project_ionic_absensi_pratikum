import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';

@Component({
  selector: 'app-pengaturan-akun-mahasiswa',
  templateUrl: './pengaturan-akun-mahasiswa.page.html',
  styleUrls: ['./pengaturan-akun-mahasiswa.page.scss'],
})
export class PengaturanAkunMahasiswaPage implements OnInit {

  profil: any;
  
  constructor(
    private router: Router,
    private api: ApiServiceService,
  ) { }

  ionViewDidEnter() {
    // this.ionTabsDidChange();

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      this.router.navigateByUrl('login');
    } else {
      this.api.getProfileMahasiswa(token).subscribe(
        (response) => {
          this.profil = response;
        },
        (error) => {
          alert('Sesi Anda Telah Habis, Silahkan Login.');
          this.router.navigateByUrl('login');
          console.log(error);
          // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        }
      );
    }
  }

  // ionViewDidEnter(){
  //   this.hideTabBar();
  // }

  // hideTabBar() {
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if (tabBar) {
  //     tabBar.style.display = 'none';
  //   }
  // }

  profilM() {
    this.router.navigateByUrl('profil-mahasiswa/pengaturan-akun-mahasiswa/akun-mahasiswa')
  }
  gPasswordM() {
    this.router.navigateByUrl('profil-mahasiswa/pengaturan-akun-mahasiswa/ganti-password-mahasiswa')
  }

  ngOnInit() {
  }

}
