import './bootstrap';

const API_URL = '/api/tasks';

const taskForm = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const submitBtn = document.getElementById('submitBtn');

let allTasks = [];
let currentFilter = 'all';

// ===== LOAD TASKS =====
async function loadTasks() {
  taskList.innerHTML = `<div class="loading"><div class="spinner"></div><p>Memuat tugas...</p></div>`;

  try {
    const res = await fetch(API_URL);
    allTasks = await res.json();
    updateStats();
    renderTasks();
  } catch (err) {
    taskList.innerHTML = `<div class="empty-state"><span class="empty-icon">⚠️</span><p>Gagal memuat data</p><small>Pastikan server berjalan dengan benar</small></div>`;
  }
}

// ===== UPDATE STATS =====
function updateStats() {
  const total = allTasks.length;
  const done = allTasks.filter(t => t.status === 'selesai').length;
  const pending = total - done;

  document.getElementById('statTotal').textContent = total;
  document.getElementById('statDone').textContent = done;
  document.getElementById('statPending').textContent = pending;
}

// ===== RENDER TASKS =====
function renderTasks() {
  const filtered = currentFilter === 'all'
    ? allTasks
    : allTasks.filter(t => t.status === currentFilter);

  if (filtered.length === 0) {
    const emptyMsg = currentFilter === 'selesai'
      ? 'Belum ada tugas yang diselesaikan'
      : currentFilter === 'belum_selesai'
      ? 'Semua tugas sudah selesai! 🎉'
      : 'Belum ada tugas. Tambahkan tugas pertamamu!';
    taskList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">${currentFilter === 'selesai' ? '🏆' : '📭'}</span>
        <p>${emptyMsg}</p>
        <small>Gunakan form di atas untuk menambahkan tugas baru</small>
      </div>`;
    return;
  }

  taskList.innerHTML = '';
  filtered.forEach(task => {
    const isDone = task.status === 'selesai';
    const card = document.createElement('div');
    card.className = 'task-card' + (isDone ? ' done' : '');
    card.dataset.id = task.id;

    const deadlineInfo = getDeadlineInfo(task.deadline);

    card.innerHTML = `
      <div class="task-check" onclick="toggleStatus(${task.id}, '${task.status}')" title="${isDone ? 'Tandai belum selesai' : 'Tandai selesai'}">
        ${isDone ? '✓' : ''}
      </div>
      <div class="task-info">
        <div class="task-name">${escapeHtml(task.nama_tugas)}</div>
        <div class="task-meta">
          <span class="task-course">📖 ${escapeHtml(task.mata_kuliah)}</span>
          <span class="task-deadline ${deadlineInfo.cls}">📅 ${deadlineInfo.label}</span>
        </div>
      </div>
      <div class="task-actions">
        <button class="btn-icon btn-done" onclick="toggleStatus(${task.id}, '${task.status}')" title="${isDone ? 'Batalkan' : 'Selesai'}">
          ${isDone ? '↩️' : '✅'}
        </button>
        <button class="btn-icon btn-delete" onclick="deleteTask(${task.id})" title="Hapus tugas">🗑️</button>
      </div>
    `;

    taskList.appendChild(card);
  });
}

// ===== DEADLINE HELPER =====
function getDeadlineInfo(deadlineStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(deadlineStr);
  deadline.setHours(0, 0, 0, 0);
  const diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));

  const formatted = deadline.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });

  if (diff < 0) return { label: `Lewat ${formatted}`, cls: 'overdue' };
  if (diff === 0) return { label: 'Hari ini!', cls: 'soon' };
  if (diff <= 3) return { label: `${diff} hari lagi`, cls: 'soon' };
  return { label: formatted, cls: '' };
}

// ===== ESCAPE HTML =====
function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ===== ADD TASK =====
taskForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const newTask = {
    nama_tugas: document.getElementById('namaTugas').value.trim(),
    mata_kuliah: document.getElementById('mataKuliah').value.trim(),
    deadline: document.getElementById('deadline').value,
  };

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span class="spinner" style="width:18px;height:18px;border-width:2px;margin:0"></span> Menyimpan...';

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify(newTask),
    });

    if (res.ok) {
      taskForm.reset();
      await loadTasks();
    }
  } catch (err) {
    alert('Gagal menambahkan tugas. Coba lagi.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<span>➕</span> Tambah Tugas';
  }
});

// ===== TOGGLE STATUS =====
window.toggleStatus = async function(id, currentStatus) {
  const newStatus = currentStatus === 'selesai' ? 'belum_selesai' : 'selesai';

  // Optimistic update
  const card = document.querySelector(`.task-card[data-id="${id}"]`);
  if (card) {
    card.style.opacity = '0.5';
    card.style.transition = 'opacity 0.2s';
  }

  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
      },
      body: JSON.stringify({ status: newStatus }),
    });
    await loadTasks();
  } catch (err) {
    if (card) card.style.opacity = '1';
    alert('Gagal memperbarui status.');
  }
};

// ===== DELETE TASK =====
window.deleteTask = async function(id) {
  const card = document.querySelector(`.task-card[data-id="${id}"]`);
  if (card) {
    card.style.transform = 'translateX(20px)';
    card.style.opacity = '0';
    card.style.transition = 'all 0.25s ease';
  }

  setTimeout(async () => {
    try {
      await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
        headers: {
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content || ''
        }
      });
      await loadTasks();
    } catch (err) {
      await loadTasks();
    }
  }, 250);
};

// ===== FILTER TABS =====
document.querySelectorAll('.filter-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

// ===== INIT =====
loadTasks();
