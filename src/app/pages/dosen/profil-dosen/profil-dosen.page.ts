import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';
import { NavController, IonTabs } from '@ionic/angular';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-profil-dosen',
  templateUrl: './profil-dosen.page.html',
  styleUrls: ['./profil-dosen.page.scss'],
})
export class ProfilDosenPage implements OnInit {

  profil:any;

  constructor(
    private router : Router,
    private api: ApiServiceService,
    private alert: AlertController,
    private navCtrl: NavController,
    private ionTabs: IonTabs
  ) { }

  about() {
    this.router.navigateByUrl('profil-dosen/tentang-dosen')
  }
  help() {
    this.router.navigateByUrl('profil-dosen/bantuan-dosen')
  }
  settingD() {
    this.router.navigateByUrl('profil-dosen/pengaturan-akun-dosen')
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

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'profil-dosen') {
  //       tabBar.style.display = 'flex';
  //     } else {
  //       tabBar.style.display = 'none';
  //     }
  //   }
  // }

}
