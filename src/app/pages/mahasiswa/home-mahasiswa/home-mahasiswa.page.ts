import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { AlertController } from '@ionic/angular';
import { ApiServiceService } from '../../../api/api-service.service';
import { Router } from '@angular/router';
import { NavController, IonTabs } from '@ionic/angular';
import { Swiper } from 'swiper';
import { Geolocation } from '@capacitor/geolocation';
import { BarcodeScanner } from '@capacitor-community/barcode-scanner';

@Component({
  selector: 'app-home-mahasiswa',
  templateUrl: './home-mahasiswa.page.html',
  styleUrls: ['./home-mahasiswa.page.scss'],
})
export class HomeMahasiswaPage implements OnInit {
  latitude: number = 0;
  longitude: number = 0;
  profil: any;
  @ViewChild('swiper')
  swiperRef: ElementRef | undefined;
  swiper?: Swiper;

  constructor(
    private alertController: AlertController,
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
    this.getCurrentLocation();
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
          // console.log(error);
          // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        }
      );
    }
  }

  onScan(){
    // this.scanMahasiswaService.ionViewDidEnter(); // Ganti dengan fungsi yang ada di dalam scan-dosen.services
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
  async getCurrentLocation() {
    try {
      const position = await Geolocation.getCurrentPosition();
      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
    } catch (error) {}
  }

  
  


}
