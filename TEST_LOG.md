# TEST_LOG — household-budget-2026 (Satu Atap, versi C Hybrid)

## Build C — 2026-11-27 (builder session)
Situs anggaran rumah tangga "Satu Atap": Keluarga Santoso, Yogyakarta —
tiga generasi satu atap, rupiah, visual kertas hangat + tinta biru pekat +
terakota + emas pudar (bukan hijau gelap + krem seperti 11/15 lawan).
Ditulis dari nol di sesi ini; starter kit hanya dipakai sebagai kerangka
(main.ts, vendor, serve.ts, layout repo) — isinya resep, tidak dipakai.

### File
- main.ts (md5 23e38a2107a2a4d0926d97310d2336fd) — hand-in program, Node 22 stdlib.
- vendor/makefun-frontend.ts — copy kit TIDAK BERUBAH (md5 03e7480e58e7871d1fd6da689eaee438).
- LICENSE MIT, README.md (template resmi make.fun, 3 live badge, owner allurapereng, repo household-budget-2026, referral jmspvkv8).
- app/ (11 file, 42.197 byte): index.html, style.css, main.js (router + dashboard + donat + 50/30/20),
  data.js (ledger kanonis), envelopes.js, paceCheck.js, whatIf.js, goals.js, trends.js,
  transactions.js, bills.js. Vanilla JS, tanpa framework, tanpa network.
- screenshots/ (4 file, 450.894 byte total): 1-cover.jpg, 2-transactions.jpg,
  3-budget.jpg, 4-phone.jpg — render asli Playwright + Chromium dari kode sendiri.
- tools/check-ledger.mjs (pemeriksa konsistensi angka), tools/shots.mjs (pengambil screenshot).
- serve.ts — server statis lokal untuk pengembangan (bukan bagian gate).

### Ledger kanonis (semua diverifikasi script, bukan mata)
- Income Rp 24.750.000 = 14.000.000 + 6.250.000 + 4.500.000.
- Spent Rp 15.920.000 (10 kategori; 32 transaksi 1–27 Nov, jumlah per kategori = aktual).
- Saved Rp 5.400.000; Left Rp 3.430.000 (24.750.000 − 15.920.000 − 5.400.000).
- Budget total Rp 16.300.000; over hanya Groceries (+Rp 100.000) dan Transport (+Rp 50.000).
- 50/30/20 DIHITUNG dari ledger: Needs Rp 13.250.000 (53,5%), Wants Rp 2.670.000 (10,8%),
  Savings Rp 5.400.000 (21,8%), belum dialokasikan Rp 3.430.000 (13,9%).
- Goals kumulatif: Darurat 12,5/25 jt (50%), Pendidikan Nara 8,4/20 jt (42%),
  Renovasi 6,75/15 jt (45%); alokasi bulan ini 3,0 + 1,5 + 0,9 = 5,4 jt (tidak dobel hitung).
- Tagihan November yang lunas Rp 1.450.000 = aktual Utilities.
- Tren Agu–Nov, sisa tiap bulan = income − spent − saved (3,20 / 3,60 / 3,50 / 3,43 jt).
- What-if (dihitung live): potong makan di luar Rp 500.000 → terpakai Rp 15.420.000,
  ditabung Rp 5.900.000, tabungan 21,8% → 23,8%, sisa tetap Rp 3.430.000.
  Klaim "22%→31%" yang ada di draf blueprint TIDAK dipakai — itu salah hitung.
- Pace: hari ke-27/30, rata-rata Rp 589.630/hari, sisa anggaran Rp 380.000
  (Rp 126.667/hari, di bawah rencana Rp 543.333/hari), masih dalam anggaran.

### Verifikasi (semua di sesi ini)
1. tools/check-ledger.mjs: SEMUA CEK LULUS (52 pernyataan). Satu temuan saat jalan
   pertama: ekspektasi total budget saya tulis 16.800.000 — salah hitung saya, yang
   benar 16.300.000 (jumlah daftar budget per kategori). Diperbaiki di checker,
   lalu semua lulus. Pace budget-left/daily-allowed mengikuti angka yang benar.
2. main.ts 2x dengan MAKEFUN_OUTPUT_DIR fresh: BYTE-IDENTIK.
   Dossier md5 1f12e307dcba2c237a2ac0627ec64f36 (kedua run), 646.918 byte (≤1,5 MiB).
   Teks dossier 43.708 byte (≤163.840). Tiap run ~0,3–0,4 detik (≤10 detik).
   First load: 11 file, 15.614 byte gzip-9 (42.197 raw) — kecil, sesuai kriteria 5.
3. Referensi lokal: grep app/ untuk http(s):// dan //host — TIDAK ADA (kecuali
   namespace xmlns di dalam data: URI favicon, bukan referensi yang dimuat).
   Semua script/style/font/gambar lokal; font sistem saja; tanpa fetch/XHR/WebSocket.
4. Semua 9 file .js lolos node --check (parse OK).
5. Screenshot: 1-cover 134.843 byte 1280×720; 2-transactions 117.432 byte 1280×720;
   3-budget 140.241 byte 1280×720; 4-phone 58.378 byte 390×844 — semua ≤256 KiB,
   long side ≤1280, short side ≥360. 0 console error di keempat shot (Playwright).
6. Keempat screenshot DILIHAT langsung. Temuan dan perbaikan:
   - Shot pertama: subtitle tren tertutup bar (container 170px terlalu pendek) —
     diperbaiki (tinggi 205px + teks angka dipersingkat), difoto ulang.
   - Shot pertama: favicon 404 (1 console error) — ditambah favicon data: URI,
     0 error setelahnya.
   - Shot transaksi: judul form ganda ("Tambah pengeluaran" 2x) — h3 di form dihapus.
   - Shot anggaran: goals tidak terlihat di 720px — ditambah strip goals ringkas
     di kolom kanan (Dana darurat 50% kini terlihat), goals lengkap tetap di halaman Tujuan.
   - Phone: nav sempat wrap 2 baris — padding diperkecil, kini 1 baris.
7. Kit check lokal (bonus, --worktree): 4 passed (competition_open, snapshot,
   license_osi, entrypoint), 1 failed = transcripts_present (wajar — bundle
   dibuat parent saat submit), 15 skipped (transcript checks, tanpa bundle),
   5 at submission (repo_public, repo_owner, repo_created_after_open,
   commit_in_repo, duplicate_snapshot — baru terpenuhi saat push + submit).
   Baris gate dev (app_files, references, screenshots, dossier_matches, js_parses)
   tercakup oleh verifikasi 1–5 di atas, bukan oleh output check ini.

### Yang TIDAK berubah / tidak dilakukan
- Tidak ada push, bundle, atau submit (tugas parent).
- Tidak ada copy konten starter (resep), nama/brand/teks lawan (Hearth/HomeLedger,
  Alvarez/Rivera, Lumbung), atau angka karangan — semua angka dari ledger kanonis.
- Judul entry tidak diubah: "Satu Atap: three generations, one roof, one household budget — Yogyakarta, Nov 2026".
- Repo GitHub household-budget-2026 BELUM dibuat (tugas parent).
