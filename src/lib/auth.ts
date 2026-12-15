
import "server-only";

import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function requireAdmin() {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  const admin = await prisma.adminUser.findUnique({
    where: {
      id: session.user.id,
    },
    select: {
      id: true,
      email: true,
      role: true,
      isActive: true,
    },
  });

  // Pastikan akun masih terdaftar, aktif, dan memiliki hak admin.
  if (!admin || !admin.isActive || admin.role !== "admin") {
    redirect("/admin/login");
  }

  return admin;
}
