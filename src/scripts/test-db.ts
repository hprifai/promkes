
import "dotenv/config";

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "../generated/prisma/client";

const config = {
  host: process.env.DATABASE_HOST || "localhost",
  port: Number(process.env.DATABASE_PORT || 3307),
  user: process.env.DATABASE_USER || "root",
  password: process.env.DATABASE_PASSWORD || "",
  database: process.env.DATABASE_NAME || "db_promkes",
};

console.log("Konfigurasi koneksi:");
console.log({
  host: config.host,
  port: config.port,
  user: config.user,
  database: config.database,
});

const adapter = new PrismaMariaDb({
  ...config,
  connectionLimit: 5,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("\nMenguji koneksi Prisma ke MariaDB...");

  const result = await prisma.$queryRaw<
    Array<{
      version: string;
      database_name: string;
      port: number;
    }>
  >`
    SELECT
      VERSION() AS version,
      DATABASE() AS database_name,
      @@port AS port
  `;

  console.log("\nKoneksi berhasil!");
  console.table(result);
}

main()
  .catch((error) => {
    console.error("\nKoneksi gagal:");
    console.dir(error, { depth: 10 });
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
