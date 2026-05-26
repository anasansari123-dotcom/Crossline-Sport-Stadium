"use client";

import { AdminShell } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { customers } from "@/lib/data";
import { formatDate } from "@/lib/utils";

export default function AdminCustomersPage() {
  return (
    <AdminShell title="Customers">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {customers.map((c) => (
          <Card key={c.id} hover>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#ED1C24] to-[#F7931E] flex items-center justify-center text-white font-bold">
                {c.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-white">{c.name}</p>
                <p className="text-xs text-slate-500">{c.email}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-slate-500 text-xs">Bookings</p>
                <p className="text-white font-medium">{c.totalBookings}</p>
              </div>
              <div>
                <p className="text-slate-500 text-xs">Joined</p>
                <p className="text-white font-medium">{formatDate(c.joinedAt)}</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-slate-500">{c.phone}</p>
          </Card>
        ))}
      </div>
    </AdminShell>
  );
}
