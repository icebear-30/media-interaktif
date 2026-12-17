const screens = [...document.querySelectorAll(".halaman")];
const pageContent = document.getElementById("page-content");
const studentNameInput = document.getElementById("student-name");
let studentName = localStorage.getItem("sejarahStudentName") || "";
let quizIndex = 0, score = 0, answered = false;

function showScreen(id) {
  screens.forEach(halaman => halaman.classList.toggle("aktif", halaman.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.go));
});

function updateStudentLabels() {
  document.getElementById("sapaan-siswa").textContent = studentName || "Siswa";
  document.getElementById("nama-pengguna").textContent = studentName || "Siswa";
}
document.getElementById("name-form").addEventListener("submit", event => {
  event.preventDefault();
  const value = studentNameInput.value.trim();
  if (value.length < 3) {
    document.getElementById("name-error").textContent = "Masukkan nama minimal 3 karakter.";
    studentNameInput.focus();
    return;
  }
  studentName = value;
  localStorage.setItem("sejarahStudentName", studentName);
  document.getElementById("name-error").textContent = "";
  updateStudentLabels();
  showScreen("dashboard");
});
document.getElementById("change-name").addEventListener("click", () => {
  studentNameInput.value = studentName;
  showScreen("identity");
});

const pages = {
  objectives: () => `
    <span class="label-halaman">BAGIAN 01 · ARAH PEMBELAJARAN</span>
    <h1 class="judul-halaman">Tujuan Pembelajaran</h1>
    <p class="lead">Setelah mengikuti pembelajaran ini, siswa diharapkan mampu memahami proses masuk dan berkembangnya Islam serta pengaruhnya terhadap kehidupan masyarakat Indonesia.</p>
    <div class="daftar-info">
      <div class="kotak-info"><h3>🎯 Capaian Pembelajaran</h3><p>Memahami perkembangan kehidupan masyarakat Indonesia pada masa kerajaan-kerajaan Islam serta perubahan sosial dan budaya yang menyertainya.</p></div>
      <div class="kotak-info"><h3>📌 Indikator Pembelajaran</h3><ul><li>Menjelaskan beberapa teori masuknya Islam.</li><li>Mengidentifikasi saluran penyebaran Islam.</li><li>Mengenali kerajaan-kerajaan Islam di Nusantara.</li><li>Menjelaskan pengaruh Islam dalam kebudayaan.</li></ul></div>
    </div>
    <div class="navigasi-halaman"><button class="tombol tombol-kembali" data-back>← Dashboard</button><button class="tombol tombol-utama" data-page="guide">Lanjut ke Panduan →</button></div>`,
  guide: () => `
    <span class="label-halaman">BAGIAN 02 · PETUNJUK</span><h1 class="judul-halaman">Panduan Penggunaan</h1>
    <p class="lead">Ikuti langkah berikut agar kegiatan belajar berjalan dengan mudah.</p>
    <div class="daftar-materi">
      <details class="bagian-materi" open><summary>1. Mulai dari Dashboard</summary><div class="isi-materi">Pilih salah satu kartu menu yang tersedia. Arahkan tangan/kursor ke kartu untuk melihat efek hover, lalu klik untuk membuka bagian tersebut.</div></details>
      <details class="bagian-materi"><summary>2. Pelajari Materi</summary><div class="isi-materi">Buka bagian Materi Utama. Klik judul submateri untuk membuka atau menutup penjelasannya. Bacalah secara berurutan.</div></details>
      <details class="bagian-materi"><summary>3. Kerjakan Kuis</summary><div class="isi-materi">Pilih satu jawaban untuk setiap pertanyaan. Setelah memilih, media akan menampilkan umpan balik. Skor akhir dihitung otomatis.</div></details>
      <details class="bagian-materi"><summary>4. Kembali ke Dashboard</summary><div class="isi-materi">Gunakan tombol Dashboard untuk kembali ke halaman menu utama kapan saja.</div></details>
    </div><div class="navigasi-halaman"><button class="tombol tombol-kembali" data-back>← Dashboard</button><button class="tombol tombol-utama" data-page="materials">Mulai Materi →</button></div>`,
  materials: () => `
    <span class="label-halaman">BAGIAN 03 · ISI PEMBELAJARAN</span><h1 class="judul-halaman">Materi Utama</h1>
    <p class="lead">Islam berkembang di Nusantara melalui proses yang panjang. Perdagangan, pendidikan, perkawinan, kesenian, dan hubungan antarkerajaan menjadi bagian dari proses tersebut.</p>
    <div class="daftar-materi">
      <details class="bagian-materi" open><summary>1. Proses Masuknya Islam ke Indonesia</summary><div class="isi-materi"><p>Islam berkembang di wilayah Nusantara secara bertahap melalui hubungan masyarakat lokal dengan para pedagang dan pendatang Muslim. Para ahli mengemukakan beberapa teori mengenai asal kedatangan Islam, antara lain:</p><ul><li><b>Teori Gujarat:</b> mengaitkan kedatangan Islam dengan wilayah Gujarat di India.</li><li><b>Teori Makkah:</b> mengaitkan kedatangan Islam dengan hubungan langsung dari Arab.</li><li><b>Teori Persia:</b> melihat adanya sejumlah persamaan tradisi budaya dengan Persia.</li></ul><p>Teori-teori tersebut merupakan penjelasan yang dikaji berdasarkan bukti sejarah dan memiliki perbedaan pendapat di kalangan ahli.</p></div></details>
      <details class="bagian-materi"><summary>2. Saluran Penyebaran Islam</summary><div class="isi-materi"><ul><li><b>Perdagangan:</b> interaksi pedagang Muslim dengan penduduk di pelabuhan.</li><li><b>Perkawinan:</b> hubungan keluarga yang memperluas komunitas Muslim.</li><li><b>Pendidikan:</b> pengajaran agama melalui pesantren dan pusat pendidikan.</li><li><b>Kesenian:</b> penyampaian nilai Islam melalui seni dan tradisi setempat.</li><li><b>Dakwah:</b> penyebaran ajaran melalui kegiatan keagamaan dan sosial.</li></ul></div></details>
      <details class="bagian-materi"><summary>3. Kerajaan-Kerajaan Islam di Nusantara</summary><div class="isi-materi"><p>Sejumlah kerajaan Islam berkembang di berbagai wilayah Nusantara. Contohnya:</p><ul><li><b>Samudra Pasai</b> di wilayah Aceh, dikenal sebagai salah satu kerajaan Islam awal di Nusantara.</li><li><b>Kesultanan Aceh</b> berkembang sebagai kekuatan perdagangan dan keagamaan di Sumatra.</li><li><b>Kesultanan Demak</b> memiliki peran penting dalam perkembangan Islam di pesisir utara Jawa.</li><li><b>Kesultanan Banten</b> berkembang sebagai pusat perdagangan di wilayah barat Pulau Jawa.</li><li><b>Kesultanan Ternate dan Tidore</b> berperan dalam sejarah Islam dan perdagangan rempah di Maluku.</li></ul></div></details>
      <details class="bagian-materi"><summary>4. Pengaruh Islam dalam Kehidupan Masyarakat</summary><div class="isi-materi"><ul><li><b>Bidang pemerintahan:</b> munculnya kesultanan dan penggunaan gelar sultan.</li><li><b>Bidang sosial:</b> berkembangnya lembaga pendidikan dan komunitas keagamaan.</li><li><b>Bidang bahasa:</b> bertambahnya kosakata serapan dari bahasa Arab.</li><li><b>Bidang seni dan arsitektur:</b> berkembangnya masjid, kaligrafi, sastra, dan seni pertunjukan bercorak Islam.</li><li><b>Bidang pendidikan:</b> tumbuhnya pesantren dan tradisi pengajaran agama.</li></ul></div></details>
      <details class="bagian-materi"><summary>5. Akulturasi Budaya Islam dan Budaya Lokal</summary><div class="isi-materi"><p>Akulturasi adalah percampuran dua kebudayaan atau lebih yang menghasilkan bentuk budaya baru tanpa menghilangkan seluruh unsur budaya sebelumnya. Contohnya dapat dilihat pada bentuk arsitektur masjid kuno, tradisi Sekaten, dan penggunaan wayang sebagai media penyampaian pesan.</p></div></details>
    </div><div class="navigasi-halaman"><button class="tombol tombol-kembali" data-back>← Dashboard</button><button class="tombol tombol-utama" data-page="quiz">Kerjakan Kuis →</button></div>`,
  references: () => `
    <span class="label-halaman">BAGIAN 05 · SUMBER BELAJAR</span><h1 class="judul-halaman">Referensi</h1>
    <p class="lead">Gunakan sumber berikut untuk memperdalam pemahaman. Materi pada media ini merupakan ringkasan pengantar, sehingga kamu dapat membaca sumber sejarah lainnya.</p>
    <div class="daftar-info">
      <div class="kotak-info"><h3>📘 Buku Pelajaran</h3><p>Buku teks Sejarah Indonesia untuk SMA/SMK Kelas X yang digunakan di sekolah.</p></div>
      <div class="kotak-info"><h3>🏛️ Sumber Sejarah</h3><p>Koleksi museum, prasasti, naskah, peninggalan arkeologis, dan sumber sejarah lokal.</p></div>
      <div class="kotak-info"><h3>📚 Bacaan Tambahan</h3><p>Buku sejarah perkembangan Islam di Nusantara dari penerbit pendidikan atau lembaga akademik.</p></div>
      <div class="kotak-info"><h3>🔎 Catatan</h3><p>Periksa penulis, tahun terbit, dan asal sumber. Bandingkan beberapa sumber ketika menemukan perbedaan pendapat sejarah.</p></div>
    </div><div class="navigasi-halaman"><button class="tombol tombol-kembali" data-back>← Dashboard</button><button class="tombol tombol-utama" data-page="materials">Baca Materi Lagi →</button></div>`
};

const questions = [
  {q:"Salah satu teori yang menjelaskan masuknya Islam melalui wilayah Gujarat adalah ...",a:["Teori Persia","Teori Gujarat","Teori Makkah","Teori Eropa"],benar:1,why:"Teori Gujarat mengaitkan kedatangan Islam di Nusantara dengan wilayah Gujarat di India."},
  {q:"Salah satu saluran penyebaran Islam di Nusantara adalah ...",a:["Perdagangan","Penjajahan industri","Revolusi mesin","Kolonisasi udara"],benar:0,why:"Interaksi pedagang Muslim dengan penduduk di kawasan pelabuhan menjadi salah satu saluran penyebaran Islam."},
  {q:"Kerajaan Islam yang berkembang di wilayah Aceh adalah ...",a:["Majapahit","Sriwijaya","Samudra Pasai","Tarumanegara"],benar:2,why:"Samudra Pasai berkembang di wilayah Aceh dan dikenal sebagai salah satu kerajaan Islam awal di Nusantara."},
  {q:"Perpaduan unsur budaya Islam dengan budaya lokal disebut ...",a:["Urbanisasi","Akulturasi","Industrialisasi","Modernisasi"],benar:1,why:"Akulturasi merupakan percampuran unsur kebudayaan yang menghasilkan bentuk budaya baru."},
  {q:"Contoh pengaruh Islam dalam bidang pendidikan adalah berkembangnya ...",a:["Pabrik tekstil","Pesantren","Benteng kolonial","Jalur kereta"],benar:1,why:"Pesantren menjadi salah satu lembaga pendidikan Islam yang berkembang di Nusantara."}
];

function renderQuiz() {
  if (quizIndex >= questions.length) {
    pageContent.innerHTML = `<span class="label-halaman">BAGIAN 04 · HASIL KUIS</span><h1 class="judul-halaman">Kuis Selesai!</h1>
      <div class="kotak-nilai"><p>Hebat, ${escapeHTML(studentName || "Siswa")}! Kamu sudah menyelesaikan kuis.</p><div class="angka-nilai">${score} / ${questions.length}</div><p>Nilai: <b>${Math.round(score/questions.length*100)}</b></p>
      <button class="tombol tombol-utama" id="retry-quiz">Ulangi Kuis ↻</button></div>
      <div class="navigasi-halaman"><button class="tombol tombol-kembali" data-back>← Dashboard</button><button class="tombol tombol-utama" data-page="references">Lihat Referensi →</button></div>`;
    document.getElementById("retry-quiz").addEventListener("click", startQuiz);
    return;
  }
  const item = questions[quizIndex];
  pageContent.innerHTML = `<span class="label-halaman">BAGIAN 04 · KUIS INTERAKTIF</span><h1 class="judul-halaman">Uji Pemahamanmu</h1>
    <p class="lead">Soal ${quizIndex+1} dari ${questions.length} · Skor sementara: ${score}</p>
    <p class="pertanyaan-kuis">${item.q}</p><div class="daftar-jawaban">${item.a.map((answer,i)=>`<button class="pilihan-jawaban" data-answer="${i}">${String.fromCharCode(65+i)}. ${answer}</button>`).join("")}</div>
    <div id="quiz-feedback" aria-live="polite"></div>
    <div class="navigasi-halaman"><button class="tombol tombol-kembali" data-back>← Dashboard</button><button class="tombol tombol-utama" id="next-question" disabled>${quizIndex === questions.length-1 ? "Lihat Hasil" : "Soal Berikutnya"} →</button></div>`;
  document.querySelectorAll("[data-answer]").forEach(button => button.addEventListener("click", () => {
    if (answered) return;
    answered = true;
    const dipilih = Number(button.dataset.answer);
    const benar = dipilih === item.benar;
    if (benar) score++;
    document.querySelectorAll("[data-answer]").forEach((option,i) => {
      option.disabled = true;
      if (i === item.benar) option.classList.add("benar");
      else if (i === dipilih) option.classList.add("salah");
    });
    document.getElementById("quiz-feedback").innerHTML = `<div class="umpan-balik"><b>${benar ? "✓ Jawaban benar!" : "Belum tepat."}</b> ${item.why}</div>`;
    document.getElementById("next-question").disabled = false;
  }));
  document.getElementById("next-question").addEventListener("click", () => {
    if (!answered) return;
    quizIndex++; answered = false; renderQuiz();
  });
}
function startQuiz(){quizIndex=0;score=0;answered=false;renderQuiz();}

function escapeHTML(value) {
  return value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function openPage(page) {
  if (page === "quiz") startQuiz();
  else pageContent.innerHTML = pages[page] ? pages[page]() : "<h1>Halaman tidak ditemukan</h1>";
  showScreen("content");
}
document.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) openPage(pageButton.dataset.page);
  if (event.target.closest("[data-back]")) showScreen("dashboard");
});

if (studentName) {
  updateStudentLabels();
  showScreen("dashboard");
} else {
  showScreen("welcome");
}
