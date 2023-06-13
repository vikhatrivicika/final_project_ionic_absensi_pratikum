import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController,ToastController } from '@ionic/angular';
import { LoadingController } from '@ionic/angular';
import { ApiServiceService } from '../../../../../api/api-service.service';

@Component({
  selector: 'app-akun-mahasiswa',
  templateUrl: './akun-mahasiswa.page.html',
  styleUrls: ['./akun-mahasiswa.page.scss'],
})
export class AkunMahasiswaPage implements OnInit {


  profil: any;

  constructor(
    private loadingController:LoadingController,
    private router: Router,
    private alert: AlertController,
    private api: ApiServiceService,
    private toastController: ToastController
  ) {}

  ngOnInit() {}

  ionViewDidEnter() {
    // this.hideTabBar();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('isLogged');
      localStorage.removeItem('userRole');
      localStorage.removeItem('token');
      this.router.navigateByUrl('login');
    } else {
      this.api.getProfileMahasiswa(token).subscribe(
        (response) => {
          this.profil = response;
        },
        // (error) => {
        //   console.log(error);
        //   // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        // }
      );
    }
  }

  //UPDATE
  async doUpdateProfil() {
    const token = localStorage.getItem('token');
    if (token) {
      const loading = await this.loadingController.create({
        message: 'Menyimpan...',
        spinner: 'lines', // Tipe animasi loading
        duration: 3000, // Durasi loading
        cssClass: 'custom-loading' // Class CSS kustom
      });
  
      await loading.present();
      this.api.setProfileMahasiswa(this.profil, token).subscribe(
        async (data: any) => {
          await loading.dismiss();
          const toast = await this.toastController.create({
            message: 'Berhasil melakukan Update Profil',
            duration: 2000,
          });
          await toast.present();
        },
        async (err) => {
          await loading.dismiss();
          const toast = await this.toastController.create({
            message: 'Gagal melakukan Update Profil '+err.error,
            duration: 2000,
          });
          await toast.present();
        }
      );
    }
  }

  // hideTabBar() {
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if (tabBar) {
  //     tabBar.style.display = 'none';
  //   }
  // }
  
  
}
