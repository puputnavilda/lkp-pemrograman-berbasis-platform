const express = require("express");
const app = express();
const PORT = 3000;

// Middleware: parsing body JSON
app.use(express.json());

// Data in-memory (tema: Menu Kafe)
let menu = [
  { id: 1, nama: "Kopi Susu Gula Aren", harga: 18000, kategori: "minuman" },
  { id: 2, nama: "Nasi Goreng Spesial", harga: 25000, kategori: "makanan" }
];

let nextId = 3;

// Root
app.get("/", (req, res) => {
  res.json({ pesan: "API Menu Kafe - gunakan endpoint /api/menu" });
});

// GET semua (opsional filter: /api/menu?kategori=minuman)
app.get("/api/menu", (req, res) => {
  const { kategori } = req.query;
  let hasil = menu;
  if (kategori) {
    hasil = menu.filter(m => m.kategori.toLowerCase() === kategori.toLowerCase());
  }
  res.json({ sukses: true, jumlah: hasil.length, data: hasil });
});

// GET by id
app.get("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find(m => m.id === id);
  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Menu tidak ditemukan" });
  }
  res.json({ sukses: true, data: item });
});

// POST
app.post("/api/menu", (req, res) => {
  const { nama, harga, kategori } = req.body;
  if (!nama || harga === undefined || Number.isNaN(Number(harga))) {
    return res
      .status(400)
      .json({ sukses: false, pesan: "nama dan harga (angka) wajib diisi" });
  }
  const baru = {
    id: nextId++,
    nama,
    harga: Number(harga),
    kategori: kategori || "lainnya"
  };
  menu.push(baru);
  res.status(201).json({ sukses: true, data: baru });
});

// PUT
app.put("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const item = menu.find(m => m.id === id);
  if (!item) {
    return res.status(404).json({ sukses: false, pesan: "Menu tidak ditemukan" });
  }
  const { nama, harga, kategori } = req.body;
  if (harga !== undefined && Number.isNaN(Number(harga))) {
    return res.status(400).json({ sukses: false, pesan: "harga harus berupa angka" });
  }
  if (nama !== undefined) item.nama = nama;
  if (harga !== undefined) item.harga = Number(harga);
  if (kategori !== undefined) item.kategori = kategori;
  res.json({ sukses: true, data: item });
});

// DELETE
app.delete("/api/menu/:id", (req, res) => {
  const id = Number(req.params.id);
  const exists = menu.some(m => m.id === id);
  if (!exists) {
    return res.status(404).json({ sukses: false, pesan: "Menu tidak ditemukan" });
  }
  menu = menu.filter(m => m.id !== id);
  res.json({ sukses: true, pesan: "Menu berhasil dihapus" });
});

// Route tidak dikenal -> 404
app.use((req, res) => {
  res.status(404).json({ sukses: false, pesan: "Endpoint tidak ditemukan" });
});

// JSON rusak / error lain
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ sukses: false, pesan: "Format JSON tidak valid" });
  }
  res.status(500).json({ sukses: false, pesan: "Terjadi kesalahan pada server" });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
