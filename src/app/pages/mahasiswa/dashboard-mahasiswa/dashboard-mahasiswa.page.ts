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
  sortingOption: string = 'course';
  non_history:any;

  constructor(
    private router : Router,
    private api: ApiServiceService,private navCtrl: NavController,private ionTabs: IonTabs
  ) { }

  ngOnInit(): void {
    this.GetAllHistory();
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


  detail() {
    this.router.navigateByUrl('tabs-mahasiswa/dashboard-mahasiswa/history-detail-mahasiswa')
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
