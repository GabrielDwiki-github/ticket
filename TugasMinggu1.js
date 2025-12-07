// Nama karakter dan jarak lari per hari (variabel + tipe data)
let judy = 3; // km per hari
let nick = 2; // km per hari

// Untuk menyimpan total jarak selama 5 hari
let totalJudy = 0;
let totalNick = 0;

console.log("=== LATIHAN PENJAGA ZOOTOPIA ===\n");
console.log("Jarak lari per hari:");
console.log("Judy Hopps: " + judy + " km");
console.log("Nick Wilde: " + nick + " km\n");

// Looping selama 5 hari
for (let hari = 1; hari <= 5; hari++) {
  console.log("Hari " + hari + ":");
  console.log("- Judy Hopps lari " + judy + " km");
  console.log("- Nick Wilde lari " + nick + " km\n");

  totalJudy += judy;
  totalNick += nick;
}

// Menampilkan total
console.log("=== TOTAL JARAK SELAMA 5 HARI ===");
console.log("Judy Hopps: " + totalJudy + " km");
console.log("Nick Wilde: " + totalNick + " km");
