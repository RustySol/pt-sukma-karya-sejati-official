# PT Sukma Karya Sejati Official Website

Static bilingual (English and Indonesian) website for **PT Sukma Karya Sejati**, a licensed Indonesian migrant worker placement company (P3MI, SIP3MI No. 91201093322550001).

Built with Next.js (App Router), TypeScript, and static export (`output: 'export'`). There is no backend, database, analytics, third-party script, or embedded map iframe.

## Setup

Requirements: Node.js 20+ and `pnpm`.

```bash
pnpm install
pnpm dev
```

Copy `.env.example` to `.env.local` if you want to set a custom site URL or enable local preview options.

## Scripts

- `pnpm dev` — start local development server
- `pnpm typecheck` — run TypeScript type checks (`tsc --noEmit`)
- `pnpm lint` — run ESLint with the Next.js configuration
- `pnpm build` — build the static site into `out/`

## Environment variables

See `.env.example`:

- `NEXT_PUBLIC_SITE_URL` — canonical public origin (e.g. `https://example.com`), used for canonical links, `hreflang` alternates, `sitemap.xml`, `robots.txt`, Open Graph tags, and JSON-LD. Defaults to `http://localhost:3000`.
- `NEXT_PUBLIC_SHOW_TRAINING_PHOTOS` — optional build-time override (`true` / `false`) for training photos; defaults to `false`.

## Project structure: copy, config, and articles

- `lib/company.ts` — central company details (name, SIP3MI licence, SISKOP2MI links, head office address, office phone, WhatsApp link builder, and `email`).
- `lib/site-config.ts` — site URL normalization and `showTrainingPhotos` flag (default `false`).
- `content/types.ts` — TypeScript interface enforcing identical keys across languages.
- `content/en.ts` and `content/id.ts` — all English and Indonesian UI and page copy.
- `lib/articles.ts` — Markdown article loader (`gray-matter` + `marked`).
- `content/articles/README.md` — step-by-step guide on how to add and publish articles.

### Empty email config

`company.email` in `lib/company.ts` is intentionally left empty (`""`). The site renders an email link only if `company.email` is set to a non-empty value.

## How the WhatsApp enquiry form works

The enquiry form (`components/EnquiryForm.tsx`) runs entirely in the browser with no backend:

1. Visitors select their audience (Employer or agency / Job seeker / Other), enter their name (required), and optionally fill in country, type of worker / work, and message.
2. On submit, the component validates that a name is entered, composes a plain-text WhatsApp message using the language-specific template (omitting empty optional lines), and opens the `wa.me` link in a new tab.
3. Nothing is stored or sent anywhere else until the visitor sends the message inside WhatsApp.

## Training photos

By default (`showTrainingPhotos: false`), training photos are completely disabled: no training photo paths are emitted in HTML, CSS, JavaScript bundles, Open Graph/Twitter tags, JSON-LD, or `sitemap.xml`, and the training gallery section is omitted. Only the head office photo (`public/images/photos/head-office-building.*`), the company logo, and the decorative generated illustrations are rendered.

To enable training photos once publication consent is confirmed:

1. Ensure the training photo files (`.webp`, `-800.webp`, and `.jpg` variants, stripped of EXIF/GPS metadata) are placed in `public/images/photos/`.
2. Enable the flag either for a single build via `NEXT_PUBLIC_SHOW_TRAINING_PHOTOS=true pnpm build` or permanently by updating `showTrainingPhotos` in `lib/site-config.ts`.
3. Deliberately remove the corresponding lines in `.gitignore` for the training photo files before staging or committing them to the repository.

If the flag is turned on while any training photo files are missing from `public/images/photos/`, the build still succeeds and automatically falls back to the flag-off layout for those missing photos.

## Deployment (static host)

Run `pnpm build` with `NEXT_PUBLIC_SITE_URL` set to the production domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example pnpm build
```

Deploy the generated `out/` directory to any static host (Cloudflare Pages, Netlify, Vercel static, GitHub Pages, S3/CloudFront, Nginx, etc.). Trailing slashes are enabled (`trailingSlash: true`), so each route outputs `<route>/index.html`.

## Indonesian text pending native review

The following newly written Indonesian strings in `content/id.ts` are awaiting review by a native Indonesian speaker:

### Global navigation, buttons, and footer

- `Beranda`
- `Untuk Pemberi Kerja & Agensi`
- `Untuk Pencari Kerja`
- `Tentang Kami & Izin`
- `Kantor`
- `Artikel`
- `Kontak`
- `Chat via WhatsApp`
- `Tanya sebagai pemberi kerja atau agensi`
- `Tanya tentang bekerja di luar negeri`
- `Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) berlisensi. SIP3MI No. 91201093322550001.`
- `Cek izin kami di SISKOP2MI`
- `Lewati ke konten`

### Pre-filled WhatsApp messages

- `Halo PT Sukma Karya Sejati, saya menemukan situs web Anda dan ingin mendapatkan informasi lebih lanjut.`
- `Halo PT Sukma Karya Sejati, saya pemberi kerja / agensi perekrutan yang tertarik dengan pekerja Indonesia. Negara: ___ Jenis pekerja: ___ Jumlah pekerja: ___`
- `Halo PT Sukma Karya Sejati, saya tertarik bekerja di luar negeri. Kota saya: ___ Jenis pekerjaan: ___ Negara yang saya minati: ___`
- `Halo PT Sukma Karya Sejati, saya membaca artikel "{title}" dan punya pertanyaan.`

### Home

- `PT Sukma Karya Sejati | Perusahaan Penempatan Pekerja Migran Indonesia Berlisensi`
- `PT Sukma Karya Sejati adalah perusahaan penempatan berlisensi (P3MI), berdiri sejak 1996, yang menempatkan pekerja Indonesia di 8 negara. Pemberi kerja, agensi, dan pencari kerja: hubungi via WhatsApp.`
- `Pekerja Indonesia, dipersiapkan dan ditempatkan oleh perusahaan berlisensi`
- `SIP3MI No. 91201093322550001 · Status di SISKOP2MI: Aktif · Cek izin kami di SISKOP2MI`
- `Anda siapa?`
- `Pemberi Kerja & Agensi`
- `Beri tahu kami jenis pekerja dan negara yang Anda butuhkan.`
- `Pencari Kerja`
- `Tanyakan tentang bekerja di luar negeri dan cara mengecek apakah perusahaan penempatan berlisensi.`
- `Tentang Perusahaan Kami`
- `Selengkapnya tentang kami dan izin kami →`
- `Bidang penempatan pekerja`
- `Ketersediaan bergantung pada permintaan saat ini. Tanyakan kepada kami via WhatsApp.`
- `Kegiatan pelatihan`
- `Hubungi kami via WhatsApp`
- `Pemberi kerja, agensi, dan pencari kerja dapat mengirim pesan langsung kepada kami.`

### For Employers & Agencies

- `Untuk Pemberi Kerja & Agensi | Pekerja Indonesia | PT Sukma Karya Sejati`
- `Rekrut pekerja Indonesia melalui PT Sukma Karya Sejati, perusahaan penempatan berlisensi (SIP3MI 91201093322550001) yang berdiri sejak 1996. Kirim kebutuhan Anda via WhatsApp.`
- `Pekerja Indonesia untuk pemberi kerja dan agensi di luar negeri`
- `Yang perlu dicantumkan dalam pertanyaan Anda`
- `Negara penempatan`
- `Jenis pekerja atau bidang`
- `Jumlah pekerja`
- `Keterampilan atau kemampuan bahasa khusus`
- `Kami membalas melalui WhatsApp.`
- `Bidang`
- `Persiapan dan pelatihan`
- `Cek izin kami`
- `PT Sukma Karya Sejati memiliki SIP3MI No. 91201093322550001, terbit 5 November 2021. Anda dapat melihat profil perusahaan kami di situs SISKOP2MI pemerintah.`

### For Job Seekers

- `Untuk Pencari Kerja | Bekerja di Luar Negeri dengan PT Sukma Karya Sejati`
- `Tertarik bekerja di luar negeri? Tanyakan kepada PT Sukma Karya Sejati, perusahaan penempatan berlisensi yang berdiri sejak 1996, via WhatsApp, dan cek izin kami di SISKOP2MI.`
- `Tertarik bekerja di luar negeri?`
- `Sebelum mendaftar ke mana pun, cek izinnya`
- `Gunakan hanya perusahaan penempatan yang berlisensi dari pemerintah Indonesia. Anda dapat mengecek PT Sukma Karya Sejati (SIP3MI No. 91201093322550001) dan perusahaan lain di SISKOP2MI, sistem resmi kementerian pelindungan pekerja migran Indonesia.`
- `Jenis pekerjaan`
- `Yang perlu disampaikan via WhatsApp`
- `Kota Anda`
- `Jenis pekerjaan yang Anda inginkan`
- `Negara yang Anda minati`
- `Berhati-hatilah terhadap siapa pun yang meminta Anda membayar ke rekening pribadi atau menjanjikan pekerjaan tanpa proses yang jelas. Jika ragu, cek perusahaan tersebut di SISKOP2MI.`

### About & Licence

- `Tentang PT Sukma Karya Sejati | Izin SIP3MI 91201093322550001`
- `PT Sukma Karya Sejati, berdiri sejak 1996, adalah Perusahaan Penempatan Pekerja Migran Indonesia (P3MI) berlisensi, SIP3MI No. 91201093322550001, terbit 5 November 2021.`
- `Tentang PT Sukma Karya Sejati`
- `Visi`
- `Misi`
- `Izin`
- `Perusahaan Penempatan Pekerja Migran Indonesia (P3MI)`
- `Aktif (sesuai SISKOP2MI)`
- `Lihat profil kami di SISKOP2MI`
- `Kantor pusat kami di Kalideres, Jakarta Barat.`

### Office

- `Kantor | PT Sukma Karya Sejati, Kalideres, Jakarta Barat`
- `Kunjungi atau hubungi kantor pusat PT Sukma Karya Sejati di Ruko Kalideres Indah II, Jl. Peta Selatan, Kalideres, Jakarta Barat 11840. Kontak WhatsApp dan telepon.`
- `Kantor kami`
- `Kantor Pusat`
- `Telepon kantor: 021-6194664`
- `Buka di Google Maps`

### Articles

- `Artikel | PT Sukma Karya Sejati`
- `Artikel dari PT Sukma Karya Sejati tentang bekerja di luar negeri, penempatan dan persiapan pekerja migran Indonesia, serta perekrutan pekerja Indonesia.`
- `Berita dan panduan dari PT Sukma Karya Sejati.`
- `Belum ada artikel yang diterbitkan. Untuk pertanyaan, hubungi kami via WhatsApp.`
- `Baca artikel`
- `Diterbitkan`
- `Diperbarui`
- `Kembali ke artikel`
- `Ada pertanyaan? Chat via WhatsApp`

### Contact & Enquiry Form

- `Kontak PT Sukma Karya Sejati | WhatsApp dan Kantor`
- `Hubungi PT Sukma Karya Sejati via WhatsApp atau di kantor pusat di Kalideres, Jakarta Barat. Pemberi kerja, agensi, dan pencari kerja dipersilakan bertanya.`
- `Hubungi kami`
- `Cara tercepat menghubungi kami adalah melalui WhatsApp.`
- `Kirim pertanyaan via WhatsApp`
- `Saya…` (`Pemberi kerja atau agensi` / `Pencari kerja` / `Lainnya`)
- `Nama`
- `Mohon isi nama Anda.`
- `Negara` (`Negara penempatan` / `Negara yang diminati`)
- `Jenis pekerja / pekerjaan`
- `Pesan`
- `Lanjutkan via WhatsApp`
- `Ini akan membuka WhatsApp dengan pesan Anda yang sudah terisi. Tidak ada yang terkirim sampai Anda menekan kirim di WhatsApp.`
- `Halo PT Sukma Karya Sejati,\nSaya: {audience}\nNama: {name}\nNegara: {country}\nJenis pekerja / pekerjaan: {work}\nPesan: {message}`

### Image alt text

- `Tampak depan gedung kantor pusat PT Sukma Karya Sejati dengan papan nama perusahaan`
- `Kelompok peserta pelatihan caregiver berseragam biru berfoto bersama di dalam ruangan`
- `Peserta pelatihan berseragam biru membantu orang yang berbaring di tempat tidur saat latihan pispot`
- `Dua peserta pelatihan mengukur tekanan darah orang yang berbaring di tempat tidur`
- `Empat peserta pelatihan membentangkan seprai di tempat tidur saat latihan merapikan tempat tidur`
- `Peserta pelatihan membantu orang yang berjalan dengan tongkat kruk`
- `Peserta pelatihan mendorong orang dengan kursi roda menaiki tanjakan`
- `Siswa duduk di kelas menghadap layar bertuliskan "Japanese Class"`
- `Peserta pelatihan berkaus merah dan gelap berjalan berbaris di jalur luar ruangan`
- `Peserta pelatihan berkaus merah "PT Sukma Karya Sejati" duduk di lantai mendengarkan pembicara`
- `Peserta pelatihan konstruksi berhelm dan rompi kuning duduk di lantai ruang pelatihan`
- `Peserta pelatihan berhelm kuning berlatih pengkabelan pada papan latihan kelistrikan`
- `Peserta pelatihan memplester panel dinding bernomor saat latihan konstruksi`
