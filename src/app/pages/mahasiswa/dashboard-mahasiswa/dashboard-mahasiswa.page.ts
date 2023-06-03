import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ApiServiceService } from '../../../api/api-service.service';
import { NavController, IonTabs } from '@ionic/angular';


@Component({
  selector: 'app-dashboard-mahasiswa',
  templateUrl: './dashboard-mahasiswa.page.html',
  styleUrls: ['./dashboard-mahasiswa.page.scss'],
})
export class DashboardMahasiswaPage implements OnInit {
  history: any;

  non_history:any;

  constructor(
    private router : Router,
    private api: ApiServiceService,private navCtrl: NavController,private ionTabs: IonTabs
  ) { }

  ngOnInit(): void {
    this.GetAllHistory();
  }


  detail() {
    this.router.navigateByUrl('tabs-mahasiswa/dashboard-mahasiswa/history-detail-mahasiswa')
  }

  GetAllHistory() {
  

    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('token');
      this.router.navigateByUrl('login');
    } else {
      this.api.getHistoryMahasiswa(token).subscribe(
        (response:any) => {
          this.history = response.data.history;
        },
        (error) => {
        }
      );
    }
  }

  // ionViewDidEnter(){
  //   this.ionTabsDidChange();
  // }

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'dashboard-mahasiswa') {
  //       tabBar.style.display = 'flex';
  //     } else {
  //       tabBar.style.display = 'none';
  //     }
  //   }
  // }

}
