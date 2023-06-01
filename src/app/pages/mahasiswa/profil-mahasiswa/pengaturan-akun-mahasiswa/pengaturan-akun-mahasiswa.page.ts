import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pengaturan-akun-mahasiswa',
  templateUrl: './pengaturan-akun-mahasiswa.page.html',
  styleUrls: ['./pengaturan-akun-mahasiswa.page.scss'],
})
export class PengaturanAkunMahasiswaPage implements OnInit {

  constructor(
    private router : Router
  ) { }

  ionViewDidEnter(){
    this.hideTabBar();
  }

  hideTabBar() {
    const tabBar = document.querySelector('ion-tab-bar');
    if (tabBar) {
      tabBar.style.display = 'none';
    }
  }

  profilM() {
    this.router.navigateByUrl('tabs-mahasiswa/profil-mahasiswa/pengaturan-akun-mahasiswa/akun-mahasiswa')
  }
  gPasswordM() {
    this.router.navigateByUrl('tabs-mahasiswa/profil-mahasiswa/pengaturan-akun-mahasiswa/ganti-password-mahasiswa')
  }

  ngOnInit() {
  }

}
