const form = document.getElementById('form');
const listPasien = document.getElementById('listPasien');

let pasien = [];

form.addEventListener('submit', function (e) {
  e.preventDefault();

  let nama = document.getElementById('nama').value;
  let email = document.getElementById('email').value;
  let password = document.getElementById('password').value;
  let usia = document.getElementById('usia').value;
  let layanan = document.getElementById('layananSelect').value;

  let jk = document.querySelector('input[name="jk"]:checked');

  if (nama === '' || email === '' || password === '' || usia === '') {
    alert('Semua harus diisi!');
    return;
  }

  if (!email.includes('@')) {
    alert('Email tidak valid!');
    return;
  }

  if (password.length < 6) {
    alert('Password minimal 6 karakter!');
    return;
  }

  if (usia <= 0) {
    alert('Usia harus lebih dari 0!');
    return;
  }

  if (!jk) {
    alert('Pilih jenis kelamin!');
    return;
  }

  // simpan data pasien
  pasien.push({
    nama: nama,
    email: email,
    usia: usia,
    gender: jk.value,
    layanan: layanan,
  });

  tampilkanPasien();

  alert('Registrasi berhasil!');

  form.reset();
});

function tampilkanPasien() {
  listPasien.innerHTML = '';

  pasien.forEach((data, index) => {
    const card = document.createElement('div');
    card.classList.add('card-pasien');

    card.innerHTML = `
      <h3>${data.nama}</h3>
      <p>${data.email}</p>
      <p>Usia: ${data.usia}</p>
      <p>Gender: ${data.gender}</p>
      <p>Layanan: ${data.layanan}</p>
      <button class="btn-hapus" onclick="hapusPasien(${index})">Hapus</button>
    `;

    listPasien.appendChild(card);
  });
}

function hapusPasien(index) {
  pasien.splice(index, 1);
  tampilkanPasien();
}
