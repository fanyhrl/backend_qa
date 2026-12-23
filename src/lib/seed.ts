import "dotenv/config";
import { prisma } from "./prisma";

const samples = [
  {
    title: "Login dengan kredensial valid",
    description: "User bisa login menggunakan email dan password yang benar.",
    priority: "CRITICAL",
    status: "PASSED",
  },
  {
    title: "Login dengan password salah",
    description: "Sistem menolak login dan menampilkan pesan error.",
    priority: "HIGH",
    status: "PASSED",
  },
  {
    title: "Reset password via email",
    description: "Link reset password terkirim dan token valid selama 15 menit.",
    priority: "HIGH",
    status: "FAILED",
  },
  {
    title: "Upload avatar maks 2MB",
    description: "File > 2MB ditolak dengan pesan yang jelas.",
    priority: "MEDIUM",
    status: "BLOCKED",
  },
  {
    title: "Filter transaksi by date range",
    description: "Tabel transaksi terfilter sesuai tanggal yang dipilih.",
    priority: "MEDIUM",
    status: "UNTESTED",
  },
  {
    title: "Export laporan ke CSV",
    description: "File CSV terunduh dengan kolom dan data yang sesuai.",
    priority: "LOW",
    status: "UNTESTED",
  },
  {
    title: "Session timeout setelah 30 menit",
    description: "User otomatis logout setelah idle 30 menit.",
    priority: "HIGH",
    status: "UNTESTED",
  },
  {
    title: "Validasi field wajib di form registrasi",
    description: "Field kosong menampilkan pesan validasi per field.",
    priority: "MEDIUM",
    status: "PASSED",
  },
];

async function main() {
  const count = await prisma.testCase.count();
  if (count > 0) {
    console.log(`Skip seed — ${count} test cases already exist.`);
    return;
  }
  await prisma.testCase.createMany({ data: samples });
  console.log(`Seeded ${samples.length} test cases.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
