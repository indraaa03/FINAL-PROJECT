/* =========================================================
   PESONA PULAU BELITUNG — GLOBAL SCRIPT
   1. Responsive Navbar Toggle
   2. Form Validation (kontak.html)
   3. Dynamic Greeting berdasarkan jam (index.html)
   4. Image Lightbox / Modal (galeri.html)
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavbarToggle();
  initFormValidation();
  initReservationForm();
  initDynamicGreeting();
  initGalleryLightbox();
});

/* ---------------------------------------------------------
   1. RESPONSIVE NAVBAR TOGGLE
   Membuka/menutup menu hamburger untuk tampilan mobile,
   serta menandai link aktif sesuai halaman yang sedang dibuka.
--------------------------------------------------------- */
function initNavbarToggle() {
  const toggleBtn = document.querySelector('.navbar__toggle');
  const navLinks = document.querySelector('.navbar__links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    toggleBtn.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Tutup menu saat salah satu link diklik (khusus mobile)
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('is-open');
      toggleBtn.classList.remove('is-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Tandai link navbar yang sesuai dengan halaman aktif saat ini
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  navLinks.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('is-active');
    }
  });
}

/* ---------------------------------------------------------
   2. FORM VALIDATION (kontak.html)
   Memastikan field Nama, Email, dan Pesan tidak kosong,
   serta format email valid, sebelum form dianggap terkirim.
--------------------------------------------------------- */
function initFormValidation() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  const statusBox = form.querySelector('.form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = [
      { el: form.querySelector('#name'), rule: (v) => v.trim().length > 1, message: 'Nama wajib diisi (minimal 2 karakter).' },
      { el: form.querySelector('#email'), rule: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: 'Masukkan alamat email yang valid.' },
      { el: form.querySelector('#message'), rule: (v) => v.trim().length > 5, message: 'Pesan wajib diisi (minimal 6 karakter).' },
    ];

    let isValid = true;

    fields.forEach(({ el, rule, message }) => {
      if (!el) return;
      const fieldWrap = el.closest('.form-field');
      const errorEl = fieldWrap.querySelector('.form-field__error');
      const valid = rule(el.value);

      fieldWrap.classList.toggle('has-error', !valid);
      if (errorEl) errorEl.textContent = message;

      if (!valid) isValid = false;
    });

    if (!statusBox) return;

    if (isValid) {
      statusBox.textContent = `Terima kasih, ${form.querySelector('#name').value.trim()}! Pesan Anda sudah kami terima dan tim kami akan segera menghubungi Anda.`;
      statusBox.className = 'form-status is-success';
      form.reset();
    } else {
      statusBox.textContent = 'Mohon periksa kembali, ada isian yang belum lengkap atau belum sesuai.';
      statusBox.className = 'form-status is-error';
    }
  });

  // Hilangkan status error saat user mulai mengetik ulang
  form.querySelectorAll('input, textarea').forEach((input) => {
    input.addEventListener('input', () => {
      input.closest('.form-field').classList.remove('has-error');
    });
  });
}

/* ---------------------------------------------------------
   2b. RESERVATION FORM VALIDATION (reservasi.html)
   Memastikan Nama, Email, dan Rute Ekspedisi terisi sebelum
   jadwal ekspedisi dianggap berhasil diamankan. Pesan bersifat opsional.
--------------------------------------------------------- */
function initReservationForm() {
  const form = document.querySelector('#reservation-form');
  if (!form) return;

  const statusBox = form.querySelector('.form-status');

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = [
      { el: form.querySelector('#res-name'), rule: (v) => v.trim().length > 1, message: 'Nama penjelajah wajib diisi (minimal 2 karakter).' },
      { el: form.querySelector('#res-email'), rule: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), message: 'Masukkan alamat email yang valid.' },
      { el: form.querySelector('#res-route'), rule: (v) => v !== '', message: 'Pilih salah satu rute ekspedisi.' },
    ];

    let isValid = true;

    fields.forEach(({ el, rule, message }) => {
      if (!el) return;
      const fieldWrap = el.closest('.form-field');
      const errorEl = fieldWrap.querySelector('.form-field__error');
      const valid = rule(el.value);

      fieldWrap.classList.toggle('has-error', !valid);
      if (errorEl) errorEl.textContent = message;

      if (!valid) isValid = false;
    });

    if (!statusBox) return;

    if (isValid) {
      const routeText = form.querySelector('#res-route').selectedOptions[0].textContent;
      statusBox.textContent = `Jadwal ekspedisi "${routeText}" berhasil diamankan! Tim kami akan mengirim konfirmasi ke email Anda.`;
      statusBox.className = 'form-status is-success';
      form.reset();
    } else {
      statusBox.textContent = 'Mohon lengkapi nama, email, dan rute ekspedisi terlebih dahulu.';
      statusBox.className = 'form-status is-error';
    }
  });

  form.querySelectorAll('input, select, textarea').forEach((input) => {
    input.addEventListener('input', () => {
      input.closest('.form-field').classList.remove('has-error');
    });
    input.addEventListener('change', () => {
      input.closest('.form-field').classList.remove('has-error');
    });
  });
}

/* ---------------------------------------------------------
   3. DYNAMIC GREETING (index.html)
   Menampilkan sapaan otomatis pada hero section berdasarkan
   jam perangkat pengunjung.
--------------------------------------------------------- */
function initDynamicGreeting() {
  const greetingEl = document.querySelector('#dynamic-greeting');
  if (!greetingEl) return;

  const hour = new Date().getHours();
  let greeting;

  if (hour >= 4 && hour < 11) {
    greeting = 'Selamat pagi';
  } else if (hour >= 11 && hour < 15) {
    greeting = 'Selamat siang';
  } else if (hour >= 15 && hour < 18) {
    greeting = 'Selamat sore';
  } else {
    greeting = 'Selamat malam';
  }

  greetingEl.textContent = `${greeting}, penjelajah!`;
}

/* ---------------------------------------------------------
   4. IMAGE LIGHTBOX / MODAL (galeri.html)
   Menampilkan gambar galeri dalam mode preview besar
   saat thumbnail diklik.
--------------------------------------------------------- */
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('#lightbox');

  if (!galleryItems.length || !lightbox) return;

  const lightboxImg = lightbox.querySelector('#lightbox-img');
  const lightboxCaption = lightbox.querySelector('#lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox__close');

  function openLightbox(imgEl) {
    const fullSrc = imgEl.getAttribute('data-full') || imgEl.getAttribute('src');
    lightboxImg.setAttribute('src', fullSrc);
    lightboxImg.setAttribute('alt', imgEl.getAttribute('alt') || '');
    lightboxCaption.textContent = imgEl.getAttribute('data-caption') || imgEl.getAttribute('alt') || '';
    lightbox.classList.add('is-active');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-active');
    document.body.style.overflow = '';
  }

  galleryItems.forEach((item) => {
    const img = item.querySelector('img');
    item.addEventListener('click', () => openLightbox(img));
  });

  closeBtn.addEventListener('click', closeLightbox);

  // Klik di area gelap luar gambar juga menutup lightbox
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  // Tutup dengan tombol Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && lightbox.classList.contains('is-active')) {
      closeLightbox();
    }
  });
}
