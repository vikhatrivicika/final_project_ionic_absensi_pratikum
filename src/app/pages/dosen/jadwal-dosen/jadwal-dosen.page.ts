import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiServiceService } from 'src/app/api/api-service.service';
import { NavController, IonTabs } from '@ionic/angular';

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { FileTransfer } from '@awesome-cordova-plugins/file-transfer/ngx';
import { File } from '@awesome-cordova-plugins/file/ngx';

import { AlertController, ToastController } from '@ionic/angular';

import { Filesystem, Directory } from '@capacitor/filesystem';

declare var cordova: any;
@Component({
  selector: 'app-jadwal-dosen',
  templateUrl: './jadwal-dosen.page.html',
  styleUrls: ['./jadwal-dosen.page.scss'],
})
export class JadwalDosenPage implements OnInit {
  jadwal: any;

  constructor(
    private api: ApiServiceService,
    private router: Router,
    private fileTransfer: FileTransfer,
    private file: File,
    private navCtrl: NavController,
    private ionTabs: IonTabs,
    private toastController: ToastController
  ) {}

  GetAllJadwal() {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Sesi Anda Telah Habis, Silahkan Login.');
      this.router.navigateByUrl('login');
    } else {
      this.api.getJadwalDosen(token).subscribe(
        (response: any) => {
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
          try {
            const fileName = 'data.csv';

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

            const toast = await this.toastController.create({
              message: 'Data Berhasil di Simpan pada Documents/data.csv',
              duration: 2000,
            });
            toast.present();
          } catch (error: any) {
            const toast = await this.toastController.create({
              message: 'Kesalahan',
              duration: 2000,
            });
            toast.present();
          }
        },
        async (error) => {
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


  ngOnInit() {}
}
