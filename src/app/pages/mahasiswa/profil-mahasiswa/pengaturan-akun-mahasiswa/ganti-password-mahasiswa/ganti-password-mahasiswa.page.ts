import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AlertController, LoadingController, ToastController } from '@ionic/angular';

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
    private toastController: ToastController,
    private loadingController: LoadingController,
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
  private async presentConfirm(message: string): Promise<boolean> {
    return new Promise<boolean>(async (resolve) => {
      const alert = await this.alert.create({
        message: message,
        buttons: [
          {
            text: 'Tidak',
            role: 'cancel',
            cssClass: 'secondary',
            handler: () => {
              resolve(false);
            },
          },
          {
            text: 'Ya',
            cssClass: 'primary',
            handler: () => {
              resolve(true);
            },
          },
        ],
      });
  
      await alert.present();
    });
  }

  async doUpdateProfil() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('isLogged');
      localStorage.removeItem('userRole');
      localStorage.removeItem('token');

      this.router.navigateByUrl('login');
    } else {
      const confirm = await this.presentConfirm('Apakah Anda yakin ingin mengubah password?');
      if (confirm) {
        const loading = await this.loadingController.create({
          message: 'Memperbarui password...',
          duration: 3000,
        });

        await loading.present();
        this.api.setPasswordMahasiswa(this.form, token).subscribe(
          async (data: any) => {
            await loading.dismiss();
            const toast = await this.toastController.create({
              message: 'Berhasil melakukan Update Profil',
              duration: 2000,
            });
            await toast.present();
            this.router.navigateByUrl('login');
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
}
  
  // hideTabBar() {
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if (tabBar) {
  //     tabBar.style.display = 'none';
  //   }
  // }

