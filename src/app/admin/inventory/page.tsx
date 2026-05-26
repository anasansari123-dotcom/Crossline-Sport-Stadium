"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ballStock, ballTransactions } from "@/lib/data";
import type { BallStock } from "@/lib/types";
import { Package, ArrowDown, ArrowUp } from "lucide-react";

export default function AdminInventoryPage() {
  const [stock, setStock] = useState<BallStock[]>(ballStock);

  return (
    <AdminShell title="Ball Inventory">
      <div className="grid gap-4 sm:grid-cols-3 mb-8">
        {stock.map((item) => (
          <Card key={item.id} hover>
            <div className="flex items-center gap-3 mb-4">
              <Package className="h-8 w-8 text-[#F7931E]" />
              <div>
                <p className="font-semibold text-white">{item.type}</p>
                <p className="text-xs text-slate-500">Updated {item.lastUpdated}</p>
              </div>
            </div>
            <div className="text-3xl font-bold gradient-text font-[family-name:var(--font-sora)]">
              {item.current}
            </div>
            <p className="text-xs text-slate-500 mt-1">units in stock</p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-lg bg-[#0b1219]">
                <span className="text-slate-500 flex items-center gap-1"><ArrowDown className="h-3 w-3 text-[#39B54A]" /> Purchased</span>
                <span className="text-white font-medium">{item.purchased}</span>
              </div>
              <div className="p-2 rounded-lg bg-[#0b1219]">
                <span className="text-slate-500 flex items-center gap-1"><ArrowUp className="h-3 w-3 text-[#ED1C24]" /> Used</span>
                <span className="text-white font-medium">{item.used}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card>
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-semibold text-white">Transaction History</h2>
          <Button size="sm">+ Add Entry</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400 border-b border-white/10">
                <th className="pb-3 font-medium">Date</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Ball</th>
                <th className="pb-3 font-medium">Qty</th>
                <th className="pb-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {ballTransactions.map((t) => (
                <tr key={t.id} className="border-b border-white/5">
                  <td className="py-3 text-slate-300">{t.date}</td>
                  <td className="py-3">
                    <span className={t.type === "purchase" ? "text-[#39B54A]" : "text-[#ED1C24]"}>
                      {t.type}
                    </span>
                  </td>
                  <td className="py-3 text-white">{t.ballType}</td>
                  <td className="py-3 text-white">{t.quantity}</td>
                  <td className="py-3 text-slate-500">{t.notes || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </AdminShell>
  );
}
