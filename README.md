# Absensi Pratikum — Ionic Mobile App

Aplikasi absensi praktikum berbasis **Ionic + Angular + Capacitor** untuk **Dosen** dan **Mahasiswa**. Fitur utama mencakup scan QR barcode, geolokasi, riwayat absensi, dan manajemen profil. Backend menggunakan Laravel REST API dengan autentikasi JWT.

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Ionic 7 + Angular 16 |
| Native Runtime | Capacitor 5 |
| Bahasa | TypeScript |
| Autentikasi | JWT (disimpan di localStorage) |
| Build Target | Android (APK) |

---

## Fitur

**Mahasiswa**
- Login & Register
- Dashboard absensi
- Scan QR untuk absensi (kamera belakang)
- Riwayat absensi + pencarian
- Edit profil & ganti password

**Dosen**
- Login
- Dashboard & jadwal
- Scan QR untuk absensi
- Riwayat absensi mahasiswa per jadwal
- Export CSV kehadiran
- Edit profil & ganti password

---

## Prasyarat

- Node.js >= 16
- npm >= 8
- Ionic CLI: `npm install -g @ionic/cli`
- Android Studio (untuk build APK)
- JDK 17

---

## Setup & Menjalankan

### 1. Install dependencies

```bash
npm install
```

### 2. Konfigurasi URL Backend

Edit `src/environments/environment.ts`:

```ts
export const environment = {
  production: false,
  apiUrl: 'http://IP_SERVER_ANDA:8000',   // ganti dengan IP Laravel kamu
};
```

> Gunakan IP lokal (cek dengan `ip addr` atau `ipconfig`), bukan `localhost`, agar bisa diakses dari perangkat Android.

### 3. Jalankan di browser (development)

```bash
ionic serve
```

### 4. Build & jalankan di Android

```bash
ionic build
npx cap sync android
npx cap open android
```

Lalu di Android Studio klik **Run ▶**.

---

## Konfigurasi Android Studio

### Gradle & JDK

```
File → Project Structure
  → Android Gradle Plugin Version: 7.4.2

File → Settings → Build, Execution, Deployment
  → Build Tools → Gradle
  → Gradle JDK: 17
```

### Fix Error Whitelist / AllowList (Cordova Plugin)

Jika muncul error build terkait `Whitelist` di Android Studio, cari file plugin yang bermasalah dan ganti:

```java
// GANTI (lama)
import org.apache.cordova.Whitelist;
...
Whitelist whitelist = (Whitelist) gwl.invoke(webView);
shouldAllowRequest = whitelist.isUrlWhiteListed(source);

// DENGAN (baru)
import org.apache.cordova.AllowList;
...
AllowList whitelist = (AllowList) gwl.invoke(webView);
shouldAllowRequest = whitelist.isUrlAllowListed(source);
```

File biasanya ada di:
```
android/app/src/main/java/org/apache/cordova/AllowList.java
```
atau di dalam salah satu Cordova plugin di folder `android/`.

---

## AndroidManifest.xml

Pastikan `android/app/src/main/AndroidManifest.xml` memiliki konfigurasi berikut di dalam tag `<application>`:

```xml
<application
    ...
    android:requestLegacyExternalStorage="true"
    android:usesCleartextTraffic="true"
    android:networkSecurityConfig="@xml/network_security_config">
```

Dan permissions di luar tag `<application>`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
<uses-feature android:name="android.hardware.location.gps" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE" />
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" />
```

---

## Network Security Config (HTTP Lokal)

Android secara default **memblokir HTTP** (non-HTTPS) mulai API level 28+. Agar app bisa mengakses backend HTTP lokal, buat atau pastikan file `android/app/src/main/res/xml/network_security_config.xml` berisi:

```xml
<?xml version="1.0" encoding="utf-8"?>
<network-security-config>
  <domain-config cleartextTrafficPermitted="true">
    <domain includeSubdomains="true">192.168.43.85</domain>
  </domain-config>
</network-security-config>
```

> Ganti `192.168.43.85` dengan IP server Laravel kamu saat ini. IP ini biasanya berubah setiap kali hotspot dinyalakan ulang — selalu sinkronkan dengan `environment.ts`.

---

## Struktur Proyek

```
src/
├── app/
│   ├── api/
│   │   └── api-service.service.ts   # Semua pemanggilan API
│   └── pages/
│       ├── login/
│       ├── signup/
│       ├── dosen/
│       │   ├── dashboard-dosen/
│       │   ├── home-dosen/
│       │   ├── jadwal-dosen/
│       │   ├── profil-dosen/
│       │   ├── scan-dosen/
│       │   └── tabs-dosen/
│       └── mahasiswa/
│           ├── dashboard-mahasiswa/
│           ├── home-mahasiswa/
│           ├── profil-mahasiswa/
│           ├── scan-mahasiswa/
│           └── tabs-mahasiswa/
├── environments/
│   ├── environment.ts        # Development (ubah apiUrl di sini)
│   └── environment.prod.ts
android/
├── app/src/main/
│   ├── AndroidManifest.xml
│   └── res/xml/
│       └── network_security_config.xml
capacitor.config.ts
```

---

## Catatan Penting

- **IP berubah?** Setiap kali hotspot atau jaringan berganti, update `apiUrl` di `environment.ts` dan `domain` di `network_security_config.xml`, lalu jalankan ulang `ionic build && npx cap sync android`.
- **Token JWT** — Backend mengembalikan token dengan prefix `Bearer`. Token disimpan apa adanya di `localStorage` dan langsung digunakan sebagai `Authorization` header tanpa penambahan prefix ulang.
- **MySQL harus aktif** — Pastikan database MySQL menyala sebelum menjalankan Laravel, jika tidak semua endpoint akan mengembalikan 500.

---

## Repository Terkait

- Backend Laravel: [FINAL-PROJECT-LARAVEL](https://github.com/vikhatrivicika/final_project_laravel_absensi_pratikum)

---

*Proyek Final — Kolaborasi Tim Kelompok 3*
