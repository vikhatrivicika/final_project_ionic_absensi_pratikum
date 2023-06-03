import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { ApiServiceService } from '../../../api/api-service.service';
import { Router } from '@angular/router';
import { NavController, IonTabs } from '@ionic/angular';
import { Swiper } from 'swiper';

@Component({
  selector: 'app-home-mahasiswa',
  templateUrl: './home-mahasiswa.page.html',
  styleUrls: ['./home-mahasiswa.page.scss'],
})
export class HomeMahasiswaPage implements OnInit {
  profil: any;
  @ViewChild('swiper')
  swiperRef: ElementRef | undefined;
  swiper?: Swiper;

  constructor(
    private api: ApiServiceService,
    private router : Router,private navCtrl: NavController,private ionTabs: IonTabs) { }

  ngOnInit() {
  }
  swiperReady() {
    this.swiper = new Swiper(this.swiperRef?.nativeElement, {
      autoplay: {
        delay: 2000, 
        disableOnInteraction: false, 
      },
    });
  }
  swiperSlideChanged(e: any) {
    console.log('changed: ', e);
  }
  

  ionViewDidEnter() {
    // this.ionTabsDidChange();
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('token');
      this.router.navigateByUrl('login');
    } else {
      this.api.getProfileMahasiswa(token).subscribe(
        (response) => {
          this.profil = response;
        },
        (error) => {
          // console.log(error);
          // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        }
      );
    }
  }

  onScan(){
    this.router.navigateByUrl('scan-mahasiswa');
  }

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'home-mahasiswa') {
  //       tabBar.style.display = 'flex';
  //     } else {
  //       tabBar.style.display = 'none';
  //     }
  //   }
    
  // }


}
