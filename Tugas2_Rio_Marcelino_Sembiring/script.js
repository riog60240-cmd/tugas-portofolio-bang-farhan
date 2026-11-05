// Menampilkan tahun berjalan pada footer.
document.getElementById("tahun").textContent = new Date().getFullYear();

// Menampilkan Bootstrap Alert ketika tombol kontak diklik.
const tombolKontak = document.getElementById("tombolKontak");
const wadahAlert = document.getElementById("wadahAlert");

tombolKontak.addEventListener("click", function () {
  wadahAlert.innerHTML = `
    <div class="col-12 col-lg-8">
      <div class="alert alert-info alert-dismissible fade show mb-0" role="alert">
        <strong>Kontak Rio Marcelino Sembiring</strong>
        <p class="mb-1 mt-2">Email: <a href="mailto:riolino108763@gmail.com" class="alert-link">riolino108763@gmail.com</a></p>
        <p class="mb-0">WhatsApp: <a href="https://wa.me/6285261514051" target="_blank" rel="noopener noreferrer" class="alert-link">0852 6151 4051</a></p>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Tutup pemberitahuan"></button>
      </div>
    </div>`;
});

// Menutup menu hamburger setelah salah satu menu dipilih.
const menuNavigasi = document.getElementById("menuNavigasi");
document.querySelectorAll("#menuNavigasi .nav-link").forEach(function (tautan) {
  tautan.addEventListener("click", function () {
    if (menuNavigasi.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menuNavigasi).hide();
    }
  });
});
