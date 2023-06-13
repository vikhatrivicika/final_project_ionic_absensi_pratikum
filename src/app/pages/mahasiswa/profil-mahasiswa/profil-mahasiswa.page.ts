import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from '../../../api/api-service.service';
import { NavController, IonTabs, AlertController } from '@ionic/angular';


@Component({
  selector: 'app-profil-mahasiswa',
  templateUrl: './profil-mahasiswa.page.html',
  styleUrls: ['./profil-mahasiswa.page.scss'],
})
export class ProfilMahasiswaPage implements OnInit {
  profil:any;

  constructor(
    private alert: AlertController,
    private router : Router,
    private api: ApiServiceService,
    private navCtrl: NavController,
    private ionTabs: IonTabs
  ) { }


  //ROUTE
  about() {
    this.router.navigateByUrl('profil-mahasiswa/tentang-mahasiswa')
  }
  help() {
    this.router.navigateByUrl('profil-mahasiswa/bantuan-mahasiswa')
  }
  settingD() {
    this.router.navigateByUrl('profil-mahasiswa/pengaturan-akun-mahasiswa')
  }
  private async presentAlert(message: any) {
    const alert = await this.alert.create({
      message: message,
      buttons: [
        {
          text: 'Batal',
          role: 'cancel',
          cssClass: 'secondary',
          handler: () => {
            console.log('Cancel clicked');
          }
        },
        {
          text: 'Keluar',
          cssClass: 'danger',
          handler: () => {
            localStorage.removeItem('isLogged');
            localStorage.removeItem('userRole');
            localStorage.removeItem('token');
            this.router.navigateByUrl('login');
          }
        }
      ]
    });
  
    await alert.present();
  }
  
  keluar() {
    this.presentAlert('Apakah Anda yakin ingin keluar?');
  }

  ngOnInit() {
  }


  //VIEW
  ionViewDidEnter() {
    // this.ionTabsDidChange();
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
        (error) => {
          console.log(error);
          // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        }
      );
    }
  }

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'profil-mahasiswa') {
  //       tabBar.style.display = 'flex';
  //     } else {
  //       tabBar.style.display = 'none';
  //     }
  //   }
  // }

}
