# Contributing Guide

Terima kasih sudah ikut mengembangkan Angry Cerberus Portfolio.

## Alur Kerja

1. Ambil update terbaru dari `main`.
2. Buat branch baru dari `main`.
3. Kerjakan satu perubahan utama per branch.
4. Jalankan `npm run lint` dan `npm run build`.
5. Push branch dan buat Pull Request.
6. Tunggu review sebelum merge.

## Format Branch

- `feat/nama-fitur`
- `fix/nama-bug`
- `docs/nama-dokumen`
- `chore/nama-task`

Contoh:

```bash
git checkout -b feat/contact-section
```

## Pull Request

PR yang baik berisi:

- Ringkasan perubahan.
- Screenshot sebelum/sesudah untuk perubahan UI.
- Catatan testing, minimal hasil `npm run build`.
- Issue terkait jika ada.

## Area Edit Aman

- Profil anggota: `src/data/members.ts`
- Daftar project: `src/data/projects.ts`
- Section UI: `src/components/`
- Styling global: `src/index.css`

Hindari mengubah banyak area sekaligus agar review tetap cepat.
