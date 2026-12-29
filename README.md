# Portofolio Riset — GitHub Pages

Template portofolio statis (HTML + CSS + JS, tanpa build tool) yang siap di-host gratis di GitHub Pages.

## Foto profil

Taruh foto kotak (rasio 1:1, misal 600×600) di `assets/foto.jpg`. Selama file belum ada, hero otomatis menampilkan placeholder monogram `AW`. Ganti inisial di `.portrait-initials` (`index.html`) kalau perlu.

## Cara edit isi

1. **Identitas & bio** → edit `index.html`
   - Ganti `Nama Kamu`, tagline, email, link GitHub, dan daftar bidang riset.
2. **Daftar project** → edit `assets/projects.js`
   - Tambah/ubah objek di array `PROJECTS`.
   - Field `links`: isi `paper`, `code`, `demo` (kosongkan `""` kalau tidak ada).
3. **Warna & tampilan** → edit variabel di bagian atas `assets/style.css` (`--accent`, dll).

## Tema

Ada 2 tema yang bisa diganti lewat tombol di navbar (pilihan tersimpan otomatis di browser):

- **Red Rose** — terang ala armor mecha: putih gading + crimson, sudut tegas, emblem mawar geometris.
- **Black Rose** — gelap tactical: hitam + crimson/steel, sudut tegas, emblem kupu-kupu mekanik.

Default-nya `data-theme="rose"` di `index.html`. Ubah token warna tiap tema di bagian atas `assets/style.css`.

## Preview lokal

Buka `index.html` langsung di browser, atau jalankan:

```bash
cd ~/portofolio
python3 -m http.server 8000
# lalu buka http://localhost:8000
```

## Deploy gratis ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `portofolio`.
2. Di folder ini, jalankan:

```bash
cd ~/portofolio
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/portofolio.git
git push -u origin main
```

3. Buka repo di GitHub → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main` / folder `/ (root)` → **Save**.
4. Tunggu 1–2 menit, situs live di:
   `https://USERNAME.github.io/portofolio/`

### Bonus: URL utama `https://USERNAME.github.io`

Kalau repo-nya diberi nama `<USERNAME>.github.io`, situs langsung tampil di `https://USERNAME.github.io` (tanpa `/portofolio`).

### Custom domain (opsional, tetap gratis)

Beli domain (ini berbayar) atau pakai subdomain gratis, lalu tambahkan di **Settings → Pages → Custom domain** dan buat file `CNAME` berisi domainmu. HTTPS otomatis aktif.
