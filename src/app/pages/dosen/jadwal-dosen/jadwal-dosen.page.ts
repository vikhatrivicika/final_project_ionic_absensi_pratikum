import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';
import { NavController, IonTabs, LoadingController } from '@ionic/angular';
import { BarcodeScanner, CheckPermissionOptions, CheckPermissionResult } from '@capacitor-community/barcode-scanner';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { FileTransfer } from '@awesome-cordova-plugins/file-transfer/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';

import { AlertController, ToastController } from '@ionic/angular';

import { Filesystem, Directory } from '@capacitor/filesystem';
import { formatDate } from '@angular/common';

declare var cordova: any;
@Component({
  selector: 'app-jadwal-dosen',
  templateUrl: './jadwal-dosen.page.html',
  styleUrls: ['./jadwal-dosen.page.scss'],
})
export class JadwalDosenPage implements OnInit {
  jadwal: any;
  

  constructor(
    private loadingController:LoadingController,
    private api: ApiServiceService,
    private router: Router,
    private fileTransfer: FileTransfer,
    private alertController: AlertController,
    private file: File,
    private navCtrl: NavController,
    private ionTabs: IonTabs,
    private toastController: ToastController
  ) {}

  GetAllJadwal() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      localStorage.removeItem('isLogged');
      localStorage.removeItem('userRole');
      localStorage.removeItem('token');
      this.router.navigateByUrl('login');
    } else {
      this.api.getJadwalDosen(token).subscribe(
        (response: any) => {
          // console.log(response);

          this.jadwal = response.data.history_jadwal;
        },
        // (error) => {
        //   alert('Sesi Anda Telah Habis, Silahkan Login.');
        //   this.router.navigateByUrl('login');
        //   console.log(error);
        // }
      );
    }
  }
  async loadingPage() {
    
  }
  async DownloadCsv(id: any) {
    const token = localStorage.getItem('token');
    if (token) {
      const loading = await this.loadingController.create({
        message: 'Menyimpan...',
        spinner: 'lines', // Tipe animasi loading
        duration: 3000, // Durasi loading
        cssClass: 'custom-loading' // Class CSS kustom
      });
      await loading.present();
      this.api.getCsvMahasiswa(token, id).subscribe(
        async (response: any) => {
          try {
            const currentDate = new Date();
            const formattedDate = formatDate(currentDate, 'dd-MM-yyyy', 'en-US');
            const formattedTime = formatDate(currentDate, 'HH.mm.s', 'en-US');

            const fileName = `Data-${formattedDate}-${formattedTime}.csv`;

            // Persiapkan data CSV
            const csvData: string[] = [];
            csvData.push('Kelas,NIM,Nama,Mata Kuliah,Lab,Hari,Tanggal,Jam'); // Baris header

            let nomorInduk = 0;
            for (const row of response.data.data) {
              if (nomorInduk === 0) {
                csvData.push(
                  `${row.class},${row.nim},${row.name},${row.course},${row.lab},${row.dayIndo},${row.dateIndo},${row.hoursIndo}`
                ); // Baris data
                nomorInduk = row.nim;
              } else if (nomorInduk === row.nim) {
                csvData.push(
                  ` , , , ,${row.lab},${row.dayIndo},${row.dateIndo},${row.hoursIndo}`
                ); // Baris data
              } else {
                csvData.push(
                  `${row.class},${row.nim},${row.name},${row.course},${row.lab},${row.dayIndo},${row.dateIndo},${row.hoursIndo}`
                ); // Baris data
                nomorInduk = row.nim;
              }
            }

            // Gabungkan baris data CSV menjadi satu string
            const csvContent = csvData.join('\n');

            // Konversi data CSV menjadi base64
            const csvBase64 = btoa(csvContent);

            // Simpan file CSV menggunakan Capacitor Filesystem
            const result = await Filesystem.writeFile({
              path: fileName,
              data: csvBase64,
              directory: Directory.Documents,
              recursive: true,
            });
            await loading.dismiss();
            const toast = await this.toastController.create({
              message: 'Data Berhasil di Simpan',
              duration: 2000,
            });
            toast.present();
            
          } catch (error: any) {
            await loading.dismiss();
            const toast = await this.toastController.create({
              message: 'Kesalahan',
              duration: 2000,
            });
            toast.present();
          }
        },
        async (error) => {
          await loading.dismiss();
          const toast = await this.toastController.create({
            message: 'Kesalahan',
            duration: 2000,
          });
          toast.present();
        }
      );
    }
  }

  ionViewDidEnter() {
    // this.ionTabsDidChange();
    this.GetAllJadwal();
  }

  async checkPermissionFile() {
    const permissionStatus = await Filesystem.checkPermissions();
    const locationPermissionState = permissionStatus.publicStorage;
  
    if (locationPermissionState === 'denied') {
      // Izin lokasi ditolak, tampilkan alert
      this.showAlert('Izin Diperlukan', 'Anda harus memberikan izin untuk menyimpan berkas.');
    } else {
      // Izin diberikan atau status izin tidak diketahui, lanjutkan dengan pengaturan perizinan kamera scan atau kembali ke halaman utama
    }
  }

  async showAlert(title: string, message: string) {
    const alert = await this.alertController.create({
      header: title,
      message: message,
      buttons: [
        {
          text: 'Batal',
          role: 'cancel',
          handler: () => {
            this.router.navigateByUrl('tabs-dosen/jadwal-dosen');
          }
        },
        {
          text: 'OK',
          handler: () => {
            BarcodeScanner.openAppSettings();
            
          }
        }
      ]
    });
  
    await alert.present();
  }

  ngOnInit() {}
}
