# Milla Bakery Admin

Website dashboard admin Milla Bakery berdasarkan referensi desain Figma yang terdiri dari 13 layar: Login, Executive Dashboard, Menu Management, Customer Management, Stock Management, Order Management (termasuk status Dispatched), Schedule Management, Promo Management, User Management, Reports & Analytics, Store Settings, dan Admin Profile.

## Teknologi
- HTML5
- CSS3
- JavaScript

## Cara menjalankan
1. Download atau clone repository ini.
2. Buka folder `milla-bakery` di Visual Studio Code.
3. Buka file `index.html` menggunakan browser atau ekstensi Live Server.

## Struktur folder
```text
milla-bakery/
├── index.html              (Admin Login)
├── dashboard.html          (Executive Dashboard)
├── menu.html               (Menu & Pastry Catalogue)
├── customers.html          (Customer Management)
├── stock.html              (Stock & Inventory)
├── orders.html             (Order Management)
├── orders-dispatched.html  (Order Management - Dispatched)
├── schedule.html           (Schedule Management)
├── promo.html              (Promo Management)
├── users.html              (User Management)
├── reports.html            (Reports & Analytics)
├── settings.html           (Store Settings)
├── profile.html            (Admin Profile)
├── style.css
├── script.js
└── README.md
```

## Fitur demo
- Pencarian dan filter kategori/status pada kartu menu dan tabel
- Tab status pesanan, toggle switch, dan pagination berfungsi di sisi tampilan
- Tombol simpan menampilkan notifikasi demo

## Catatan
Website ini merupakan implementasi tampilan front-end untuk tugas perkuliahan. Data pada tabel dan kartu hanyalah contoh, form dan tombol belum terhubung ke database. Foto produk menggunakan tautan gambar online sehingga memerlukan koneksi internet.
