import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { ApiServiceService } from '../../../api/api-service.service';
import { NavController, IonTabs } from '@ionic/angular';

@Component({
  selector: 'app-dashboard-dosen',
  templateUrl: './dashboard-dosen.page.html',
  styleUrls: ['./dashboard-dosen.page.scss'],
})
export class DashboardDosenPage implements OnInit {
  history: any;
  sortingOption: string = 'course';
  DataUser: any;
  

  constructor(
    private api: ApiServiceService,
    private router: Router,
    private navCtrl: NavController,
    private ionTabs: IonTabs
  ) {}

  // details() {
  //   this.router.navigateByUrl('tabs-dosen/dashboard-dosen/detail-history-dosen')
  // }

  ngOnInit(): void {
  
  }
  
  sortHistory() {
    switch (this.sortingOption) {
      case 'course':
        this.history.sort((a: any, b: any) => (a.course < b.course ? -1 : 1));
        break;
      case 'date':
        this.history.sort((a: any, b: any) => {
          const dateA = new Date(a.dateSql);
          const dateB = new Date(b.dateSql);
          return dateA.getTime() - dateB.getTime();
        });
        break;
      default:
        break;
    }
  }

  GetAllHistory() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('isLogged');
      localStorage.removeItem('userRole');
      localStorage.removeItem('token');
      this.router.navigateByUrl('login');
    } else {
      this.api.getHistoryDosen(token).subscribe(
        (response: any) => {
          this.history = response.data.history;
        },
        // (error) => {
        //   alert('Sesi Anda Telah Habis, Silahkan Login.');
        //   this.router.navigateByUrl('login');
        //   console.log(error);
      //   }
      );
    }
  }

  DetailAbsensi(id_tms: any, tanggal: any) {
    const data = { id: id_tms, tanggal: tanggal }; // The data you want to send
    this.router.navigateByUrl('dashboard-dosen/detail-history-dosen', {
      state: data,
    });
  }

  ionViewDidEnter() {
    this.GetAllHistory();
  }

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'dashboard-dosen') {
  //       tabBar.style.display = 'flex';
  //     } else {
  //       tabBar.style.display = 'none';
  //     }
  //   }
  // }
}
