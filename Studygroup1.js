console.log("----- Tiket Masuk Zoo ------");
let pengunjung = [
  { nama: "Andi", umur: 5 },
  { nama: "Budi", umur: 35 },
  { nama: "Citra", umur: 65 },
  { nama: "Dewi", umur: 10 },
];

// Harga tiket normal
let hargaTiket = 50000;

// looping
for (let i = 0; i < pengunjung.length; i++) {
  let namaPengunjung = pengunjung[i].nama;
  let umurPengunjung = pengunjung[i].umur;
  let pesan = "";

  // Percabangan
  if (umurPengunjung < 5) {
    pesan = "Free! Untuk anak di bawah 5 tahun.";
  } else if (umurPengunjung <= 12) {
    pesan = "Diskon 50%! Harga tiket: " + hargaTiket / 2;
  } else if (umurPengunjung >= 60) {
    pesan = "Diskon 30%! Harga tiket: " + hargaTiket * 0.7;
  } else {
    pesan = "Harga tiket normal: " + hargaTiket;
  }

  // Menampilkan Tiket
  console.log(
    "Nama Pengunjung: " +
      namaPengunjung +
      "\nUmur: " +
      umurPengunjung +
      " tahun\nKeterangan: " +
      pesan +
      "\n"
  );
}
