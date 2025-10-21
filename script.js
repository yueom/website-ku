
    // Data guru
    const dataGuru = [
      {nama: "Pak Sawaludin Fikri, S.Pd", jabatan: "Kepala Sekolah", foto: "image/jayb.jpg"},
      {nama: "Pak Fardhan Irwansyah, S.Pd", jabatan: "Guru Kelas 1", foto: "image/jinyoung.jpg"},
      {nama: "Bu Aqilah Yumna, S.Pd", jabatan: "Guru Kelas 2", foto: "image/jackson.jpg"},
      {nama: "Bu Farras Humaira, S.Pd", jabatan: "Guru Kelas 3", foto: "image/mark.jpg"},
      {nama: "Bu Natasya Dwi, S.Pd", jabatan: "Guru Kelas 4", foto: "image/bambam.jpg"},
      {nama: "Bu Nazwa Syabilla, S.Pd", jabatan: "Guru Kelas 5", foto: "image/youngjae.jpg"},
      {nama: "Bu Zaida Zahra, S.Pd", jabatan: "Guru Kelas 6", foto: "image/yugyeom.jpg"}
    ];

    // Tampilkan data guru
    const guruContainer = document.getElementById("dataGuru");
    dataGuru.forEach((guru, i) => {
      const card = document.createElement("div");
      card.className = "guru-card";
      card.style.animationDelay = `${i * 0.1}s`;
      card.innerHTML = `
        <img src="${guru.foto}" alt="${guru.nama}">
        <h4>${guru.nama}</h4>
        <p>${guru.jabatan}</p>
      `;
      guruContainer.appendChild(card);
    });

   // Data jadwal pelajaran
const jadwalData = {
  1: `
    <table class="jadwal-table">
      <tr><th>Waktu</th><th>Senin</th><th>Selasa</th><th>Rabu</th><th>Kamis</th><th>Jumat</th></tr>
      <tr><td>07:00 - 08:10</td><td>Upacara/Matematika</td><td>B. Indonesia</td><td>IPS</td><td>IPA</td><td>Olahraga</td></tr>
      <tr><td>08:10 - 09:20</td><td>Matematika</td><td>B. Indonesia</td><td>IPS</td><td>IPA</td><td>Olahraga</td></tr>
      <tr><td>09:20 - 09:35</td><td colspan="5" class="istirahat">Istirahat</td></tr>
      <tr><td>09:35 - 10:45</td><td>SBK</td><td>Agama</td><td>B.Inggris</td><td>PKN</td><td>Sejarah</td></tr>
      <tr><td>10:45 - 11:55</td><td>SBK</td><td>Agama</td><td>B. Inggris</td><td>PKN</td><td>Sejarah</td></tr>
    </table>
  `,
  2: `
    <table class="jadwal-table">
      <tr><th>Waktu</th><th>Senin</th><th>Selasa</th><th>Rabu</th><th>Kamis</th><th>Jumat</th></tr>
      <tr><td>07:00 - 08:10</td><td>Upacara/IPA</td><td>Matematika</td><td>B. Indonesia</td><td>Matematika</td><td>Olahraga</td></tr>
      <tr><td>08:10 - 09:20</td><td>IPA</td><td>Matematika</td><td>B. Indonesia</td><td>Matematika</td><td>Olahraga</td></tr>
      <tr><td>09:20 - 09:35</td><td colspan="5" class="istirahat">Istirahat</td></tr>
      <tr><td>09:35 - 10:45</td><td>PKN</td><td>Agama</td><td>SBK</td><td>IPS</td><td>B. Inggris</td></tr>
      <tr><td>10:45 - 11:55</td><td>PKN</td><td>Agama</td><td>SBK</td><td>IPS</td><td>B. Inggris</td></tr>
    </table>
  `,
  3: `
    <table class="jadwal-table">
      <tr><th>Waktu</th><th>Senin</th><th>Selasa</th><th>Rabu</th><th>Kamis</th><th>Jumat</th></tr>
      <tr><td>07:00 - 08:10</td><td>Upacara/IPS</td><td>B.Inggris</td><td>B. Indonesia</td><td>Matematika</td><td>SBK</td></tr>
      <tr><td>08:10 - 09:20</td><td>IPS</td><td>B.Inggris</td><td>B. Indonesia</td><td>Matematika</td><td>SBK</td></tr>
      <tr><td>09:20 - 09:35</td><td colspan="5" class="istirahat">Istirahat</td></tr>
      <tr><td>09:35 - 10:45</td><td>Sejarah</td><td>OlahRaga</td><td>PKN</td><td>IPS</td><td>Agama</td></tr>
      <tr><td>10:45 - 11:55</td><td>Sejarah</td><td>OlahRaga</td><td>PKN</td><td>IPS</td><td>Agama</td></tr>
    </table>
  `
  // Data untuk kelas lain bisa ditambahkan di sini
};

function showJadwal(kelas) {
  // Update active button
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  document.querySelectorAll('.tab-btn').forEach((btn, index) => {
  btn.classList.toggle('active', index + 1 === kelas);
});


  // Update jadwal content
  const jadwalContent = document.getElementById('jadwalContent');
  if (jadwalData[kelas]) {
    jadwalContent.innerHTML = jadwalData[kelas];
  } else {
    jadwalContent.innerHTML = '<p class="jadwal-notice">Jadwal untuk kelas ini akan segera diperbarui.</p>';
  }
}

//Fungsi buka tutup sidebar
function toggleSidebar() {
  const sidebar = document.getElementById("mySidebar");
  const screenWidth = window.innerWidth;
  if (screenWidth <= 900) {
    sidebar.classList.toggle("show");
  } else {
    sidebar.classList.toggle("closed");
  }
}

// Fungsi untuk submenu
document.addEventListener('DOMContentLoaded', function() {
  // Initialize guru data
  displayGuruData();
  
  // Show default jadwal (Kelas 1) when page loads
  showJadwal(1);
  
  const akademikLink = document.querySelector('a[href="#akademik"]');
  const submenu = document.querySelector('.akademik-menu');
  
  // Untuk desktop
  if (window.innerWidth > 900) {
    akademikLink.addEventListener('mouseenter', function() {
      submenu.classList.add('show');
    });
    
    submenu.addEventListener('mouseenter', function() {
      submenu.classList.add('show');
    });
    
    akademikLink.addEventListener('mouseleave', function(e) {
      if (!e.relatedTarget || !e.relatedTarget.closest('.submenu')) {
        setTimeout(() => {
          if (!submenu.matches(':hover')) {
            submenu.classList.remove('show');
          }
        }, 100);
      }
    });
    
    submenu.addEventListener('mouseleave', function() {
      submenu.classList.remove('show');
    });
  }
  
  // Untuk mobile
  else {
    akademikLink.addEventListener('click', function(e) {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        submenu.classList.toggle('show');
      }
    });
  }
});

// Modal untuk preview gambar
let modal = document.createElement('div');
modal.className = 'modal';
modal.innerHTML = '<img src="" alt="Preview Gambar">';
document.body.appendChild(modal);

function openImage(src) {
  modal.querySelector('img').src = src;
  modal.classList.add('show');
}

// Tutup modal saat diklik
modal.addEventListener('click', () => {
  modal.classList.remove('show');
});
    

    // Fungsi buka/tutup sidebar

    document.getElementById('toggleSidebar').addEventListener('click', function() {
  document.querySelector('.sidebar').classList.toggle('show');
});

    function toggleSidebar() {
      const sidebar = document.getElementById("mySidebar");
      const screenWidth = window.innerWidth;
      if (screenWidth <= 900) {
        sidebar.classList.toggle("show");
      } else {
        sidebar.classList.toggle("closed");
      }
    }
    

    // Menampilkan Formulir

    function simpanData() {
    var nama = document.getElementById("nama").value;
    var jenisKelamin = document.getElementById("jenisKelamin").value;
    var tanggalLahir = document.getElementById("tanggalLahir").value;
    var umur = document.getElementById("umur").value;
    var alamat = document.getElementById("alamat").value;
    var jurusan = document.getElementById("jurusan").value;

    if (nama && jenisKelamin && tanggalLahir && umur && alamat && jurusan) {
        var siswa = {
            nama: nama,
            jenisKelamin: jenisKelamin,
            tanggalLahir: tanggalLahir,
            umur: umur,
            alamat: alamat,
            jurusan: jurusan
        };

        // Menyimpan data ke local storage
        if (localStorage.getItem("siswaData") === null) {
            var siswaData = [];
            siswaData.push(siswa);
            localStorage.setItem("siswaData", JSON.stringify(siswaData));
        } else {
            var siswaData = JSON.parse(localStorage.getItem("siswaData"));
            siswaData.push(siswa);
            localStorage.setItem("siswaData", JSON.stringify(siswaData));
        }

        // Menampilkan data di tabel
        tampilkanData();
    } else {
        alert("Harap lengkapi semua field!");
    }
}

function tampilkanData() {
    var siswaData = JSON.parse(localStorage.getItem("siswaData"));
    var tableBody = document.getElementById("dataTable").getElementsByTagName('tbody')[0];
    tableBody.innerHTML = '';

    if (siswaData !== null) {
        siswaData.forEach(function(item) {
            var row = tableBody.insertRow();
            var namaCell = row.insertCell(0);
            var jenisKelaminCell = row.insertCell(1);
            var tanggalLahirCell = row.insertCell(2);
            var umurCell = row.insertCell(3);
            var alamatCell = row.insertCell(4);
            var jurusanCell = row.insertCell(5);

            namaCell.textContent = item.nama;
            jenisKelaminCell.textContent = item.jenisKelamin;
            tanggalLahirCell.textContent = item.tanggalLahir;
            umurCell.textContent = item.umur;
            alamatCell.textContent = item.alamat;
            jurusanCell.textContent = item.jurusan;
        });
    }
}

// Memanggil fungsi tampilkanData() saat halaman dimuat
document.addEventListener("DOMContentLoaded", function() {
    tampilkanData();
});
