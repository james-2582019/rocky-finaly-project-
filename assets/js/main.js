// 1. Tombol menu untuk layar HP
const tombolMenu = document.getElementById("tombol-menu");
const menuHp = document.getElementById("menu-hp");

if (tombolMenu && menuHp) {
  tombolMenu.addEventListener("click", function () {
    menuHp.classList.toggle("hidden");
  });
}

// 2. Tahun otomatis di footer
const elemenTahun = document.getElementById("tahun");
if (elemenTahun) {
  elemenTahun.textContent = new Date().getFullYear();
}