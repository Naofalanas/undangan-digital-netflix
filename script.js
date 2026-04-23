/* ============================================================
   WEDDING INVITATION — script.js
   ============================================================ */

/* ========================
   PETAL GENERATOR
   ======================== */
const PETAL_COLORS = ['#f5c4d0', '#f9dde5', '#e8c4dc', '#f0b8a8', '#fbe0c8', '#e8d8b8'];

function createPetals(containerId, count) {
  const container = document.getElementById(containerId);
  if (!container) return;
  for (let i = 0; i < count; i++) {
    const p = document.createElement('div');
    p.className = 'petal';
    const size = 7 + Math.random() * 9;
    p.style.cssText = [
      `left: ${Math.random() * 100}%`,
      `top: -${size + 5}px`,
      `width: ${size}px`,
      `height: ${size * 1.45}px`,
      `background: ${PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]}`,
      `animation-duration: ${4.5 + Math.random() * 5.5}s`,
      `animation-delay: ${Math.random() * 8}s`,
      `transform: rotate(${Math.random() * 360}deg)`,
      `opacity: 0`
    ].join(';');
    container.appendChild(p);
  }
}

/* ========================
   PAGE TRANSITION
   ======================== */
function enterRoom() {
  const p1 = document.getElementById('page1');
  const p2 = document.getElementById('page2');

  p1.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
  p1.style.opacity = '0';
  p1.style.transform = 'scale(0.96)';
  p1.style.pointerEvents = 'none';

  setTimeout(() => {
    p1.style.display = 'none';
    p2.classList.remove('hidden');
    p2.classList.add('visible');
    createPetals('room-petals', 12);
  }, 650);
}

/* ========================
   POPUP DATA
   ======================== */
const popupData = {

  date: {
    icon: '📅',
    title: 'Tanggal & Lokasi',
    html: `
      <div class="p-row">
        <span class="p-ico">🌸</span>
        <div>
          <div class="p-lbl">Akad Nikah</div>
          <div class="p-val">Kamis, 15 Oktober 2026<br>08.00 – 10.00 WIB</div>
        </div>
      </div>
      <div class="p-row">
        <span class="p-ico">✨</span>
        <div>
          <div class="p-lbl">Resepsi</div>
          <div class="p-val">Kamis, 15 Oktober 2026<br>11.00 – 16.00 WIB</div>
        </div>
      </div>
      <div class="p-row">
        <span class="p-ico">🏛️</span>
        <div>
          <div class="p-lbl">Lokasi</div>
          <div class="p-val"><strong>Grand Ballroom Mulia</strong><br>Jl. Gatot Subroto Kav. 36–38<br>Jakarta Selatan, DKI Jakarta</div>
        </div>
      </div>
      <div class="p-row">
        <span class="p-ico">📖</span>
        <div>
          <div class="p-lbl">Kalender Hijriyah</div>
          <div class="p-val">3 Rabiul Akhir 1448 H</div>
        </div>
      </div>
      <button class="map-btn" onclick="window.open('https://maps.google.com','_blank')">📍 Buka di Google Maps</button>
    `
  },

  dress: {
    icon: '👗',
    title: 'Dress Code',
    html: `
      <div style="text-align:center;margin-bottom:13px">
        <span class="dc-chip">🎨 Sage Green &amp; Ivory</span>
      </div>
      <div class="p-row">
        <span class="p-ico">👔</span>
        <div>
          <div class="p-lbl">Pria</div>
          <div class="p-val">Kemeja atau batik formal warna sage green, krem, atau putih gading. Hindari warna terlalu mencolok.</div>
        </div>
      </div>
      <div class="p-row">
        <span class="p-ico">👘</span>
        <div>
          <div class="p-lbl">Wanita</div>
          <div class="p-val">Kebaya, gamis, atau dress elegan bernuansa sage green atau ivory. Nuansa lembut dan elegan sangat dianjurkan.</div>
        </div>
      </div>
      <div class="warn-chip">
        ⚠️ Mohon hindari warna putih bersih dan hitam pekat agar tidak menyerupai mempelai.
      </div>
    `
  },

  love: {
    icon: '💕',
    title: 'Love Story',
    html: `
      <div class="ls-entry">
        <div class="ls-year">2019 — Pertemuan Pertama</div>
        <div class="ls-text">Sebuah seminar kampus mempertemukan dua jiwa. Satu pandang yang tak sengaja, satu senyum yang tak terlupakan.</div>
      </div>
      <div class="ls-entry">
        <div class="ls-year">2020 — Sahabat Sejati</div>
        <div class="ls-text">Dari teman biasa tumbuh menjadi sahabat terdekat. Setiap hari terasa ringan, setiap cerita terasa berharga.</div>
      </div>
      <div class="ls-entry">
        <div class="ls-year">2022 — Mengungkapkan Rasa</div>
        <div class="ls-text">Dengan sepucuk surat tulisan tangan dan setangkai bunga, Rizky memberanikan diri mengungkapkan perasaannya.</div>
      </div>
      <div class="ls-entry">
        <div class="ls-year">2024 — Lamaran</div>
        <div class="ls-text">Di bawah langit senja yang hangat, ia bertanya dan ia menjawab "ya" dengan air mata bahagia.</div>
      </div>
      <div class="ls-entry">
        <div class="ls-year">2026 — Menuju Pelaminan 🤍</div>
        <div class="ls-text">Dengan izin Allah dan restu kedua orang tua, kami siap melangkah bersama dalam ikatan yang suci dan abadi.</div>
      </div>
    `
  },

  about: {
    icon: '🤵👰',
    title: 'Tentang Kami',
    html: `
      <div class="p-row">
        <span class="p-ico">👰</span>
        <div>
          <div class="p-lbl">Mempelai Wanita</div>
          <div class="p-val">
            <strong>Anastasia Putri Dewi</strong><br>
            Putri dari Bapak Hendra Wijaya<br>
            &amp; Ibu Lestari Handayani<br>
            <span style="font-size:11px;color:#a07830">Jakarta, 14 Februari 1998</span>
          </div>
        </div>
      </div>
      <div class="about-divider"></div>
      <div class="p-row">
        <span class="p-ico">🤵</span>
        <div>
          <div class="p-lbl">Mempelai Pria</div>
          <div class="p-val">
            <strong>Rizky Fadhil Rahman</strong><br>
            Putra dari Bapak Sudirman Rahman<br>
            &amp; Ibu Wulandari Sari<br>
            <span style="font-size:11px;color:#a07830">Bandung, 3 Maret 1996</span>
          </div>
        </div>
      </div>
    `
  },

  gallery: {
    icon: '🖼️',
    title: 'Galeri Foto',
    html: `
      <div class="gallery-grid">
        <div class="gallery-item">🌸</div>
        <div class="gallery-item">💑</div>
        <div class="gallery-item">🌿</div>
        <div class="gallery-item">💍</div>
      </div>
      <p class="gallery-caption">
        📸 Foto pre-wedding segera hadir...
      </p>
    `
  },

  gift: {
    icon: '🎁',
    title: 'Wedding Gift',
    html: `
      <p style="color:#a07830;font-size:12.5px;margin-bottom:13px;line-height:1.6">
        Doa tulus dan kehadiran Anda adalah hadiah paling berharga bagi kami. 
        Namun jika ingin memberikan tanda kasih, berikut rekening kami:
      </p>
      <div class="bank-box">
        <div class="bank-name">🏦 Bank BCA</div>
        <div class="acct-num">1234 5678 90</div>
        <div class="acct-holder">a.n. Anastasia Putri Dewi</div>
        <button class="copy-btn" onclick="copyAccount(this, '1234567890')">📋 Salin Nomor Rekening</button>
      </div>
      <div class="bank-box">
        <div class="bank-name">🏦 Bank Mandiri</div>
        <div class="acct-num">0987 6543 21</div>
        <div class="acct-holder">a.n. Rizky Fadhil Rahman</div>
        <button class="copy-btn" onclick="copyAccount(this, '0987654321')">📋 Salin Nomor Rekening</button>
      </div>
    `
  },

  rsvp: {
    icon: '✉️',
    title: 'Konfirmasi Kehadiran',
    html: `
      <p style="color:#a07830;font-size:12.5px;margin-bottom:13px;line-height:1.6">
        Mohon konfirmasi kehadiran Anda paling lambat <strong>1 Oktober 2026</strong> 🙏
      </p>
      <input  class="p-input"    id="rv-name"   type="text"  placeholder="Nama lengkap Anda">
      <select class="p-select"   id="rv-attend">
        <option value="">— Konfirmasi kehadiran —</option>
        <option value="hadir">✅ Insya Allah hadir</option>
        <option value="tidak">❌ Mohon maaf, tidak hadir</option>
        <option value="ragu">🤔 Masih belum pasti</option>
      </select>
      <select class="p-select"   id="rv-count">
        <option value="">— Jumlah tamu —</option>
        <option>1 orang</option>
        <option>2 orang</option>
        <option>3 orang</option>
        <option>4 orang</option>
        <option>5+ orang</option>
      </select>
      <textarea class="p-textarea" id="rv-msg" placeholder="Pesan atau ucapan singkat (opsional)"></textarea>
      <button class="p-btn" onclick="submitRSVP()">✦ Kirim Konfirmasi ✦</button>
      <div id="rsvp-feedback"></div>
    `
  },

  rundown: {
    icon: '📋',
    title: 'Rundown Acara',
    html: `
      <div class="tl-row">
        <div class="tl-time">08.00</div>
        <div><div class="tl-ev">Akad Nikah</div><div class="tl-desc">Prosesi ijab kabul & pembacaan doa</div></div>
      </div>
      <div class="tl-row">
        <div class="tl-time">09.30</div>
        <div><div class="tl-ev">Sesi Foto Keluarga</div><div class="tl-desc">Foto bersama keluarga inti & kerabat dekat</div></div>
      </div>
      <div class="tl-row">
        <div class="tl-time">11.00</div>
        <div><div class="tl-ev">Resepsi Dibuka</div><div class="tl-desc">Penyambutan tamu undangan</div></div>
      </div>
      <div class="tl-row">
        <div class="tl-time">12.00</div>
        <div><div class="tl-ev">Makan Siang Prasmanan</div><div class="tl-desc">Hiburan & sajian kuliner</div></div>
      </div>
      <div class="tl-row">
        <div class="tl-time">13.30</div>
        <div><div class="tl-ev">Hiburan Live Music</div><div class="tl-desc">Penampilan spesial & games</div></div>
      </div>
      <div class="tl-row">
        <div class="tl-time">15.00</div>
        <div><div class="tl-ev">Sesi Foto Bersama Tamu</div><div class="tl-desc">Ramah tamah & foto kenangan</div></div>
      </div>
      <div class="tl-row">
        <div class="tl-time">16.00</div>
        <div><div class="tl-ev">Acara Selesai</div><div class="tl-desc">Terima kasih telah hadir 🙏</div></div>
      </div>
    `
  }

};

/* ========================
   POPUP FUNCTIONS
   ======================== */
function showPopup(key) {
  const data = popupData[key];
  if (!data) return;

  document.getElementById('popup-icon').textContent  = data.icon;
  document.getElementById('popup-title').textContent = data.title;
  document.getElementById('popup-body').innerHTML    = data.html;

  const card = document.getElementById('popup-card');
  card.style.animation = 'none';
  card.offsetHeight; // reflow
  card.style.animation = 'popupSpring 0.38s cubic-bezier(0.34,1.56,0.64,1) forwards';

  document.getElementById('overlay').classList.add('open');
  document.getElementById('popup-card').scrollTop = 0;
}

function closePopup() {
  document.getElementById('overlay').classList.remove('open');
}

function handleOverlayClick(e) {
  if (e.target === document.getElementById('overlay')) closePopup();
}

/* ========================
   RSVP SUBMIT
   ======================== */
function submitRSVP() {
  const name   = document.getElementById('rv-name')?.value.trim();
  const attend = document.getElementById('rv-attend')?.value;
  const fb     = document.getElementById('rsvp-feedback');

  if (!name || !attend) {
    fb.innerHTML = '<div class="err-msg">⚠️ Mohon isi nama dan konfirmasi kehadiran.</div>';
    return;
  }

  const msgs = {
    hadir: `Alhamdulillah! Kami sangat menantikan kehadiran ${name}. Sampai jumpa di hari istimewa kami 🎊`,
    tidak: `Terima kasih ${name} atas konfirmasinya. Doa terbaik kami selalu menyertaimu 🙏`,
    ragu:  `Baik ${name}, kami tunggu kabar baiknya ya! Semoga Allah permudah jalanmu 😊`
  };

  fb.innerHTML = `<div class="confirm-msg">✓ Terkirim!<br>${msgs[attend] || ''}</div>`;
}

/* ========================
   COPY ACCOUNT
   ======================== */
function copyAccount(btn, number) {
  navigator.clipboard.writeText(number)
    .then(() => {
      btn.textContent = '✓ Tersalin!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = '📋 Salin Nomor Rekening';
        btn.classList.remove('copied');
      }, 2200);
    })
    .catch(() => {
      // fallback
      const el = document.createElement('textarea');
      el.value = number;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      btn.textContent = '✓ Tersalin!';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.textContent = '📋 Salin Nomor Rekening';
        btn.classList.remove('copied');
      }, 2200);
    });
}

/* ========================
   INIT
   ======================== */
document.addEventListener('DOMContentLoaded', () => {
  createPetals('petals-layer', 16);
});
