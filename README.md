# TechGears Store - REST API Consumer App

Aplikasi mobile berbasis React Native (Expo) yang mengonsumsi REST API dari FakeStore API untuk menampilkan katalog produk secara dinamis. Proyek ini dibangun untuk memenuhi kriteria **Misi 11: Build Your Own API App**.

## 🚀 Fitur Utama

### Level 1 — Fitur Wajib (Core)
- [x] Fetch data dari FakeStore REST API menggunakan `async/await`.
- [x] Manajemen 3 Kondisi UI (Loading, Error State dengan tombol Retry, dan Success State).
- [x] Penanganan eror lengkap menggunakan blok `try / catch / finally`.
- [x] Rendering data efisien menggunakan `FlatList` dengan optimalisasi `keyExtractor`.
- [x] Kartu item yang menampilkan minimal 3 informasi field (Gambar, Judul, Kategori, dan Harga).

### Level 2 — Pengembangan Fitur (Terpilih)
- [x] **🔄 Pull-to-Refresh:** Menarik layar ke bawah untuk memperbarui katalog produk langsung dari server.
- [x] **🔎 Search / Filter:** Melakukan pencarian produk secara lokal berdasarkan karakter judul produk secara *real-time*.
- [x] **🎨 Empty State:** Menampilkan pesan informatif yang ramah pengguna jika produk yang dicari tidak ditemukan.

---

## 📱 Screenshots (Expo Go)

loading <img width="728" height="1600" alt="suksess" src="https://github.com/user-attachments/assets/f254d3ae-c028-4c81-99d5-f7146dca0d8f" />





Success State  
<img width="728" height="1600" alt="g" src="https://github.com/user-attachments/assets/f8caf5a7-f19f-4f8e-9ae8-f5d3ccf8a01c" />













erorr state

<img width="1080" height="2372" alt="erorr" src="https://github.com/user-attachments/assets/e9812128-9c99-486e-8eb8-98f057a8d391" />


---

## 🛠️ Tech Stack & Alat Pengembangan
- **Framework:** React Native & Expo SDK
- **Environment:** Expo Go (Uji coba di HP fisik)
- **API Endpoint:** [FakeStore API](https://fakestoreapi.com/)
- **Version Control:** Git & GitHub

---

## 🏃‍♂️ Cara Menjalankan Proyek Secara Lokal

1. **Clone Repositori Ini:**
   ```bash
   git clone   [https://github.com/sachesingh3-a11y/Shop-Catalog]
   cd nama-repo
2. Link snack expo [https://snack.expo.dev/@sache/supportive-red-churros]
