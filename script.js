console.log("JS CONNECTED");

document.addEventListener('DOMContentLoaded', function () {

  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navbar = document.querySelector('.navbar');

  // Hamburger
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', function () {
      navMenu.classList.toggle('active');
    });
  }

  // Scroll
  if (navbar) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  // STATUS TOKO
  const statusEl = document.getElementById('statusToko');

  if (statusEl) {
    const jam = new Date().getHours();

    if (jam >= 9 && jam <= 21) {
      statusEl.textContent = "🟢 Toko Buka";
    } else {
      statusEl.textContent = "🔴 Toko Tutup";
    }
  }

  // FORM
  const form = document.getElementById('orderForm');
  const message = document.getElementById('formMessage');

  console.log('FORM:', form);

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      console.log('SUBMIT KE TRIGGER');

      const nama = document.getElementById('nama').value.trim();
      const produk = document.getElementById('produk').value.trim();
      const jumlah = document.getElementById('jumlah').value.trim();

      if (nama === '' || produk === '' || jumlah === '') {
        message.textContent = "❌ Semua field wajib diisi";
        message.className = 'error';
        return;
      }

      const pesan = `Halo, saya ${nama}. Saya ingin pesan ${produk} sebanyak ${jumlah}.`;
      const nomor = '6289685885363';

      const url = `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;

      message.textContent = "⏳ Mengalihkan ke WhatsApp...";
      message.className = 'success';

      setTimeout(() => {
        window.open(url, "_blank");
      }, 800);

      form.reset();
    });
  }

});