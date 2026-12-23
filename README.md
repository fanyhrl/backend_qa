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

## Deploy ke Vercel

`api/[...slug].ts` membungkus Express app menjadi satu serverless function —
semua request `/api/*` diroute ke sana. `vercel.json` menjalankan
`db:generate:prod` saat install agar Prisma client dibuat untuk Postgres.

1. Import repo ini di Vercel — framework preset **Other**.
2. Tab **Storage** → create **Postgres (Neon)** → connect ke project
   (env `DATABASE_URL` otomatis terisi).
3. Deploy.
4. Buat tabel production (sekali, dari lokal):

   ```bash
   DATABASE_URL="<url-dari-vercel>" npx prisma db push --schema prisma/schema.prod.prisma
   npm run db:generate:prod
   DATABASE_URL="<url>" npm run db:seed   # opsional
   npm run db:generate                    # kembalikan client sqlite utk lokal
   ```
