
import "server-only";

import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function requireDashboardUser() {
  const session = await auth();

  const [totalServices, totalExaminations] = await Promise.all([
    prisma.puskesmasService.count({
      where: {
        isActive: true,
        deletedAt: null,
      },
    }),
  
    prisma.laboratoryExamination.count({
      where: {
        isActive: true,
        deletedAt: null,
      },
    }),
  ]);

  if (!session?.user?.id) {
    redirect("/admin/login");
  }

  const user = await prisma.adminUser.findUnique({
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

  if (!user || !user.isActive) {
    redirect("/admin/login");
  }

  if (!["admin", "kepala_puskesmas"].includes(user.role)) {
    redirect("/admin/login");
  }

  return user;
}

export async function requireAdmin() {
  const user = await requireDashboardUser();

  if (user.role !== "admin") {
    redirect("/admin/layanan-promkes");
  }

  return user;
}

export async function requireReportAccess() {
  const user = await requireDashboardUser();

  if (!["admin", "kepala_puskesmas"].includes(user.role)) {
    redirect("/admin/layanan-promkes");
  }

  return user;
}
