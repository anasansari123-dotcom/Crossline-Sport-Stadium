import { Hero } from "@/components/home/Hero";
import { CTA } from "@/components/home/CTA";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { MediaImage } from "@/components/media/MediaImage";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { timeSlots } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { images, localMedia, videos, youtube } from "@/lib/media";
import { InlineVideo } from "@/components/media/InlineVideo";

const slotImages: Record<string, string> = {
  morning: images.slots.morning,
  day: images.slots.day,
  afternoon: images.slots.afternoon,
  evening: images.slots.evening,
  night: images.slots.night,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <section className="py-20 border-y border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden ring-1 ring-white/10 bg-black">
                <video
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  className="h-full w-full object-cover"
                  aria-label="Crossline cricket ground"
                >
                  <source src={localMedia.groundVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-[#070d12]/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={0.15}>
              <div>
                <span className="text-sm font-semibold text-[#39B54A] uppercase tracking-widest">Our Ground</span>
                <h2 className="mt-3 font-[family-name:var(--font-sora)] text-3xl font-bold text-white">
                  World-Class Cricket Facilities
                </h2>
                <p className="mt-4 text-slate-400 leading-relaxed">
                  Crossline Cricket Stadium offers a premium playing surface, floodlit night sessions, practice nets, and modern amenities for teams and tournaments.
                </p>
                <Link href="/about" className="mt-6 inline-block text-[#FBB03B] font-semibold hover:text-[#F7931E]">
                  Learn more about us →
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0b1219]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-sm font-semibold text-[#ED1C24] uppercase tracking-widest">Experience</span>
            <h2 className="mt-2 font-[family-name:var(--font-sora)] text-3xl font-bold text-white">See Crossline In Action</h2>
          </ScrollReveal>
          <div className="grid lg:grid-cols-2 gap-6">
            <ScrollReveal delay={0.1}>
              <InlineVideo
                mp4={videos.stadiumTour}
                poster={images.home.floodlights}
                title="Stadium & Ground Tour"
              />
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <InlineVideo
                youtube={youtube.highlight1}
                poster={images.home.match}
                title="Match Day Highlights"
              />
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
              <div>
                <span className="text-sm font-semibold text-[#F7931E] uppercase tracking-widest">Pricing</span>
                <h2 className="mt-2 font-[family-name:var(--font-sora)] text-3xl font-bold text-white">Session Slots</h2>
              </div>
              <Link href="/booking" className="text-[#FBB03B] font-semibold text-sm hover:text-[#F7931E]">
                View all & book →
              </Link>
            </div>
          </ScrollReveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {timeSlots.filter((s) => s.available).slice(0, 3).map((slot, index) => (
              <ScrollReveal key={slot.id} delay={index * 0.12}>
                <Card hover className="overflow-hidden p-0 h-full">
                  <div className="relative h-36">
                    <MediaImage
                      src={slotImages[slot.id] || images.home.ground}
                      alt={slot.label}
                      fill
                      className="object-cover"
                      sizes="400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a2736] to-transparent" />
                  </div>
                  <div className="p-5 flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-white">{slot.label}</h3>
                      <p className="text-sm text-slate-400 mt-1">{slot.start} – {slot.end}</p>
                    </div>
                    <span className="text-lg font-bold gradient-text">{formatCurrency(slot.price)}</span>
                  </div>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
