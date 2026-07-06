# 🎓 Student Task Manager — TaskMate

Aplikasi web manajemen tugas kuliah berbasis **Laravel 12** dengan antarmuka modern. Bantu mahasiswa mencatat, memantau, dan menyelesaikan tugas kuliah dengan lebih terorganisir.

---

## ✨ Fitur Utama

- 📋 **Tambah Tugas** — Catat nama tugas, mata kuliah, dan deadline dengan mudah
- ✅ **Toggle Status** — Tandai tugas sebagai selesai / belum selesai secara real-time
- 🗑️ **Hapus Tugas** — Hapus tugas yang sudah tidak diperlukan dengan animasi halus
- 📊 **Statistik Live** — Pantau total tugas, jumlah pending, dan tugas selesai
- 🔍 **Filter Tugas** — Saring tampilan berdasarkan status (Semua / Pending / Selesai)
- ⏰ **Indikator Deadline** — Peringatan visual untuk tugas yang hampir atau sudah lewat deadline
- 🌐 **RESTful API** — Endpoint API lengkap untuk operasi CRUD tugas

---

## 🛠️ Teknologi

| Layer | Teknologi |
|---|---|
| Backend | Laravel 12 (PHP ^8.2) |
| Auth API | Laravel Sanctum |
| Frontend | Blade Template + Vanilla JS |
| Build Tool | Vite |
| Database | SQLite / MySQL |

---

## 📁 Struktur Project

```
student-task-manager/
├── app/
│   ├── Http/Controllers/Api/
│   │   └── TaskController.php     # Controller CRUD tugas
│   └── Models/
│       └── Task.php               # Model Task
├── database/
│   └── migrations/
│       └── ..._create_tasks_table.php
├── resources/
│   ├── css/app.css                # Styling utama
│   ├── js/app.js                  # Logika frontend (fetch API)
│   └── views/tasks.blade.php     # Halaman utama
├── routes/
│   └── api.php                    # Definisi API routes
└── ...
```

---

## 🗄️ Struktur Database

Tabel `tasks`:

| Kolom | Tipe | Keterangan |
|---|---|---|
| `id` | bigint (PK) | Auto increment |
| `nama_tugas` | string | Nama tugas kuliah |
| `mata_kuliah` | string | Nama mata kuliah |
| `deadline` | date | Batas waktu pengerjaan |
| `status` | enum | `belum_selesai` / `selesai` |
| `created_at` | timestamp | Waktu dibuat |
| `updated_at` | timestamp | Waktu diperbarui |

---

## 🌐 API Endpoints

Base URL: `/api`

| Method | Endpoint | Deskripsi |
|---|---|---|
| `GET` | `/tasks` | Ambil semua tugas |
| `POST` | `/tasks` | Tambah tugas baru |
| `GET` | `/tasks/{id}` | Ambil detail tugas |
| `PATCH` | `/tasks/{id}` | Update tugas (termasuk status) |
| `DELETE` | `/tasks/{id}` | Hapus tugas |

### Contoh Request — Tambah Tugas

```http
POST /api/tasks
Content-Type: application/json

{
  "nama_tugas": "Laporan Praktikum",
  "mata_kuliah": "Pemrograman Web",
  "deadline": "2026-07-20"
}
```

### Contoh Response

```json
{
  "id": 1,
  "nama_tugas": "Laporan Praktikum",
  "mata_kuliah": "Pemrograman Web",
  "deadline": "2026-07-20",
  "status": "belum_selesai",
  "created_at": "2026-07-06T07:00:00.000000Z",
  "updated_at": "2026-07-06T07:00:00.000000Z"
}
```

---

## 🚀 Cara Instalasi & Menjalankan

### Prasyarat

- PHP >= 8.2
- Composer
- Node.js & NPM
- SQLite atau MySQL

### Langkah Instalasi

**1. Clone repository**
```bash
git clone https://github.com/harukato588/Pencatatan_tugas_kuliah.git
cd Pencatatan_tugas_kuliah
```

**2. Install dependensi PHP**
```bash
composer install
```

**3. Salin file environment**
```bash
cp .env.example .env
```

**4. Generate application key**
```bash
php artisan key:generate
```

**5. Konfigurasi database**

Edit file `.env` sesuai kebutuhan:

```env
# Untuk SQLite (default, mudah digunakan)
DB_CONNECTION=sqlite

# Untuk MySQL
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=student_task_manager
DB_USERNAME=root
DB_PASSWORD=
```

**6. Jalankan migrasi database**
```bash
php artisan migrate
```

**7. Install dependensi Node.js**
```bash
npm install
```

**8. Jalankan aplikasi**
```bash
# Jalankan semua sekaligus (Laravel + Vite)
composer dev

# Atau jalankan terpisah:
php artisan serve   # Backend di http://localhost:8000
npm run dev         # Frontend Vite
```

**9. Buka di browser**
```
http://localhost:8000
```

---

## 📝 Validasi Input API

Saat membuat tugas baru (`POST /api/tasks`), field yang diwajibkan:

| Field | Aturan |
|---|---|
| `nama_tugas` | required, string |
| `mata_kuliah` | required, string |
| `deadline` | required, format date |
| `status` | opsional, nilai: `belum_selesai` atau `selesai` |

---

## 👤 Author

**Iqbal Budi Nugroho**
- GitHub: [@harukato588](https://github.com/harukato588)

---

## 📄 Lisensi

Project ini dibuat untuk keperluan pembelajaran. Lisensi mengikuti [MIT License](https://opensource.org/licenses/MIT).
