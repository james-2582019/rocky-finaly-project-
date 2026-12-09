const formDaftar = document.getElementById("form-daftar");
const inputNamaDepan = document.getElementById("nama-depan");
const inputNamaBelakang = document.getElementById("nama-belakang");
const inputNim = document.getElementById("nim");
const inputTelepon = document.getElementById("telepon");
const inputInstagram = document.getElementById("Instagram");
const inputKataSandi = document.getElementById("kata-sandi");
const tombolLihat = document.getElementById("tombol-lihat");

if (tombolLihat) {
  tombolLihat.addEventListener("click", function () {
    if (inputKataSandi.type === "password") {
      inputKataSandi.type = "text";
      tombolLihat.textContent = "Tutup";
    } else {
      inputKataSandi.type = "password";
      tombolLihat.textContent = "Lihat";
    }
  });
}

function aturStatus(input, idError, pesan) {
  const teksError = document.getElementById(idError);
  input.classList.remove("border-gray-300", "dark:border-gray-600", "border-red-500", "border-green-500");

  if (pesan !== "") {
    input.classList.add("border-red-500");
    teksError.textContent = pesan;
    teksError.classList.remove("hidden");
    return false;
  } else {
    input.classList.add("border-green-500");
    teksError.textContent = "";
    teksError.classList.add("hidden");
    return true;
  }
}

function resetTampilanForm() {
  const daftarInput = [inputNamaDepan, inputNamaBelakang, inputNim, inputTelepon, inputInstagram, inputKataSandi];
  const daftarError = ["error-nama-depan", "error-nama-belakang", "error-nim", "error-telepon", "error-Instagram", "error-kata-sandi"];

  for (let i = 0; i < daftarInput.length; i++) {
    daftarInput[i].classList.remove("border-red-500", "border-green-500");
    daftarInput[i].classList.add("border-gray-300", "dark:border-gray-600");

    const teksError = document.getElementById(daftarError[i]);
    teksError.textContent = "";
    teksError.classList.add("hidden");
  }
}

function cekNamaDepan() {
  const nilai = inputNamaDepan.value.trim();
  if (nilai === "") {
    return aturStatus(inputNamaDepan, "error-nama-depan", "Nama depan wajib diisi.");
  }
  if (nilai.length > 40) {
    return aturStatus(inputNamaDepan, "error-nama-depan", "Nama depan maksimal 40 karakter.");
  }
  return aturStatus(inputNamaDepan, "error-nama-depan", "");
}

function cekNamaBelakang() {
  const nilai = inputNamaBelakang.value.trim();
  if (nilai === "") {
    return aturStatus(inputNamaBelakang, "error-nama-belakang", "Nama belakang wajib diisi.");
  }
  if (nilai.length > 40) {
    return aturStatus(inputNamaBelakang, "error-nama-belakang", "Nama belakang maksimal 40 karakter.");
  }
  return aturStatus(inputNamaBelakang, "error-nama-belakang", "");
}

function cekNim() {
  const nilai = inputNim.value.trim();
  if (nilai === "") {
    return aturStatus(inputNim, "error-nim", "NIM wajib diisi.");
  }
  if (!/^[0-9]+$/.test(nilai)) {
    return aturStatus(inputNim, "error-nim", "NIM hanya boleh berisi angka.");
  }
  if (nilai.length > 7) {
    return aturStatus(inputNim, "error-nim", "NIM maksimal 7 digit.");
  }
  return aturStatus(inputNim, "error-nim", "");
}

function cekTelepon() {
  const nilai = inputTelepon.value.trim();
  if (nilai === "") {
    return aturStatus(inputTelepon, "error-telepon", "Nomor telepon wajib diisi.");
  }
  if (!/^[0-9]+$/.test(nilai)) {
    return aturStatus(inputTelepon, "error-telepon", "Nomor telepon hanya boleh berisi angka.");
  }
  if (nilai.length > 15) {
    return aturStatus(inputTelepon, "error-telepon", "Nomor telepon maksimal 15 digit.");
  }
  return aturStatus(inputTelepon, "error-telepon", "");
}

function cekInstagram() {
  const nilai = inputInstagram.value.trim();
  if (nilai === "") {
    return aturStatus(inputInstagram, "error-Instagram", "Instagram wajib diisi.");
  }
  if (!nilai.endsWith("@unai.edu")) {
    return aturStatus(inputInstagram, "error-Instagram", "Instagram harus memakai domain @unai.edu.");
  }
  const polaInstagram = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@unai\.edu$/;
  if (!polaInstagram.test(nilai)) {
    return aturStatus(inputInstagram, "error-Instagram", "Format Instagram tidak valid (hanya huruf, angka, dan titik sebelum @unai.edu).");
  }
  return aturStatus(inputInstagram, "error-Instagram", "");
}

function cekKataSandi() {
  const nilai = inputKataSandi.value;
  if (nilai === "") {
    return aturStatus(inputKataSandi, "error-kata-sandi", "Kata sandi wajib diisi.");
  }
  if (!/^[A-Za-z0-9]+$/.test(nilai)) {
    return aturStatus(inputKataSandi, "error-kata-sandi", "Kata sandi tidak boleh berisi simbol atau spasi.");
  }
  if (nilai.length < 8 || nilai.length > 16) {
    return aturStatus(inputKataSandi, "error-kata-sandi", "Kata sandi harus 8 sampai 16 karakter.");
  }
  if (!/[A-Z]/.test(nilai)) {
    return aturStatus(inputKataSandi, "error-kata-sandi", "Kata sandi minimal harus ada 1 huruf besar.");
  }
  if (!/[a-z]/.test(nilai)) {
    return aturStatus(inputKataSandi, "error-kata-sandi", "Kata sandi minimal harus ada 1 huruf kecil.");
  }
  if (!/[0-9]/.test(nilai)) {
    return aturStatus(inputKataSandi, "error-kata-sandi", "Kata sandi minimal harus ada 1 angka.");
  }
  return aturStatus(inputKataSandi, "error-kata-sandi", "");
}

inputNamaDepan.addEventListener("blur", cekNamaDepan);
inputNamaBelakang.addEventListener("blur", cekNamaBelakang);
inputNim.addEventListener("blur", cekNim);
inputTelepon.addEventListener("blur", cekTelepon);
inputInstagram.addEventListener("blur", cekInstagram);
inputKataSandi.addEventListener("blur", cekKataSandi);

formDaftar.addEventListener("submit", function (event) {
  event.preventDefault();

  const validDepan = cekNamaDepan();
  const validBelakang = cekNamaBelakang();
  const validNim = cekNim();
  const validTelepon = cekTelepon();
  const validInstagram = cekInstagram();
  const validSandi = cekKataSandi();

  if (validDepan && validBelakang && validNim && validTelepon && validInstagram && validSandi) {
    alert("Registration Successful");
    formDaftar.reset();
    resetTampilanForm();
  } else if (!validDepan) {
    inputNamaDepan.focus();
  } else if (!validBelakang) {
    inputNamaBelakang.focus();
  } else if (!validNim) {
    inputNim.focus();
  } else if (!validTelepon) {
    inputTelepon.focus();
  } else if (!validInstagram) {
    inputInstagram.focus();
  } else if (!validSandi) {
    inputKataSandi.focus();
  }
});