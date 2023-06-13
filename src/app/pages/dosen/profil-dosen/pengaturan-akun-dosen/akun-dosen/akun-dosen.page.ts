import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController,ToastController } from '@ionic/angular';
import { LoadingController } from '@ionic/angular';
import { ApiServiceService } from '../../../../../api/api-service.service';

@Component({
  selector: 'app-akun-dosen',
  templateUrl: './akun-dosen.page.html',
  styleUrls: ['./akun-dosen.page.scss'],
})
export class AkunDosenPage implements OnInit {


  profil: any;

  constructor(
    private router: Router,
    private loadingController:LoadingController,
    private alert: AlertController,
    private api: ApiServiceService,
    private toastController: ToastController
  ) {}

  profilM() {
    this.router.navigateByUrl('/tabs-dosen/profil-dosen/pengaturan-akun-dosen')
  }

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
      this.api.getProfileDosen(token).subscribe(
        (response) => {
          this.profil = response;
        },
        // (error) => {
        //   alert('Sesi Anda Telah Habis, Silahkan Login.');
        //   this.router.navigateByUrl('login');
        //   console.log(error);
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
      this.api.setProfileDosen(this.profil, token).subscribe(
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
  
  
}

