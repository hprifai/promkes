
import "dotenv/config";
import bcrypt from "bcryptjs";

import { seedPrisma } from "./seed-client";

async function main() {
  const email = process.env.KEPALA_EMAIL?.trim().toLowerCase();
  const password = process.env.KEPALA_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "KEPALA_EMAIL dan KEPALA_PASSWORD harus diisi di .env"
    );
  }

  if (password.length < 8) {
    throw new Error("Password minimal 8 karakter.");
  }

  const passwordHash = await bcrypt.hash(password, 8);

  const user = await seedPrisma.adminUser.upsert({
    where: { email },
    update: {
      role: "kepala_puskesmas",
      isActive: true,
    },
    create: {
      email,
      passwordHash,
      role: "kepala_puskesmas",
      isActive: true,
    },
  });

  console.log("Akun Kepala Puskesmas berhasil disiapkan.");
  console.log("Email:", user.email);
  console.log("Role:", user.role);
}

main()
  .catch((error) => {
    console.error("Gagal membuat akun:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await seedPrisma.$disconnect();
  });
