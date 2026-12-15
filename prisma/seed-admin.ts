
import "dotenv/config";
import bcrypt from "bcryptjs";

import { seedPrisma } from "./seed-client";

async function main() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error(
      "ADMIN_EMAIL dan ADMIN_PASSWORD harus diisi di file .env."
    );
  }

  if (password.length < 8) {
    throw new Error("Password admin minimal 12 karakter.");
  }

  const existingAdmin = await seedPrisma.adminUser.findUnique({
    where: { email },
  });

  if (existingAdmin) {
    throw new Error(
      `Akun admin dengan email ${email} sudah terdaftar.`
    );
  }

  const passwordHash = await bcrypt.hash(password, 8);

  const admin = await seedPrisma.adminUser.create({
    data: {
      email,
      passwordHash,
      role: "admin",
      isActive: true,
    },
  });

  console.log("\nAkun admin berhasil dibuat!");
  console.log("Email:", admin.email);
  console.log("Role:", admin.role);
  console.log("Status:", admin.isActive ? "Aktif" : "Nonaktif");
}

main()
  .catch((error) => {
    console.error("\nGagal membuat akun admin:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await seedPrisma.$disconnect();
  });
