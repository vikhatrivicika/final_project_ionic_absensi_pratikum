import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ApiServiceService } from '../../api/api-service.service';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  //BENTUK FORM
  form = {
    email: '',
    password: '',
  };

  //ROLE
  userRole: string = '';

  constructor(
    private router: Router,
    private alert: AlertController,
    private api: ApiServiceService,
    private toastController: ToastController
  ) {}

  async presentToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 1000,
      position: 'top',
    });
    toast.present();
  }

  private async presentAlert(title: any, message: any) {
    const alert = await this.alert.create({
      // header: 'Sample Form',
      header: title,
      message: message,
      buttons: ['OK'],
    });

    await alert.present();
  }

  // CEK FORM
  doSubmitWithValidateFormInput() {
    var doSubmitForm = true;

    if (this.form.email == null || this.form.email == '') {
      this.presentAlert('Peringatan', 'Anda Belum Isi Email');
      doSubmitForm = false;
    } else if (this.form.password == null || this.form.password == '') {
      this.presentAlert('Peringatan', 'Anda Belum Isi Password');
      doSubmitForm = false;
    }

    if (doSubmitForm) {
      this.doLogin();
    }
  }

  // FUNCTIOn LOGIN
  doLogin() {
    this.api.apiLogin(this.form).subscribe(
      (data: any) => {
        const jsonResponse = JSON.parse(JSON.stringify(data));
        const token = data.token;
        const userRole = data.data.level;
        // const userIat = data.data.iat;
        // const userEnd = data.data.exp;

        // Simpan token dan nama pengguna ke dalam sessionStorage
        localStorage.setItem('token', token);
        // localStorage.setItem('role', userRole);
        // localStorage.setItem('iat', userIat);
        // localStorage.setItem('exp', userEnd);

        console.log(data);

        if (userRole === 'DOSEN') {
          this.router.navigateByUrl('tabs-dosen');
        } else if (userRole === 'MAHASISWA') {
          this.router.navigateByUrl('tabs-mahasiswa');
        }
        this.presentToast('Selamat Datang!');
      },
      (err) => {
        this.presentAlert('Gagal Login', 'Harap Cek Email dan Password');
      }
    );
  }

  // ionViewWillEnter() {
  //   const token = localStorage.getItem('token');
  //   const role = localStorage.getItem('role');
  //   const end =  localStorage.getItem('exp');

  //   const currentTimestamp = Date.now();

  //   if ((token != null) && (end != null)) {
  //     if (currentTimestamp <= parseInt(end)) {
  //       if (role === 'MAHASISWA') {
  //         this.router.navigateByUrl('tabs-mahasiswa');
  //       } else if (role === 'DOSEN') {
  //         this.router.navigateByUrl('tabs-dosen');
  //       }
  //     }
  //   }
  // }
  // ionViewWillEnter() {
  //   const token = localStorage.getItem('token');
  //   const role = localStorage.getItem('role');
  //   const end = localStorage.getItem('exp');

  //   const currentTimestamp = Date.now();

  //   if (token != null && end != null) {
  //     if (role === 'MAHASISWA') {
  //       this.router.navigateByUrl('tabs-mahasiswa');
  //     } else if (role === 'DOSEN') {
  //       this.router.navigateByUrl('tabs-dosen');
  //     }
  //   }
  // }

  signup() {
    this.router.navigateByUrl('signup');
  }

  ngOnInit() {}
}
