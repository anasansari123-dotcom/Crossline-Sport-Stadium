"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { timeSlots, blockedDates } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import type { TimeSlot } from "@/lib/types";
import { Plus, Ban } from "lucide-react";

export default function AdminSlotsPage() {
  const [slots, setSlots] = useState<TimeSlot[]>(timeSlots);
  const [blocked, setBlocked] = useState(blockedDates);
  const [newBlockDate, setNewBlockDate] = useState("");

  const toggleSlot = (id: string) => {
    setSlots((prev) => prev.map((s) => (s.id === id ? { ...s, available: !s.available } : s)));
  };

  const updatePrice = (id: string, price: number) => {
    setSlots((prev) => prev.map((s) => (s.id === id ? { ...s, price } : s)));
  };

  return (
    <AdminShell title="Slots & Pricing">
      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">Time Slots</h2>
          <div className="space-y-3">
            {slots.map((slot) => (
              <Card key={slot.id}>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">{slot.label}</p>
                    <p className="text-sm text-slate-400">{slot.start} – {slot.end}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div>
                      <Label className="text-xs">Price (₹)</Label>
                      <Input
                        type="number"
                        value={slot.price}
                        onChange={(e) => updatePrice(slot.id, Number(e.target.value))}
                        className="w-28 mt-1"
                      />
                    </div>
                    <Button
                      size="sm"
                      variant={slot.available ? "secondary" : "outline"}
                      onClick={() => toggleSlot(slot.id)}
                    >
                      {slot.available ? "Active" : "Blocked"}
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Ban className="h-5 w-5 text-[#ED1C24]" />
            Blocked Dates
          </h2>
          <Card className="mb-4">
            <div className="flex gap-2">
              <Input type="date" value={newBlockDate} onChange={(e) => setNewBlockDate(e.target.value)} />
              <Button
                size="sm"
                onClick={() => {
                  if (newBlockDate && !blocked.includes(newBlockDate)) {
                    setBlocked([...blocked, newBlockDate]);
                    setNewBlockDate("");
                  }
                }}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </Card>
          <div className="space-y-2">
            {blocked.map((d) => (
              <div key={d} className="flex justify-between items-center p-3 rounded-xl bg-[#1a2736]">
                <span className="text-white">{d}</span>
                <Button size="sm" variant="ghost" onClick={() => setBlocked(blocked.filter((x) => x !== d))}>
                  Remove
                </Button>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-slate-500">
            Preview: Morning slot = {formatCurrency(slots[0]?.price ?? 0)}
          </p>
        </div>
      </div>
    </AdminShell>
  );
}
