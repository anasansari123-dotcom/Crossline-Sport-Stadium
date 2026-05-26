"use client";

import { useState } from "react";
import { MediaImage } from "@/components/media/MediaImage";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { stadiumInfo } from "@/lib/data";
import { images } from "@/lib/media";
import { PageHero } from "@/components/media/PageHero";
import { ContactList } from "@/components/contact/ContactList";
import { Mail, MapPin, Clock, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div>
      <PageHero
        badge="Contact"
        title="Get In Touch"
        description="Questions about bookings, events, or facilities? Reach our team in Muzaffarnagar."
        image={images.contact.hero}
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative aspect-[21/9] rounded-2xl overflow-hidden mb-10 ring-1 ring-white/10">
            <MediaImage src={images.contact.location} alt="Crossline Cricket Stadium location" fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#070d12] via-[#070d12]/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 max-w-2xl">
              <p className="text-white font-semibold text-lg">{stadiumInfo.name}</p>
              <p className="text-slate-200 text-sm mt-2 leading-relaxed">{stadiumInfo.address}</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="space-y-4">
              <Card className="flex gap-4">
                <MapPin className="h-5 w-5 shrink-0 text-[#39B54A]" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Address</p>
                  <p className="text-sm text-white mt-1 leading-relaxed">{stadiumInfo.address}</p>
                </div>
              </Card>
              <Card>
                <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">Call Us</p>
                <ContactList compact />
              </Card>
              <Card className="flex gap-4">
                <Mail className="h-5 w-5 shrink-0 text-[#ED1C24]" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Email</p>
                  <a
                    href={`mailto:${stadiumInfo.email}`}
                    className="text-sm text-white mt-0.5 hover:text-[#FBB03B] transition-colors"
                  >
                    {stadiumInfo.email}
                  </a>
                </div>
              </Card>
              <Card className="flex gap-4">
                <Clock className="h-5 w-5 shrink-0 text-[#FBB03B]" />
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wide">Hours</p>
                  <p className="text-sm text-white mt-0.5">{stadiumInfo.hours}</p>
                </div>
              </Card>
            </div>
            <Card className="lg:col-span-2">
              {sent ? (
                <div className="text-center py-12">
                  <CheckCircle className="h-12 w-12 mx-auto text-[#39B54A]" />
                  <h2 className="mt-4 text-xl font-bold text-white">Message Sent!</h2>
                  <p className="mt-2 text-slate-400">We&apos;ll get back to you shortly.</p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSent(true);
                  }}
                  className="space-y-4"
                >
                  <h2 className="text-xl font-bold text-white mb-2">Send a Message</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="cname">Name</Label>
                      <Input id="cname" required placeholder="Your name" />
                    </div>
                    <div>
                      <Label htmlFor="cemail">Email</Label>
                      <Input id="cemail" type="email" required placeholder="you@email.com" />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="cphone">Phone</Label>
                    <Input id="cphone" type="tel" placeholder="10-digit mobile number" />
                  </div>
                  <div>
                    <Label htmlFor="csubject">Subject</Label>
                    <Input id="csubject" required placeholder="Booking inquiry" />
                  </div>
                  <div>
                    <Label htmlFor="cmessage">Message</Label>
                    <Textarea id="cmessage" rows={5} required placeholder="How can we help?" />
                  </div>
                  <Button type="submit">Send Message</Button>
                </form>
              )}
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
