
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Stethoscope,
  FlaskConical,
  Newspaper,
  CalendarDays,
  ClipboardList,
  ChartNoAxesCombined,
  ChartPie,
  Building2,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";


type Props = {
  role: "admin" | "kepala_puskesmas";
  logoutAction: (formData: FormData) => void | Promise<void>;
};

const adminGroups = [
  {
    title: "MASTER DATA",
    items: [
      {
        label: "Layanan Puskesmas",
        href: "/admin/layanan-promkes/layanan",
        icon: Stethoscope,
      },
      {
        label: "Pemeriksaan Laboratorium",
        href: "/admin/layanan-promkes/laboratorium",
        icon: FlaskConical,
      },
    ],
  },
  {
    title: "MANAJEMEN KONTEN",
    items: [
      {
        label: "Artikel Edukasi",
        href: "/admin/layanan-promkes/artikel",
        icon: Newspaper,
      },
      {
        label: "Program dan Kegiatan",
        href: "/admin/layanan-promkes/program-kegiatan",
        icon: CalendarDays,
      },
    ],
  },
  {
    title: "LAPORAN",
    items: [
      {
        label: "Laporan Kegiatan",
        href: "/admin/layanan-promkes/laporan/kegiatan",
        icon: ClipboardList,
      },
      {
        label: "Rekapitulasi Program",
        href: "/admin/layanan-promkes/laporan/program",
        icon: ChartNoAxesCombined,
      },
      {
        label: "Statistik Publikasi",
        href: "/admin/layanan-promkes/laporan/publikasi",
        icon: ChartPie,
      },
    ],
  },
  {
    title: "PENGATURAN",
    items: [
      {
        label: "Profil Puskesmas",
        href: "/admin/layanan-promkes/pengaturan/profil",
        icon: Building2,
      },
      {
        label: "Pengaturan Website",
        href: "/admin/layanan-promkes/pengaturan/website",
        icon: Settings,
      },
    ],
  },
];

const kepalaGroups = [adminGroups[2]];

export default function AdminSidebar({ role, logoutAction }: Props) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const groups = role === "admin" ? adminGroups : kepalaGroups;

  const dashboardHref = "/admin/layanan-promkes";

  function isActive(href: string) {
    if (href === dashboardHref) {
      return pathname === dashboardHref;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const sidebarContent = (
    <>
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-white/15 p-2">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-sm font-bold">PROMKES</p>
              <p className="text-[10px] text-white/65">
                Puskesmas Dashboard
              </p>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="hidden rounded-lg p-2 text-white/80 hover:bg-white/10 lg:block"
          aria-label="Ubah ukuran sidebar"
        >
          {collapsed ? <ChevronRight size={19} /> : <ChevronLeft size={19} />}
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-2 text-white/80 hover:bg-white/10 lg:hidden"
          aria-label="Tutup menu"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="sidebar-scroll min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <div>
          {!collapsed && (
            <p className="mb-2 px-3 text-[10px] font-bold tracking-widest text-white/45">
              MENU UTAMA
            </p>
          )}

          <Link
            href={dashboardHref}
            onClick={() => setMobileOpen(false)}
            title={collapsed ? "Dashboard" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${
              isActive(dashboardHref)
                ? "bg-white text-primary shadow-sm"
                : "text-white/80 hover:bg-white/10 hover:text-white"
            }`}
          >
            <LayoutDashboard size={19} />
            {!collapsed && <span>Dashboard</span>}
          </Link>
        </div>

        {groups.map((group) => (
          <div key={group.title}>
            {!collapsed && (
              <p className="mb-2 px-3 text-[10px] font-bold tracking-widest text-white/45">
                {group.title}
              </p>
            )}

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    title={collapsed ? item.label : undefined}
                    className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${
                      active
                        ? "bg-white text-primary font-semibold shadow-sm"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={19} />
                    {!collapsed && <span>{item.label}</span>}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-3">
        <form action={logoutAction}>
          <button
            type="submit"
            title={collapsed ? "Keluar" : undefined}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-white/80 transition hover:bg-red-500/15 hover:text-white"
          >
            <LogOut size={19} />
            {!collapsed && <span>Keluar</span>}
          </button>
        </form>
      </div>
    </>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="fixed left-4 top-4 z-40 rounded-xl border border-border bg-white p-3 text-text shadow-card lg:hidden"
        aria-label="Buka menu"
      >
        <Menu size={21} />
      </button>

      {mobileOpen && (
        <button
          type="button"
          aria-label="Tutup navigasi"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col bg-[#134E4A] text-white transition-all duration-300 overflow-hidden ${
          collapsed ? "w-[76px]" : "w-[270px]"
        } ${
          mobileOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {sidebarContent}
      </aside>

      <div
        className={`hidden transition-all duration-300 lg:block ${
          collapsed ? "w-[76px]" : "w-[270px]"
        }`}
      />
    </>
  );
}
