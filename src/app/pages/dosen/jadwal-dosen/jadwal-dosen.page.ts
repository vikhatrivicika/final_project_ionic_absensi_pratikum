import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';
import { NavController, IonTabs } from '@ionic/angular';


import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';


import { FileTransfer } from '@awesome-cordova-plugins/file-transfer/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';

import { AlertController, ToastController } from '@ionic/angular';




declare var cordova: any;
@Component({
  selector: 'app-jadwal-dosen',
  templateUrl: './jadwal-dosen.page.html',
  styleUrls: ['./jadwal-dosen.page.scss'],
})
export class JadwalDosenPage implements OnInit {


  jadwal:any;

  constructor(
    private api : ApiServiceService,
    private router : Router,
    private fileTransfer: FileTransfer,
    private file: File,private navCtrl: NavController,private ionTabs: IonTabs,
    private toastController: ToastController
  ) { }
  
  GetAllJadwal() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      this.router.navigateByUrl('login');
    } else {
      this.api.getJadwalDosen(token).subscribe(
        (response:any) => {
          // console.log(response);

          this.jadwal = response.data.history_jadwal;
        },
        (error) => {
          alert('Sesi Anda Telah Habis, Silahkan Login.');
          this.router.navigateByUrl('login');
          console.log(error);
        }
      );
    }
  }

  async DownloadCsv(id: any) {
    const token = localStorage.getItem('token');
    if (token) {
      this.api.getCsvMahasiswa(token, id).subscribe(
        async (response: any) => {
          const fileUrl = response.url; // URL file CSV dari respons API
          const fileName = 'mahasiswa.csv'; // Nama file CSV yang akan disimpan
  
          try {
            const fileTransfer = this.fileTransfer.create();
            const storageDirectory = this.file.dataDirectory;
  
            await fileTransfer.download(fileUrl, storageDirectory + fileName);
  
            const toast = await this.toastController.create({
              message: 'Berhasil Mengunduh',
              duration: 2000,
            });
            toast.present();
          } catch (error) {
            const toast = await this.toastController.create({
              message: 'Gagal Mengunduh',
              duration: 2000,
            });
            toast.present();
          }
        },
        async (error) => {
          console.log(error);
          const toast = await this.toastController.create({
            message: 'Kesalahan',
            duration: 2000,
          });
          toast.present();
        }
      );
    }
  }
  
  
  

  ionViewDidEnter(){
    // this.ionTabsDidChange();
    this.GetAllJadwal();

  }

  // ionTabsDidChange() {
  //   const currentTab = this.ionTabs.getSelected();
  //   const tabBar = document.querySelector('ion-tab-bar');
  //   if(tabBar){
  //     if (currentTab === 'jadwal-dosen') {
  //       tabBar.style.display = 'flex';
  //     } else {
  //       tabBar.style.display = 'none';
  //     }
  //   }
  // }

  ngOnInit() {
  }

}
