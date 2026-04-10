// ================================================
// SOAL 4 — VALIDASI FORM PEMBELIAN
// ================================================

const form = document.getElementById('formBeli');
const successMsg = document.getElementById('successMsg');

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}
function clearError(id) {
  const el = document.getElementById(id);
  if (el) el.textContent = '';
}
function markField(field, isValid) {
  field.classList.toggle('error', !isValid);
  field.classList.toggle('valid', isValid);
}
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    let valid = true;

    // Nama Lengkap
    const nama = document.getElementById('namaLengkap');
    if (!nama.value.trim()) {
      showError('err-nama', '⚠ Nama lengkap wajib diisi.');
      markField(nama, false); valid = false;
    } else if (nama.value.trim().length < 3) {
      showError('err-nama', '⚠ Nama minimal 3 karakter.');
      markField(nama, false); valid = false;
    } else { clearError('err-nama'); markField(nama, true); }

    // Email
    const email = document.getElementById('emailPembeli');
    if (!email.value.trim()) {
      showError('err-email', '⚠ Email wajib diisi.');
      markField(email, false); valid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError('err-email', '⚠ Format email tidak valid. Contoh: nama@email.com');
      markField(email, false); valid = false;
    } else { clearError('err-email'); markField(email, true); }

    // Nomor Telepon
    const telp = document.getElementById('noTelp');
    if (!telp.value.trim()) {
      showError('err-telp', '⚠ Nomor telepon wajib diisi.');
      markField(telp, false); valid = false;
    } else if (Number(telp.value) <= 0) {
      showError('err-telp', '⚠ Nomor telepon harus berupa angka positif.');
      markField(telp, false); valid = false;
    } else { clearError('err-telp'); markField(telp, true); }

    // Kategori
    const kategori = document.getElementById('judulBuku');
    if (!kategori.value) {
      showError('err-kategori', '⚠ Silakan pilih kategori buku.');
      markField(kategori, false); valid = false;
    } else { clearError('err-kategori'); markField(kategori, true); }

    // Harga
    const harga = document.getElementById('hargaBuku');
    if (!harga.value.trim()) {
      showError('err-harga', '⚠ Harga buku wajib diisi.');
      markField(harga, false); valid = false;
    } else if (Number(harga.value) <= 0) {
      showError('err-harga', '⚠ Harga harus berupa angka positif (lebih dari 0).');
      markField(harga, false); valid = false;
    } else { clearError('err-harga'); markField(harga, true); }

    // Pengiriman (radio)
    const pengiriman = document.querySelector('input[name="pengiriman"]:checked');
    if (!pengiriman) {
      showError('err-pengiriman', '⚠ Pilih minimal satu metode pengiriman.');
      valid = false;
    } else { clearError('err-pengiriman'); }

    // Password
    const pass = document.getElementById('passwordAkun');
    if (!pass.value.trim()) {
      showError('err-pass', '⚠ Password wajib diisi.');
      markField(pass, false); valid = false;
    } else if (pass.value.length < 8) {
      showError('err-pass', '⚠ Password minimal 8 karakter.');
      markField(pass, false); valid = false;
    } else { clearError('err-pass'); markField(pass, true); }

    if (valid) {
      form.style.display = 'none';
      successMsg.style.display = 'block';
    }
  });

  // Real-time blur validation
  document.getElementById('namaLengkap').addEventListener('blur', () => {
    const el = document.getElementById('namaLengkap');
    if (!el.value.trim()) { showError('err-nama', '⚠ Nama wajib diisi.'); markField(el, false); }
    else if (el.value.trim().length < 3) { showError('err-nama', '⚠ Minimal 3 karakter.'); markField(el, false); }
    else { clearError('err-nama'); markField(el, true); }
  });
  document.getElementById('emailPembeli').addEventListener('blur', () => {
    const el = document.getElementById('emailPembeli');
    if (!el.value.trim()) { showError('err-email', '⚠ Email wajib diisi.'); markField(el, false); }
    else if (!isValidEmail(el.value.trim())) { showError('err-email', '⚠ Format email tidak valid.'); markField(el, false); }
    else { clearError('err-email'); markField(el, true); }
  });
  document.getElementById('noTelp').addEventListener('blur', () => {
    const el = document.getElementById('noTelp');
    if (!el.value.trim()) { showError('err-telp', '⚠ Nomor telepon wajib diisi.'); markField(el, false); }
    else if (Number(el.value) <= 0) { showError('err-telp', '⚠ Harus angka positif.'); markField(el, false); }
    else { clearError('err-telp'); markField(el, true); }
  });
  document.getElementById('hargaBuku').addEventListener('blur', () => {
    const el = document.getElementById('hargaBuku');
    if (!el.value.trim()) { showError('err-harga', '⚠ Harga wajib diisi.'); markField(el, false); }
    else if (Number(el.value) <= 0) { showError('err-harga', '⚠ Harga harus lebih dari 0.'); markField(el, false); }
    else { clearError('err-harga'); markField(el, true); }
  });
  document.getElementById('passwordAkun').addEventListener('blur', () => {
    const el = document.getElementById('passwordAkun');
    if (!el.value.trim()) { showError('err-pass', '⚠ Password wajib diisi.'); markField(el, false); }
    else if (el.value.length < 8) { showError('err-pass', '⚠ Minimal 8 karakter.'); markField(el, false); }
    else { clearError('err-pass'); markField(el, true); }
  });
}

// ================================================
// SOAL 4 — CART TOAST
// ================================================
function addToCart(nama, harga) {
  const toast = document.getElementById('cartToast');
  toast.textContent = `🛒 "${nama}" ditambahkan ke keranjang!`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ================================================
// SOAL 5 — KATALOG DINAMIS DOM
// ================================================

// Array of object — minimal 4 item
let katalogBuku = [
  { id: 1, judul: 'Lautan Bercerita',  penulis: 'Leila S. Chudori',   kategori: 'Fiksi',     harga: 115000 },
  { id: 2, judul: 'The Shallows',      penulis: 'Nicholas Carr',      kategori: 'Teknologi', harga: 145000 },
  { id: 3, judul: 'Filosofi Teras',    penulis: 'Henry Manampiring',  kategori: 'Self-Help', harga: 113000  },
  { id: 4, judul: 'Wabah dan Pandemi', penulis: 'Meera Senthilingham', kategori: 'Sains',    harga: 85000  },
  { id: 5, judul: 'The Powe of Habit', penulis: 'Charles Duhigg',      kategori: 'Non-Fiksi', harga: 110000  },
];
let nextId = 6;

// Render katalog
function renderKatalog() {
  const grid = document.getElementById('katalogGrid');
  const emptyMsg = document.getElementById('emptyKatalog');
  if (!grid) return;

  grid.innerHTML = '';

  if (katalogBuku.length === 0) {
    emptyMsg.style.display = 'block';
    return;
  }
  emptyMsg.style.display = 'none';

  katalogBuku.forEach((buku, index) => {
    const item = document.createElement('div');
    item.className = 'katalog-item';
    item.style.animationDelay = (index * 0.07) + 's';
    item.innerHTML = `
      <button class="btn-delete" onclick="hapusBuku(${buku.id})" title="Hapus buku">🗑</button>
      <span class="katalog-item-cat">${buku.kategori}</span>
      <h3 class="katalog-item-judul">${escapeHtml(buku.judul)}</h3>
      <p class="katalog-item-penulis">✍️ ${escapeHtml(buku.penulis)}</p>
      <p class="katalog-item-harga">Rp ${buku.harga.toLocaleString('id-ID')}</p>
    `;
    grid.appendChild(item);
  });
}

// Tambah buku
function tambahBuku() {
  const judul   = document.getElementById('addJudul');
  const penulis = document.getElementById('addPenulis');
  const kat     = document.getElementById('addKategori');
  const harga   = document.getElementById('addHarga');
  let valid = true;

  if (!judul.value.trim()) {
    document.getElementById('err-addJudul').textContent = '⚠ Judul wajib diisi.';
    valid = false;
  } else { document.getElementById('err-addJudul').textContent = ''; }

  if (!penulis.value.trim()) {
    document.getElementById('err-addPenulis').textContent = '⚠ Penulis wajib diisi.';
    valid = false;
  } else { document.getElementById('err-addPenulis').textContent = ''; }

  if (!harga.value || Number(harga.value) <= 0) {
    document.getElementById('err-addHarga').textContent = '⚠ Masukkan harga yang valid.';
    valid = false;
  } else { document.getElementById('err-addHarga').textContent = ''; }

  if (!valid) return;

  katalogBuku.push({
    id: nextId++,
    judul: judul.value.trim(),
    penulis: penulis.value.trim(),
    kategori: kat.value,
    harga: parseInt(harga.value)
  });

  judul.value = '';
  penulis.value = '';
  harga.value = '';
  renderKatalog();
  showToast('✅ Buku berhasil ditambahkan ke katalog!');
}

// Hapus buku
function hapusBuku(id) {
  if (!confirm('Apakah Anda yakin ingin menghapus buku ini?')) return;
  katalogBuku = katalogBuku.filter(b => b.id !== id);
  renderKatalog();
  showToast('🗑 Buku telah dihapus dari katalog.');
}

// Escape HTML (keamanan)
function escapeHtml(text) {
  const div = document.createElement('div');
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}

// Toast notifikasi
function showToast(msg) {
  const toast = document.getElementById('cartToast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ================================================
// HAMBURGER MENU MOBILE
// ================================================
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

// ================================================
// SCROLL SPY — ACTIVE NAV LINK
// ================================================
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) current = section.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) link.classList.add('active');
  });
});

// ================================================
// INIT
// ================================================
document.addEventListener('DOMContentLoaded', () => {
  renderKatalog();
});