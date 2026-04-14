import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, NavController } from '@ionic/angular';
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
    private navCtrl: NavController,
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
        localStorage.setItem('isLogged', 'true');
        localStorage.setItem('userRole', userRole);

        console.log(data);

        if (userRole === 'DOSEN') {
          this.router.navigateByUrl('tabs-dosen');
        } else if (userRole === 'MAHASISWA') {
          this.router.navigateByUrl('tabs-mahasiswa');
        }
        this.presentToast('Selamat Datang!');
      },
      (err) => {
        console.log('ERROR DETAIL:', JSON.stringify(err));
        this.presentAlert('Gagal Login', 'Harap Cek Email dan Password');
      }
    );
  }


  signup() {
    this.router.navigateByUrl('signup');
  }

  ngOnInit() {
    const isLogged = localStorage.getItem('isLogged');
    if (!isLogged || isLogged !== 'true') {
      this.router.navigateByUrl('login');
    } else {
      const userRole = localStorage.getItem('userRole');
      if (userRole === 'DOSEN') {
        this.navCtrl.navigateRoot('tabs-dosen');
      } else if (userRole === 'MAHASISWA') {
        this.navCtrl.navigateRoot('tabs-mahasiswa');
      }
    }
  }
}
