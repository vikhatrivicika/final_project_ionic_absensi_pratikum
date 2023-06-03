import { Component, OnInit } from '@angular/core';
import { Router, Navigation, NavigationExtras } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';

@Component({
  selector: 'app-detail-history-dosen',
  templateUrl: './detail-history-dosen.page.html',
  styleUrls: ['./detail-history-dosen.page.scss'],
})
export class DetailHistoryDosenPage implements OnInit {
  history_m: any;

  constructor(private api: ApiServiceService, private router: Router) {}

  GetAllHistory() {
    const navigation: Navigation | null = this.router.getCurrentNavigation();
    if (navigation && navigation.extras?.state) {
      const data = navigation.extras.state;
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Sesi Anda Telah Habis, Silahkan Login.');
        localStorage.removeItem('token');
        this.router.navigateByUrl('login');
      } else {
        this.api.getHistoryAbsenMahasiswa(token, data['id'], data['tanggal']).subscribe(
            (response: any) => {
              this.history_m = response.data.history_mahasiswa;
            },
            // (error) => {
            //   alert('Sesi Anda Telah Habis, Silahkan Login.');
            //   this.router.navigateByUrl('login');
            //   console.log(error);
            // }
          );
      }
      
    }
  }

  // hideTabBar() {
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if (tabBar) {
  //     tabBar.style.display = 'none';
  //   }
  // }

  ionViewDidEnter(){
    // this.hideTabBar();
    this.GetAllHistory();
  }

  ngOnInit() {
    this.GetAllHistory();

  }
}
