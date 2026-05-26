"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { mockBookings } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import type { Booking, BookingStatus } from "@/lib/types";
import { Check, X, Mail } from "lucide-react";

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [filter, setFilter] = useState<BookingStatus | "all">("all");

  const filtered = filter === "all" ? bookings : bookings.filter((b) => b.status === filter);

  const updateStatus = (id: string, status: BookingStatus) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    alert(`Email notification sent: Booking ${status}`);
  };

  return (
    <AdminShell title="Bookings">
      <div className="flex flex-wrap gap-2 mb-6">
        {(["all", "pending", "approved", "rejected"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${
              filter === f ? "bg-[#F7931E]/20 text-[#FBB03B]" : "bg-white/5 text-slate-400"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <Card className="overflow-x-auto p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-slate-400">
              <th className="p-4 font-medium">ID</th>
              <th className="p-4 font-medium">Customer</th>
              <th className="p-4 font-medium">Date / Slot</th>
              <th className="p-4 font-medium">Amount</th>
              <th className="p-4 font-medium">Status</th>
              <th className="p-4 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((b) => (
              <tr key={b.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                <td className="p-4 text-slate-300">{b.id}</td>
                <td className="p-4">
                  <p className="text-white font-medium">{b.customerName}</p>
                  <p className="text-xs text-slate-500">{b.email}</p>
                </td>
                <td className="p-4 text-slate-300">
                  {formatDate(b.date)}
                  <br />
                  <span className="text-xs text-slate-500">{b.slotLabel}</span>
                </td>
                <td className="p-4">
                  <p className="text-white">{formatCurrency(b.totalAmount)}</p>
                  <p className="text-xs text-[#FBB03B]">Adv: {formatCurrency(b.advancePaid)}</p>
                </td>
                <td className="p-4">
                  <Badge status={b.status}>{b.status}</Badge>
                </td>
                <td className="p-4">
                  {b.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="secondary" onClick={() => updateStatus(b.id, "approved")}>
                        <Check className="h-3.5 w-3.5" />
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => updateStatus(b.id, "rejected")}>
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  )}
                  {b.status !== "pending" && (
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Mail className="h-3 w-3" /> Email sent
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </AdminShell>
  );
}
