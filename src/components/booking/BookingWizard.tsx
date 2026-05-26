"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { ADVANCE_PERCENTAGE, blockedDates, timeSlots } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Calendar, CheckCircle, CreditCard, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import { MediaImage } from "@/components/media/MediaImage";
import { images } from "@/lib/media";

type Step = "slot" | "details" | "payment" | "done";

export function BookingWizard() {
  const [step, setStep] = useState<Step>("slot");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });

  const slot = timeSlots.find((s) => s.id === selectedSlot);
  const total = slot?.price ?? 0;
  const advance = Math.round((total * ADVANCE_PERCENTAGE) / 100);
  const remaining = total - advance;
  const isBlocked = blockedDates.includes(selectedDate);

  const handleSubmit = () => {
    setStep("done");
  };

  if (step === "done") {
    return (
      <Card className="max-w-lg mx-auto text-center py-12">
        <CheckCircle className="h-16 w-16 mx-auto text-[#39B54A]" />
        <h2 className="mt-6 text-2xl font-bold text-white">Booking Request Submitted!</h2>
        <p className="mt-3 text-slate-400">
          A confirmation email has been sent to <strong className="text-white">{form.email}</strong>.
          Admin will review and you&apos;ll receive approval email once confirmed.
        </p>
        <div className="mt-6 p-4 rounded-xl bg-white/5 text-left text-sm space-y-2">
          <p><span className="text-slate-500">Date:</span> {selectedDate}</p>
          <p><span className="text-slate-500">Slot:</span> {slot?.label}</p>
          <p><span className="text-slate-500">Advance paid:</span> {formatCurrency(advance)}</p>
          <Badge status="pending">Pending Approval</Badge>
        </div>
        <Button className="mt-8" onClick={() => { setStep("slot"); setSelectedSlot(""); setSelectedDate(""); }}>
          Book Another Slot
        </Button>
      </Card>
    );
  }

  return (
    <div className="grid lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        {step === "slot" && (
          <>
            <Card>
              <Label htmlFor="date">Select Date</Label>
              <Input
                id="date"
                type="date"
                min={new Date().toISOString().split("T")[0]}
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="mt-2"
              />
              {isBlocked && (
                <p className="mt-2 text-sm text-red-400">This date is unavailable. Please choose another date.</p>
              )}
            </Card>
            <div className="space-y-3">
              <h3 className="font-semibold text-white flex items-center gap-2">
                <Calendar className="h-5 w-5 text-[#F7931E]" />
                Available Slots
              </h3>
              {timeSlots.map((s) => (
                <button
                  key={s.id}
                  disabled={!s.available || isBlocked}
                  onClick={() => setSelectedSlot(s.id)}
                  className={cn(
                    "w-full text-left p-4 rounded-xl border transition-all",
                    selectedSlot === s.id
                      ? "border-[#F7931E] bg-[#F7931E]/10"
                      : "border-white/10 bg-[#1a2736]/50 hover:border-white/20",
                    (!s.available || isBlocked) && "opacity-50 cursor-not-allowed"
                  )}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-medium text-white">{s.label}</p>
                      <p className="text-sm text-slate-400">{s.start} – {s.end}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-[#FBB03B]">{formatCurrency(s.price)}</p>
                      {!s.available && <Badge className="mt-1">Unavailable</Badge>}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <Button
              disabled={!selectedDate || !selectedSlot || isBlocked}
              onClick={() => setStep("details")}
            >
              Continue
            </Button>
          </>
        )}

        {step === "details" && (
          <Card className="space-y-4">
            <h3 className="font-semibold text-white">Your Details</h3>
            <div>
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Doe" />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@email.com" />
            </div>
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="10-digit mobile number" />
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("slot")}>Back</Button>
              <Button disabled={!form.name || !form.email || !form.phone} onClick={() => setStep("payment")}>
                Continue to Payment
              </Button>
            </div>
          </Card>
        )}

        {step === "payment" && (
          <Card className="space-y-4">
            <h3 className="font-semibold text-white flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-[#F7931E]" />
              Advance Payment ({ADVANCE_PERCENTAGE}%)
            </h3>
            <p className="text-sm text-slate-400">
              Pay advance now to confirm your booking request. Remaining amount due at stadium.
            </p>
            <div className="p-4 rounded-xl bg-[#0b1219] border border-white/10 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Total</span>
                <span className="text-white">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Advance ({ADVANCE_PERCENTAGE}%)</span>
                <span className="text-[#FBB03B] font-semibold">{formatCurrency(advance)}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-white/10 pt-2">
                <span className="text-slate-400">At stadium</span>
                <span className="text-white">{formatCurrency(remaining)}</span>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-dashed border-white/20 text-center text-sm text-slate-500">
              Payment gateway placeholder — demo UI only
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep("details")}>Back</Button>
              <Button onClick={handleSubmit}>Pay {formatCurrency(advance)} & Submit</Button>
            </div>
          </Card>
        )}
      </div>

      <div className="space-y-4">
        <div className="relative aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-white/10 hidden lg:block">
          <MediaImage src={images.booking.ground} alt="Crossline cricket ground" fill className="object-cover" sizes="400px" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070d12]/90 to-transparent" />
          <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">Your match awaits at Crossline</p>
        </div>
        <Card className="sticky top-24">
          <h3 className="font-semibold text-white mb-4">Booking Summary</h3>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Date</dt>
              <dd className="text-white">{selectedDate || "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Slot</dt>
              <dd className="text-white">{slot?.label || "—"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Total</dt>
              <dd className="text-white font-semibold">{total ? formatCurrency(total) : "—"}</dd>
            </div>
          </dl>
          <div className="mt-6 pt-4 border-t border-white/10 space-y-2 text-xs text-slate-500">
            <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> Email on submission</p>
            <p className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5" /> Approval email after review</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
