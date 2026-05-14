# Angry Cerberus Portfolio

Website portofolio grup bertema Angry Cerberus. Dibangun dengan React, TypeScript, Vite, dan Tailwind CSS agar mudah dikerjakan kolaboratif lewat GitHub.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Struktur Folder

```txt
src/
  components/
    Navbar.tsx
    Hero.tsx
    About.tsx
    Members.tsx
    Projects.tsx
    Skills.tsx
    Contact.tsx
    Footer.tsx
  data/
    members.ts
    projects.ts
  App.tsx
  index.css
```

## Clone, Install, Run

```bash
git clone https://github.com/username/angry-cerberus-portfolio.git
cd angry-cerberus-portfolio
npm install
npm run dev
```

Buka `http://localhost:5173`.

## Build dan Preview

```bash
npm run build
npm run preview
```

## Cara Edit Data

- Data anggota: `src/data/members.ts`
- Data project: `src/data/projects.ts`
- Simpan gambar di folder `public`, lalu pakai path seperti `/nama-file.jpg`.

## Workflow GitHub

1. Update branch utama:

```bash
git checkout main
git pull origin main
```

2. Buat branch fitur:

```bash
git checkout -b feat/nama-fitur
```

3. Kerjakan perubahan kecil dan jelas.

4. Jalankan pengecekan:

```bash
npm run lint
npm run build
```

5. Push branch:

```bash
git push origin feat/nama-fitur
```

6. Buat Pull Request ke `main`.

7. Minta review minimal 1 anggota.

8. Merge ke `main` setelah review selesai dan build aman.

## Aturan Kontribusi Singkat

- Gunakan branch per fitur, contoh: `feat/member-card`, `fix/navbar-mobile`, `docs/readme`.
- Jangan commit `node_modules` atau `dist`.
- Untuk edit profil anggota, ubah hanya `src/data/members.ts` jika memungkinkan.
- Untuk edit project, ubah hanya `src/data/projects.ts` jika memungkinkan.
- Pull request kecil lebih mudah direview daripada perubahan besar sekaligus.
- Jelaskan perubahan di deskripsi PR dan sertakan screenshot untuk perubahan UI.

## Deploy ke Vercel

1. Push project ke GitHub.
2. Buka Vercel dan pilih `Add New Project`.
3. Import repository GitHub.
4. Framework preset: `Vite`.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Klik `Deploy`.

Setiap merge ke `main` akan otomatis membuat production deployment baru jika repository sudah terhubung ke Vercel.
