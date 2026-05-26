"use client";

import { AdminShell } from "@/components/admin/AdminHeader";
import { StatCard } from "@/components/admin/StatCard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { mockBookings, ballStock } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Calendar, Users, Package, IndianRupee, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function AdminDashboardPage() {
  const pending = mockBookings.filter((b) => b.status === "pending").length;
  const revenue = mockBookings.reduce((s, b) => s + b.advancePaid, 0);
  const totalBalls = ballStock.reduce((s, b) => s + b.current, 0);

  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 mb-8">
        <StatCard label="Pending Bookings" value={pending} icon={Calendar} color="#ED1C24" trend="Needs review" />
        <StatCard label="Total Bookings" value={mockBookings.length} icon={Users} color="#F7931E" />
        <StatCard label="Advance Collected" value={formatCurrency(revenue)} icon={IndianRupee} color="#FBB03B" />
        <StatCard label="Ball Stock" value={totalBalls} icon={Package} color="#39B54A" trend="Units available" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-white">Recent Bookings</h2>
            <Link href="/admin/bookings">
              <Button variant="ghost" size="sm">View all</Button>
            </Link>
          </div>
          <div className="space-y-3">
            {mockBookings.map((b) => (
              <div key={b.id} className="flex items-center justify-between p-3 rounded-xl bg-[#0b1219]">
                <div>
                  <p className="text-sm font-medium text-white">{b.customerName}</p>
                  <p className="text-xs text-slate-500">{formatDate(b.date)} · {b.slotLabel}</p>
                </div>
                <div className="text-right">
                  <Badge status={b.status}>{b.status}</Badge>
                  <p className="text-xs text-slate-400 mt-1">{formatCurrency(b.advancePaid)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-[#39B54A]" />
            Quick Actions
          </h2>
          <div className="grid gap-2">
            {[
              { href: "/admin/bookings", label: "Approve pending bookings" },
              { href: "/admin/slots", label: "Manage slots & pricing" },
              { href: "/admin/inventory", label: "Update ball inventory" },
              { href: "/admin/stream", label: "Set live stream URL" },
            ].map((action) => (
              <Link
                key={action.href}
                href={action.href}
                className="block p-3 rounded-xl bg-[#0b1219] text-sm text-slate-300 hover:bg-white/5 hover:text-[#FBB03B] transition-colors"
              >
                → {action.label}
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </AdminShell>
  );
}
