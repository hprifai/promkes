
"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

const PAGE_PATH = "/admin/layanan-promkes/layanan";

function getText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function createService(formData: FormData) {
  await requireAdmin();

  const name = getText(formData, "name");
  const description = getText(formData, "description");
  const icon = getText(formData, "icon");
  const image = getText(formData, "image");
  const sortOrder = Number(formData.get("sortOrder") ?? 0);

  if (!name) throw new Error("Nama layanan wajib diisi.");

  const slug = makeSlug(name);
  if (!slug) throw new Error("Nama layanan tidak dapat dijadikan slug.");

  await prisma.puskesmasService.create({
    data: {
      name,
      slug,
      description: description || null,
      icon: icon || null,
      image: image || null,
      sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
      isActive: true,
    },
  });

  revalidatePath(PAGE_PATH);
  revalidatePath("/layanan-puskesmas");
  redirect(PAGE_PATH);
}

export async function toggleServiceStatus(formData: FormData) {
  await requireAdmin();

  const id = getText(formData, "id");

  const service = await prisma.puskesmasService.findFirst({
    where: { id, deletedAt: null },
    select: { id: true, isActive: true },
  });

  if (!service) throw new Error("Layanan tidak ditemukan.");

  await prisma.puskesmasService.update({
    where: { id },
    data: { isActive: !service.isActive },
  });

  revalidatePath(PAGE_PATH);
  revalidatePath("/layanan-puskesmas");
}

export async function deleteService(formData: FormData) {
  await requireAdmin();

  const id = getText(formData, "id");

  const service = await prisma.puskesmasService.findFirst({
    where: { id, deletedAt: null },
    select: {
      id: true,
      _count: { select: { examinations: true } },
    },
  });

  if (!service) throw new Error("Layanan tidak ditemukan.");

  if (service._count.examinations > 0) {
    throw new Error(
      "Layanan tidak dapat dihapus karena masih memiliki data pemeriksaan laboratorium."
    );
  }

  await prisma.puskesmasService.update({
    where: { id },
    data: { deletedAt: new Date(), isActive: false },
  });

  revalidatePath(PAGE_PATH);
  revalidatePath("/layanan-puskesmas");
  redirect(PAGE_PATH);
}
