"use client";

import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { liveStream } from "@/lib/data";
import { liveMatchVideos } from "@/lib/media";
import { PageHero } from "@/components/media/PageHero";
import { VideoEmbed } from "@/components/media/VideoEmbed";
import { images } from "@/lib/media";
import { Radio } from "lucide-react";

export default function LivePage() {
  return (
    <div>
      <PageHero
        badge="Live Streaming"
        title="Live Match"
        description="Watch Crossline matches via YouTube unlisted live stream."
        image={images.live.hero}
      >
        {liveStream.isLive && (
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-red-500/20 border border-red-500/40 px-3 py-1 text-xs font-bold text-red-400 uppercase">
            <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            Live Now
          </span>
        )}
      </PageHero>

      <section className="py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
          <Card className="p-0 overflow-hidden">
            <div className="p-4 border-b border-white/10 flex items-center justify-between gap-4">
              <h2 className="font-semibold text-white flex items-center gap-2">
                <Radio className="h-5 w-5 text-[#ED1C24]" />
                {liveStream.title}
              </h2>
              {liveStream.isLive ? (
                <Badge className="!bg-red-500/20 !text-red-400">LIVE</Badge>
              ) : (
                <Badge>Offline</Badge>
              )}
            </div>
            {liveStream.isLive ? (
              <VideoEmbed src={liveStream.youtubeUrl} title={liveStream.title} className="rounded-none" />
            ) : (
              <div className="aspect-video flex items-center justify-center bg-black text-slate-500">
                No live stream at the moment. Check back during match days.
              </div>
            )}
          </Card>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Past Matches & Highlights</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {liveMatchVideos.filter((v) => !v.isLive).map((video) => (
                <Card key={video.id} className="p-0 overflow-hidden">
                  <div className="p-3 border-b border-white/10">
                    <p className="text-sm font-medium text-white">{video.title}</p>
                  </div>
                  <VideoEmbed src={video.embed} title={video.title} className="rounded-none" />
                </Card>
              ))}
            </div>
          </div>

          <p className="text-center text-sm text-slate-500">
            Stream links are managed from the Admin Panel (YouTube Unlisted Live).
          </p>
        </div>
      </section>
    </div>
  );
}
