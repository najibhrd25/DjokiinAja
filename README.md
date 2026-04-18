# 📂 Penjelasan Teknis Alur API RPLibrary

Dokumen ini menjelaskan apa yang terjadi di balik layar (files & database) untuk setiap langkah dalam demo API.

---

## 🔐 1. Kelompok Autentikasi (Auth)

### Step 7: Register Akun Baru
*   **File yang Bertugas:**
    *   `src/routes/auth.routes.js`: Menangkap request `POST /api/auth/register`.
    *   `src/validators/auth.validator.js`: Memastikan email valid dan password minimal 6 karakter.
    *   `src/controllers/auth.controller.js`: Melakukan `hash` (enkripsi) password menggunakan library **bcrypt** dan menyimpan data ke DB.
*   **Database (Table: User):**
    *   Sistem melakukan `INSERT` ke tabel `User`.
    *   Secara default, kolom `role` akan diisi `MEMBER`.

### Step 8: Login & JWT Token
*   **File yang Bertugas:**
    *   `src/controllers/auth.controller.js`: Mencocokkan email di DB, memverifikasi password, lalu men-*generate* **JWT (JSON Web Token)**.
    *   `src/config/env.js`: Mengambil `JWT_SECRET` dari file `.env` untuk menandatangani token tersebut.
*   **Database (Table: User):**
    *   Sistem melakukan `SELECT` untuk mencari user berdasarkan email.

---

## 🛠️ 2. Kelompok Middleware (Penjaga Gerbang)

### Step 9 & 10: Role-Based Access Control (RBAC)
*   **File yang Bertugas:**
    *   `src/middlewares/auth.middleware.js`: File ini adalah "Satpam". Dia membongkar token JWT, mengambil data `id` dan `role`, lalu mengecek: *"Apakah user ini ADMIN?"*. 
    *   Jika request datang dari `MEMBER` untuk rute Admin, middleware ini mengirimkan status `403 Forbidden`.

---

## 📚 3. Kelompok Kategori & Buku

### Step 13: Create Category
*   **File yang Bertugas:**
    *   `src/controllers/category.controller.js`: Fungsi `createCategory` akan menjalankan perintah `prisma.category.create`.
*   **Database (Table: Category):**
    *   Menambah satu baris baru di tabel `Category`.

### Step 14 & 15: Create Book & Image Upload
*   **File yang Bertugas:**
    *   `src/middlewares/upload.middleware.js`: Menggunakan library **Multer**. File gambar di-*rename* secara unik dan diletakkan di folder `uploads/covers/`.
    *   `src/controllers/book.controller.js`: Menyimpan data teks buku sekaligus menyimpan *string path* (lokasi file) gambar ke database.
*   **Database (Table: Book):**
    *   Menghubungkan `categoryId` (Foreign Key) dari tabel Category.
    *   Menyimpan URL/Path gambar di kolom `coverImage`.

---

## 🔄 4. Kelompok Transaksi (Logika Utama)

### Step 17: Borrrow Book (Pinjam)
*   **File yang Bertugas:**
    *   `src/controllers/transaction.controller.js`: Menjalankan fungsi `borrowBook`.
*   **Logika Database (ACID Transaction):**
    1.  Cek apakah stok di tabel `Book` > 0.
    2.  `INSERT` ke tabel `Transaction` dengan `status: BORROWED`.
    3.  `UPDATE` tabel `Book`, mengurangi kolom `stock` sebanyak 1 (Stock = Stock - 1).

### Step 18: Return Book (Kembali)
*   **File yang Bertugas:**
    *   `src/controllers/transaction.controller.js`: Menjalankan fungsi `confirmReturn`.
*   **Logika Database:**
    1.  Cek apakah ID transaksi valid.
    2.  `UPDATE` tabel `Transaction`: Ubah status menjadi `RETURNED` dan isi `returnDate` dengan waktu sekarang.
    3.  `UPDATE` tabel `Book`: Menambah kembali kolom `stock` sebanyak 1 (Stock = Stock + 1).

---

## 👤 5. Kelompok User & Profile

### Step 20 & 21: Profile Management
*   **File yang Bertugas:**
    *   `src/controllers/user.controller.js`: Fungsi `getMe` mengambil data user yang sedang login (berdasarkan ID dari Token).
    *   Fungsi `updateProfilePicture` bekerja mirip dengan upload buku, namun yang diupdate adalah tabel User.
*   **Database (Table: User):**
    *   Melakukan `UPDATE` pada kolom `profilePicture` untuk ID user tersebut.

---

## 🏗️ Arsitektur Global (Core Files)

1.  **`src/app.js`**: Pusat pengaturan aplikasi (CORS, Parser, Routing).
2.  **`src/index.js`**: Menyalakan mesin server di Port 3000.
3.  **`src/utils/prisma.js`**: Jembatan tunggal (Singleton) antara kode JavaScript dan Database PostgreSQL.
4.  **`prisma/schema.prisma`**: Definisi struktur tabel yang kamu buat di awal.
5.  **`.env`**: Jantung konfigurasi (Database URL, Port, Secret Key).
