<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Aplikasi manajemen tugas kuliah untuk mahasiswa - catat, kelola, dan selesaikan tugas dengan mudah">
  <title>TaskMate – Manajemen Tugas Kuliah</title>
  @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body>
  <div class="wrapper">

    <!-- HEADER -->
    <header class="app-header">
      <div class="badge">
        <span>🎓</span>
        Student Task Manager
      </div>
      <h1>Kelola Tugas Kuliah<br>dengan Mudah</h1>
      <p>Catat semua deadline, tandai yang selesai, tetap produktif.</p>
    </header>

    <!-- STATS BAR -->
    <div class="stats-bar">
      <div class="stat-card">
        <span class="num" id="statTotal">0</span>
        <span class="label">Total Tugas</span>
      </div>
      <div class="stat-card">
        <span class="num" id="statPending" style="color: #f59e0b;">0</span>
        <span class="label">Belum Selesai</span>
      </div>
      <div class="stat-card">
        <span class="num" id="statDone" style="color: #10b981;">0</span>
        <span class="label">Selesai</span>
      </div>
    </div>

    <!-- FORM TAMBAH TUGAS -->
    <div class="form-card">
      <h2>
        <span class="icon">✏️</span>
        Tambah Tugas Baru
      </h2>

      <form id="taskForm" autocomplete="off">
        <div class="form-grid">
          <div class="form-group">
            <label for="namaTugas">Nama Tugas</label>
            <input type="text" id="namaTugas" placeholder="Contoh: Laporan Praktikum" required>
          </div>
          <div class="form-group">
            <label for="mataKuliah">Mata Kuliah</label>
            <input type="text" id="mataKuliah" placeholder="Contoh: Pemrograman Web" required>
          </div>
        </div>
        <div class="form-group" style="margin-bottom: 1.25rem;">
          <label for="deadline">Deadline</label>
          <input type="date" id="deadline" required>
        </div>
        <button type="submit" class="btn-submit" id="submitBtn">
          <span>➕</span> Tambah Tugas
        </button>
      </form>
    </div>

    <!-- FILTER TABS -->
    <div class="filter-tabs" role="tablist">
      <button class="filter-tab active" data-filter="all" role="tab">Semua</button>
      <button class="filter-tab" data-filter="belum_selesai" role="tab">⏳ Pending</button>
      <button class="filter-tab" data-filter="selesai" role="tab">✅ Selesai</button>
    </div>

    <!-- TASK LIST -->
    <div class="section-title">Daftar Tugas</div>
    <div id="taskList"></div>

  </div>
</body>
</html>