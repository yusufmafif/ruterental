# ruterental

Situs rental mobil **RUTE** — SvelteKit + Svelte 5.

Area layanan: Tasikmalaya · Garut · Bandung.

## Fitur

- Kalkulator sewa (lokasi, tanggal, lepas kunci / + sopir)
- Katalog armada: filter kategori, sortir harga/kapasitas, modal spek
- Drawer pemesanan + ringkasan WhatsApp
- Hero dark panel, navbar mobile floating (slide transition)

## Dev

```sh
npm install
npm run dev        # http://localhost:5173
npm run build      # build produksi
npm run preview
```

## Struktur

```
src/
  app.css              # seluruh styling global
  lib/data.js          # data armada, tarif lokasi, ikon
  lib/store.svelte.js  # state reaktif ($state) + helper harga
  lib/*.svelte         # komponen section
  routes/+page.svelte  # komposisi halaman
static/assets/         # gambar unit
```
