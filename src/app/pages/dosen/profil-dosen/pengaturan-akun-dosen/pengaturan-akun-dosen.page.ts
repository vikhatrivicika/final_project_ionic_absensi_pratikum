import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';

@Component({
  selector: 'app-pengaturan-akun-dosen',
  templateUrl: './pengaturan-akun-dosen.page.html',
  styleUrls: ['./pengaturan-akun-dosen.page.scss'],
})
export class PengaturanAkunDosenPage implements OnInit {
  profil: any;
  constructor(
    private router : Router,
    private api: ApiServiceService,
  ) { }

  profilD() {
    this.router.navigateByUrl('profil-dosen/pengaturan-akun-dosen/akun-dosen')
  }
  gPasswordD() {
    this.router.navigateByUrl('profil-dosen/pengaturan-akun-dosen/ganti-password-dosen')
  }

  ngOnInit() {
  }
  ionViewDidEnter() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('isLogged');
      localStorage.removeItem('userRole');
      localStorage.removeItem('token');
      this.router.navigateByUrl('login');
    } else {
      this.api.getProfileDosen(token).subscribe(
        (response) => {
          this.profil = response;
        },
        // (error) => {
        //   alert('Sesi Anda Telah Habis, Silahkan Login.');
        //   this.router.navigateByUrl('login');
        //   console.log(error);
        //   // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        // }
      );
    }
  }

  // hideTabBar() {
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if (tabBar) {
  //     tabBar.style.display = 'none';
  //   }
  // }

  // ionViewDidEnter(){
  //   this.hideTabBar();
  // }

}
