# LKP 4A — RESTful API Menu Kafe (Express.js)

REST API sederhana untuk mengelola daftar menu kafe dengan operasi CRUD.
Data disimpan **in-memory** (array), jadi akan kembali ke data awal saat server di-restart.

- **Mata kuliah:** Pemrograman Berbasis Platform
- **Pertemuan:** 6 — Back-End dengan Express.js
- **Nama / NIM:** Puput Navilda / 240511195

## Teknologi
Node.js, Express.js, nodemon (dev dependency), curl (pengujian)

## Cara Menjalankan
```bash
npm install
npm run dev     # mode development (nodemon)
# atau
npm start       # mode biasa
```
Server berjalan di `http://localhost:3000`.

## Struktur Data
```json
{ "id": 1, "nama": "Kopi Susu Gula Aren", "harga": 18000, "kategori": "minuman" }
```

| Field    | Tipe   | Keterangan                                 |
|----------|--------|--------------------------------------------|
| id       | number | Dibuat otomatis oleh server                |
| nama     | string | Wajib                                      |
| harga    | number | Wajib, harus angka                         |
| kategori | string | Opsional, default `"lainnya"`              |

## Dokumentasi Endpoint

| Method | Endpoint                      | Fungsi                       | Status Sukses |
|--------|-------------------------------|------------------------------|---------------|
| GET    | `/api/menu`                   | Ambil semua menu             | 200           |
| GET    | `/api/menu?kategori=minuman`  | Filter menu berdasarkan kategori | 200       |
| GET    | `/api/menu/:id`               | Ambil satu menu              | 200           |
| POST   | `/api/menu`                   | Tambah menu                  | 201           |
| PUT    | `/api/menu/:id`               | Ubah menu (parsial)          | 200           |
| DELETE | `/api/menu/:id`               | Hapus menu                   | 200           |

### 1. GET `/api/menu`
**Response 200**
```json
{
  "sukses": true,
  "jumlah": 2,
  "data": [
    { "id": 1, "nama": "Kopi Susu Gula Aren", "harga": 18000, "kategori": "minuman" },
    { "id": 2, "nama": "Nasi Goreng Spesial", "harga": 25000, "kategori": "makanan" }
  ]
}
```

### 2. GET `/api/menu/:id`
**Response 200**
```json
{ "sukses": true, "data": { "id": 1, "nama": "Kopi Susu Gula Aren", "harga": 18000, "kategori": "minuman" } }
```
**Response 404** (id tidak ada)
```json
{ "sukses": false, "pesan": "Menu tidak ditemukan" }
```

### 3. POST `/api/menu`
**Request body**
```json
{ "nama": "Es Teh Manis", "harga": 8000, "kategori": "minuman" }
```
**Response 201**
```json
{ "sukses": true, "data": { "id": 3, "nama": "Es Teh Manis", "harga": 8000, "kategori": "minuman" } }
```
**Response 400** (nama/harga kosong atau harga bukan angka)
```json
{ "sukses": false, "pesan": "nama dan harga (angka) wajib diisi" }
```

### 4. PUT `/api/menu/:id`
Semua field opsional; hanya field yang dikirim yang diubah.

**Request body**
```json
{ "harga": 20000 }
```
**Response 200**
```json
{ "sukses": true, "data": { "id": 1, "nama": "Kopi Susu Gula Aren", "harga": 20000, "kategori": "minuman" } }
```
**Response 404** — id tidak ditemukan. **400** — harga bukan angka.

### 5. DELETE `/api/menu/:id`
**Response 200**
```json
{ "sukses": true, "pesan": "Menu berhasil dihapus" }
```
**Response 404** — id tidak ditemukan.

## Ringkasan Status Code
| Code | Makna                                    |
|------|------------------------------------------|
| 200  | OK                                       |
| 201  | Created (setelah POST berhasil)          |
| 400  | Bad Request (input salah / JSON invalid) |
| 404  | Not Found                                |
| 500  | Internal Server Error                    |

## Hasil Pengujian (curl)
Screenshot ada di folder `screenshots/`:

1. `01-get-all.png` — GET semua menu
2. `02-get-by-id.png` — GET menu id 1
3. `03-post.png` — POST menu baru
4. `04-put.png` — PUT ubah harga menu id 1
5. `05-delete.png` — DELETE menu id 2

Perintah curl yang digunakan (Windows CMD):

```bash
curl -i http://localhost:3000/api/menu
curl -i http://localhost:3000/api/menu/1
curl -i -X POST http://localhost:3000/api/menu -H "Content-Type: application/json" -d "{\"nama\":\"Es Teh Manis\",\"harga\":8000,\"kategori\":\"minuman\"}"
curl -i -X PUT http://localhost:3000/api/menu/1 -H "Content-Type: application/json" -d "{\"harga\":20000}"
curl -i -X DELETE http://localhost:3000/api/menu/2
```
