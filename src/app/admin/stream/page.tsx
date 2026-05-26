"use client";

import { useState } from "react";
import { AdminShell } from "@/components/admin/AdminHeader";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label } from "@/components/ui/Input";
import { liveStream } from "@/lib/data";
import { Radio } from "lucide-react";

export default function AdminStreamPage() {
  const [title, setTitle] = useState(liveStream.title);
  const [url, setUrl] = useState(liveStream.youtubeUrl);
  const [isLive, setIsLive] = useState(liveStream.isLive);
  const [saved, setSaved] = useState(false);

  return (
    <AdminShell title="Live Stream">
      <div className="max-w-2xl space-y-6">
        <Card>
          <div className="flex items-center gap-3 mb-6">
            <Radio className="h-8 w-8 text-[#ED1C24]" />
            <div>
              <h2 className="font-semibold text-white">YouTube Unlisted Live</h2>
              <p className="text-sm text-slate-400">Embed URL for live match page</p>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <Label htmlFor="title">Match Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="url">YouTube Embed URL</Label>
              <Input
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://www.youtube.com/embed/..."
              />
            </div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isLive}
                onChange={(e) => setIsLive(e.target.checked)}
                className="h-4 w-4 rounded accent-[#ED1C24]"
              />
              <span className="text-sm text-white">Stream is currently LIVE</span>
            </label>
            <Button
              onClick={() => {
                setSaved(true);
                setTimeout(() => setSaved(false), 2000);
              }}
            >
              {saved ? "Saved!" : "Save Stream Settings"}
            </Button>
          </div>
        </Card>
        {isLive && url && (
          <Card className="p-0 overflow-hidden">
            <p className="p-3 text-sm text-slate-400 border-b border-white/10">Preview</p>
            <div className="aspect-video">
              <iframe src={url} title={title} className="w-full h-full" allowFullScreen />
            </div>
          </Card>
        )}
      </div>
    </AdminShell>
  );
}
