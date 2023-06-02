import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AlertController, ToastController } from '@ionic/angular';

import { ApiServiceService } from '../../../../../api/api-service.service';

@Component({
  selector: 'app-ganti-password-mahasiswa',
  templateUrl: './ganti-password-mahasiswa.page.html',
  styleUrls: ['./ganti-password-mahasiswa.page.scss'],
})
export class GantiPasswordMahasiswaPage implements OnInit {

  form={
    password:''
  };

  constructor(
    private router: Router,
    private alert: AlertController,
    private api: ApiServiceService,
    private toastController: ToastController
  ) {

  }

  ngOnInit() {
  }


  profilM() {
    this.router.navigateByUrl(
      '/tabs-mahasiswa/profil-mahasiswa/pengaturan-akun-mahasiswa'
    );
  }

//  ionViewDidEnter(){
//   this.hideTabBar();
//  }


  async doUpdateProfil() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      this.router.navigateByUrl('login');
    } else {
      this.api.setPasswordMahasiswa(this.form, token).subscribe(
        async (data: any) => {
          const toast = await this.toastController.create({
            message: 'Berhasil melakukan Update Profil',
            duration: 2000,
          });
          await toast.present();
          this.router.navigateByUrl('login');
        },
        async (err) => {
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
