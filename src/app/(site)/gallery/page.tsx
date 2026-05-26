"use client";

import { useState } from "react";
import { galleryImages } from "@/lib/data";
import { images } from "@/lib/media";
import { PageHero } from "@/components/media/PageHero";
import { GalleryMediaCard } from "@/components/media/GalleryMediaCard";
import { cn } from "@/lib/utils";

const categories = ["All", ...Array.from(new Set(galleryImages.map((g) => g.category)))];

export default function GalleryPage() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? galleryImages : galleryImages.filter((g) => g.category === filter);

  return (
    <div>
      <PageHero
        badge="Gallery"
        title="Stadium Gallery"
        description="Photos and videos from matches, events, and our world-class facilities."
        image={images.gallery.hero}
      />
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                  filter === cat
                    ? "bg-gradient-to-r from-[#ED1C24] to-[#F7931E] text-white"
                    : "bg-white/5 text-slate-400 hover:bg-white/10"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <GalleryMediaCard
                key={item.id}
                item={item}
                className={i === 0 && filter === "All" ? "sm:col-span-2 sm:row-span-2 sm:aspect-[16/10] sm:min-h-[400px]" : undefined}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
