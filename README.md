# backend_qa — QA Tools API

REST API untuk Test Case Tracker — Express + TypeScript + Prisma + Zod.

- **Lokal**: SQLite (`dev.db`), langsung jalan tanpa setup.
- **Production**: Vercel serverless function + Neon Postgres (`schema.prod.prisma`).

## Menjalankan lokal

```bash
npm install
npx prisma db push   # buat dev.db
npm run db:seed      # data contoh (opsional)
npm run dev          # http://localhost:4000
```

Test: `npm test`

## Endpoints

| Method | Endpoint            | Deskripsi                               |
| ------ | ------------------- | --------------------------------------- |
| GET    | `/api/health`       | Health check                            |
| GET    | `/api/test-cases`   | List (query: `q`, `status`, `priority`) |
| POST   | `/api/test-cases`   | Buat test case                          |
| PATCH  | `/api/test-cases/:id` | Update field                          |
| DELETE | `/api/test-cases/:id` | Hapus test case                       |
| GET    | `/api/stats`        | Statistik per status & priority         |

## Deploy ke Render

`render.yaml` mendefinisikan web service Node. Saat build: generate Prisma
client Postgres (`schema.prod.prisma`), compile TypeScript, `prisma db push`
(membuat tabel), lalu seed data contoh (dilewati jika tabel sudah berisi).

1. Buat database Postgres gratis di https://console.neon.tech dan salin
   connection string-nya.
2. Dashboard Render → **New → Blueprint** → pilih repo ini.
3. Isi `DATABASE_URL` dengan connection string Neon saat diminta → **Apply**.
4. API tersedia di `https://<nama-service>.onrender.com/api/health`.

Catatan: plan free Render tidur setelah ±15 menit idle, request pertama
setelahnya butuh waktu lebih lama.

`api/[...slug].ts` dan `vercel.json` tetap ada sebagai alternatif deploy ke Vercel.
