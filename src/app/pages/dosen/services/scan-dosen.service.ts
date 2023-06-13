import { Injectable } from '@angular/core';
import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';

import { BarcodeScanner } from '@capacitor-community/barcode-scanner';
import { AlertController, ToastController } from '@ionic/angular';

//Serial NUmber
import { Device } from '@capacitor/device';

//Location
import { Geolocation } from '@capacitor/geolocation';
import { Router } from '@angular/router';
import { async } from '@angular/core/testing';
import { ApiServiceService } from '../../../api/api-service.service';

@Injectable({
  providedIn: 'root'
})
export class ScanDosenService {

  absen: any;
  absen_lab: any;
  absen_name: any;

  result: string | null = null;
  scanActive = false;

  //location
  latitude: number = 0;
  longitude: number = 0;

  serial = '';

  absensi = {
    latitude: 0,
    longitude: 0,
    serial_number: '',
    id_tml: '',
  };

  constructor(
    private api: ApiServiceService,
    private alertController: AlertController,
    private router: Router,
    private toastController: ToastController
  ) {}

  ngOnDestroy(): void {
    this.stopScanner();
  }

  async ionViewDidEnter() {
    const allowed = this.checkPermission();

    if (!allowed) {
      BarcodeScanner.prepare();
      this.router.navigate(['tabs-dosen/home-dosen']);
    } else {
      this.startScanner();
      this.getSerialNumber();
      this.getCurrentLocation();
    }
  }

  async startScanner() {
    this.scanActive = true;
    await BarcodeScanner.hideBackground();
    const result = await BarcodeScanner.startScan();

    if (result.hasContent) {
      this.result = result.content;

      const token = localStorage.getItem('token');
      if (!token) {
        alert('Sesi Anda Telah Habis, Silahkan Login.');
        localStorage.removeItem('token');
        this.router.navigateByUrl('login');
      } else {
        try {
          this.api.getBeforeAbsenDosen(token, result.content).subscribe(
            async (response: any) => {
              this.absen = response.data.ket[0].course;
              this.absen_lab = response.data.ket[0].room;
              this.absen_name = response.data.ket[0].name;

              const alert = await this.alertController.create({
                header: 'Konfirmasi',
                message:
                  'Apakah Anda benar-benar ingin melakukan Absensi pada Lab ' +
                  this.absen_lab +
                  ' dan Mata Kuliah ' +
                  this.absen +
                  ' dengan Dosen ' +
                  this.absen_name,
                buttons: [
                  {
                    text: 'Batal',
                    role: 'cancel',
                    handler: async () => {
                      // Navigasi ke halaman "Home"
                      this.router.navigate(['tabs-dosen/home-dosen']);

                      // Tampilkan pesan toast berhasil
                      const toast = await this.toastController.create({
                        message: 'Anda membatalkan Absensi',
                        duration: 2000,
                      });
                      toast.present();
                      this.stopScanner();
                    },
                  },
                  {
                    text: 'Ya',
                    handler: async () => {
                      this.absensi.id_tml = result.content;
                      this.absensi.latitude = this.latitude;
                      this.absensi.longitude = this.longitude;
                      this.absensi.serial_number = this.serial;

                      try {
                        this.api.absenDosen(this.absensi, token).subscribe(
                          async (data: any) => {
                            const toast = await this.toastController.create({
                              message: 'Anda berhasil melakukan pemindaian',
                              duration: 2000,
                            });
                            toast.present();
                            this.stopScanner();

                            // Navigasi ke halaman "Dashboard Mahasiswa"
                            this.router.navigate([
                              'tabs-dosen/dashboard-dosen',
                            ]);
                          },
                          async (err) => {
                            const toast = await this.toastController.create({
                              message: err.error.data.ket,
                              duration: 2000,
                            });
                            toast.present();
                            this.stopScanner();

                            this.router.navigate(['tabs-dosen/home-dosen']);
                          }
                        );
                      } catch (error) {}
                    },
                  },
                ],
              });

              await alert.present();
              this.stopScanner();
            },
            async (err) => {
              const toast = await this.toastController.create({
                message: err.error.data.ket,
                duration: 2000,
              });
              toast.present();
              this.stopScanner();

              this.router.navigate(['tabs-dosen/home-dosen']);
            }
          );
        } catch (error) {}
      }
    }
  }

  // async checkPermission() {

  //   return new Promise(async (resolve, reject) => {
  //     const status = await BarcodeScanner.checkPermission({ force: true });
  //     const locationStatus = await Geolocation.checkPermissions();
  //     if (status.granted && locationStatus.location === 'granted') {
  //       resolve(true);
  //     } else if (status.denied || locationStatus.location === 'denied') {
  //       const alert = await this.alertController.create({
  //         header: 'No Permission',
  //         message: 'Tolong Ijinkan Kamera',
  //         buttons: [
  //           {
  //             text: 'No',
  //             role: 'cancel',
  //           },
  //           {
  //             text: 'Open Settings',
  //             handler: () => {
  //               BarcodeScanner.openAppSettings, resolve(false);
  //             },
  //           },
  //         ],
  //       });
  //     } else {
  //       resolve(false);
  //     }
  //   });
  // }

  async checkPermission() {
    const status = await BarcodeScanner.checkPermission({ force: true });
    const locationStatus = await Geolocation.checkPermissions();
  
    if (status.granted && locationStatus.location === 'granted') {
      return true;
    } else if (status.denied || locationStatus.location === 'denied') {
      const alert = await this.alertController.create({
        header: 'No Permission',
        message: 'Please allow camera and location access',
        buttons: [
          {
            text: 'No',
            role: 'cancel',
          },
          {
            text: 'Open Settings',
            handler: () => {
              BarcodeScanner.openAppSettings(); // Open app settings for the user to grant permissions
            },
          },
        ],
      });
  
      await alert.present();
      return false;
    } else {
      return false;
    }
  }

  
  stopScanner() {
    BarcodeScanner.stopScan();
    this.scanActive = false;
  }

  async getSerialNumber() {
    try {
      const info = await Device.getId();
      this.serial = info.identifier;
    } catch (error) {}
  }

  async getCurrentLocation() {
    try {
      const position = await Geolocation.getCurrentPosition();
      this.latitude = position.coords.latitude;
      this.longitude = position.coords.longitude;
    } catch (error) {}
  }
}
