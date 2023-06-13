import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';
import { NavController, IonTabs } from '@ionic/angular';
import { Swiper } from 'swiper';
import { ScanDosenService } from '../services/scan-dosen.service';
import { Geolocation } from '@capacitor/geolocation';

@Component({
  selector: 'app-home-dosen',
  templateUrl: './home-dosen.page.html',
  styleUrls: ['./home-dosen.page.scss'],
})
export class HomeDosenPage implements OnInit {
  //location
  latitude: number = 0;
  longitude: number = 0;
  profil: any;
  @ViewChild('swiper')
  swiperRef: ElementRef | undefined;
  swiper?: Swiper;

  constructor(
    
    private router: Router,
    private api: ApiServiceService,
    private navCtrl: NavController,
    private ionTabs: IonTabs,
    private scanDosenService: ScanDosenService,
    ) {}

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

  scan() {
    // this.scanDosenService.ionViewDidEnter(); // Ganti dengan fungsi yang ada di dalam scan-dosen.services
      this.router.navigateByUrl('scan-dosen'); // Ganti '/home' dengan rute halaman tujuan setelah login
  }

  ngOnInit() {
  }

  ionViewDidEnter() {
    // this.ionTabsDidChange();
    this.getCurrentLocation();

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
        //   // Tampilkan pesan error atau lakukan operasi lain jika gagal mendapatkan profil
        // }
      );
    }
  }

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'home-dosen') {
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
