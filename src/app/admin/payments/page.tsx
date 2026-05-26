"use client";

import { AdminShell } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { mockBookings, ADVANCE_PERCENTAGE } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

export default function AdminPaymentsPage() {
  const totalAdvance = mockBookings.reduce((s, b) => s + b.advancePaid, 0);
  const totalPending = mockBookings.reduce((s, b) => s + (b.totalAmount - b.advancePaid), 0);

  return (
    <AdminShell title="Payments & Reports">
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <p className="text-sm text-slate-400">Advance Collected</p>
          <p className="mt-2 text-2xl font-bold text-[#FBB03B]">{formatCurrency(totalAdvance)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Pending at Stadium</p>
          <p className="mt-2 text-2xl font-bold text-white">{formatCurrency(totalPending)}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-400">Advance Rate</p>
          <p className="mt-2 text-2xl font-bold text-white">{ADVANCE_PERCENTAGE}%</p>
        </Card>
      </div>
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-slate-400">
              <th className="p-4">Booking</th>
              <th className="p-4">Customer</th>
              <th className="p-4">Date</th>
              <th className="p-4">Total</th>
              <th className="p-4">Advance</th>
              <th className="p-4">Balance</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {mockBookings.map((b) => (
              <tr key={b.id} className="border-b border-white/5">
                <td className="p-4 text-slate-300">{b.id}</td>
                <td className="p-4 text-white">{b.customerName}</td>
                <td className="p-4 text-slate-400">{formatDate(b.date)}</td>
                <td className="p-4 text-white">{formatCurrency(b.totalAmount)}</td>
                <td className="p-4 text-[#FBB03B]">{formatCurrency(b.advancePaid)}</td>
                <td className="p-4 text-slate-300">{formatCurrency(b.totalAmount - b.advancePaid)}</td>
                <td className="p-4"><Badge status={b.status}>{b.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AdminShell>
  );
}
