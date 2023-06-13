import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ScanMahasiswaPageRoutingModule } from './scan-mahasiswa-routing.module';
import { CUSTOM_ELEMENTS_SCHEMA } from "@angular/core";
import { ScanMahasiswaPage } from './scan-mahasiswa.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ScanMahasiswaPageRoutingModule
  ],
  declarations: [ScanMahasiswaPage],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class ScanMahasiswaPageModule {}
