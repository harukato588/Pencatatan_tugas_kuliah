# Student Task Manager

Aplikasi web sederhana untuk mengelola tugas kuliah — dibuat sebagai proyek Responsi Praktikum Rekayasa Web 2026.

## Deskripsi

Website ini memungkinkan pengguna untuk menambahkan, melihat, mengubah status, dan menghapus tugas kuliah. Setiap tugas memiliki informasi nama tugas, mata kuliah, deadline, dan status pengerjaan (Belum Selesai / Selesai). Semua data tersimpan permanen di database MySQL dan diakses melalui REST API.

## Teknologi yang Digunakan

| Komponen | Teknologi |
|---|---|
| Backend Framework | Laravel 12 |
| Database | MySQL |
| Front-end | Blade Template + HTML + CSS |
| Interaktivitas | JavaScript (Fetch API) |
| Build Tool | Vite |
| Bahasa Pemrograman | PHP 8.2 |

## Fitur yang Diimplementasikan

- ✅ **REST API** lengkap dengan 4 endpoint (Create, Read, Update, Delete) yang mengembalikan response dalam format JSON
- ✅ **Database MySQL** — data tugas tersimpan permanen, bukan sekadar array sementara
- ✅ **Framework Laravel** — menggunakan Eloquent ORM, Migration, Controller, dan routing bawaan Laravel
- ✅ Tampilan daftar tugas yang rapi, membedakan tugas selesai (coret + warna hijau) dan belum selesai
- ✅ Form tambah tugas baru tanpa reload halaman (AJAX/Fetch)
- ✅ Tombol untuk menandai tugas selesai dan menghapus tugas, keduanya real-time tanpa reload

## Struktur Proyek

```
student-task-manager/
├── app/
│   ├── Http/Controllers/Api/
│   │   └── TaskController.php     # Logika REST API (CRUD)
│   └── Models/
│       └── Task.php               # Model Eloquent untuk tabel tasks
├── database/
│   └── migrations/
│       └── xxxx_create_tasks_table.php   # Struktur tabel tasks
├── resources/
│   ├── views/
│   │   └── tasks.blade.php        # Halaman utama (Blade view)
│   ├── js/
│   │   └── app.js                 # Logika fetch ke API (tambah/selesai/hapus)
│   └── css/
│       └── app.css                # Styling halaman
├── routes/
│   ├── web.php                    # Route halaman (menampilkan Blade view)
│   └── api.php                    # Route REST API (JSON)
└── README.md
```

## Struktur Database (Tabel `tasks`)

| Kolom | Tipe | Keterangan |
|---|---|---|
| id | bigint | Primary key, auto increment |
| nama_tugas | string | Nama tugas kuliah |
| mata_kuliah | string | Nama mata kuliah |
| deadline | date | Tanggal deadline tugas |
| status | enum | `belum_selesai` atau `selesai` |
| created_at, updated_at | timestamp | Otomatis dari Laravel |

## Daftar Endpoint REST API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/tasks` | Mengambil semua data tugas |
| POST | `/api/tasks` | Menambahkan tugas baru |
| PATCH | `/api/tasks/{id}` | Mengubah status tugas |
| DELETE | `/api/tasks/{id}` | Menghapus tugas |

Contoh response `GET /api/tasks`:
```json
[
  {
    "id": 1,
    "nama_tugas": "Tugas Basis Data",
    "mata_kuliah": "Basis Data",
    "deadline": "2026-07-10",
    "status": "belum_selesai",
    "created_at": "2026-07-06T02:23:21.000000Z",
    "updated_at": "2026-07-06T02:23:21.000000Z"
  }
]
```

## Cara Menjalankan Proyek

### Prasyarat
- PHP 8.2+
- Composer
- Node.js & npm
- MySQL

### Langkah Instalasi

1. Clone/salin folder proyek, lalu masuk ke direktorinya
   ```bash
   cd student-task-manager
   ```

2. Install dependency PHP
   ```bash
   composer install
   ```

3. Install dependency Node.js
   ```bash
   npm install
   ```

4. Salin file environment
   ```bash
   cp .env.example .env
   ```

5. Buat database baru di MySQL
   ```sql
   CREATE DATABASE task_manager;
   ```

6. Sesuaikan konfigurasi database di file `.env`
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=task_manager
   DB_USERNAME=root
   DB_PASSWORD=
   ```

7. Generate application key
   ```bash
   php artisan key:generate
   ```

8. Jalankan migration untuk membuat tabel
   ```bash
   php artisan migrate
   ```

9. Jalankan Vite (build tool front-end), biarkan tetap berjalan di terminal ini
   ```bash
   npm run dev
   ```

10. Di terminal terpisah, jalankan server Laravel
    ```bash
    php artisan serve
    ```

11. Buka browser ke:
    ```
    http://127.0.0.1:8000
    ```

## Alur Kerja Aplikasi

1. Pengguna membuka halaman utama → Laravel merender `tasks.blade.php` lewat route di `web.php`
2. JavaScript (`app.js`) otomatis memanggil `GET /api/tasks` saat halaman dimuat, lalu menampilkan daftar tugas
3. Saat pengguna mengisi form dan submit → JS mengirim `POST /api/tasks` → Controller memvalidasi data → tersimpan ke MySQL lewat Model `Task` → tampilan diperbarui tanpa reload
4. Saat pengguna klik "Selesai" → JS mengirim `PATCH /api/tasks/{id}` → status di database diperbarui
5. Saat pengguna klik "Hapus" → JS mengirim `DELETE /api/tasks/{id}` → data dihapus dari database

## Catatan Pengembangan

- Kendala teknis yang ditemui selama pengerjaan meliputi kesalahan penulisan nama view Laravel (dot notation, bukan slash), serta memastikan koneksi database benar-benar mengarah ke MySQL (bukan SQLite default) menggunakan `php artisan config:clear` dan pengecekan lewat `php artisan tinker`.
- Proyek dikembangkan secara bertahap: HTML statis → styling CSS → interaktivitas JavaScript → REST API → integrasi database MySQL.

## Pengembangan Lebih Lanjut (Belum Diimplementasikan)

- [ ] Autentikasi & Login (agar setiap pengguna hanya mengelola tugasnya sendiri)
- [ ] Deployment ke hosting publik

## Penulis

Dibuat untuk memenuhi Tugas Responsi Praktikum Rekayasa Web 2026 — Program Studi Informatika.
