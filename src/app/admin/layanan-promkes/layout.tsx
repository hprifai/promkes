
import type { ReactNode } from "react";

import { requireDashboardUser } from "@/lib/auth";
import { logoutAdmin } from "./actions";

import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopbar from "@/components/admin/AdminTopbar";

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireDashboardUser();

  return (
    <div className="min-h-screen bg-surface lg:flex">
      <AdminSidebar
        role={user.role as "admin" | "kepala_puskesmas"}
        logoutAction={logoutAdmin}
      />

      <div className="min-w-0 flex-1">
        <AdminTopbar
          email={user.email}
          role={user.role}
        />

        <main className="min-h-[calc(100vh-4rem)] min-w-0 p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
