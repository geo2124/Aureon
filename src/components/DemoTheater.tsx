import { useRef, useState } from "react";
import { Play, Pause, Maximize, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { AnalyticsVisual } from "./AnalyticsVisual";
const scenarios = [
  { name: "Football / Soccer", file: "football", mode: "2D Activity Heatmap" },
  { name: "Basketball", file: "basketball", mode: "Broadcast Telestration" },
  { name: "Podcast Studio", file: "podcast", mode: "Podcast & Clip Engine" },
];
export function DemoTheater() {
  const [index, setIndex] = useState(0);
  const [tracking, setTracking] = useState(true);
  const [heatmap, setHeatmap] = useState(false);
  const [sponsor, setSponsor] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [available, setAvailable] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const scenario = scenarios[index] ?? scenarios[0];
  if (!scenario) return null;
  return (
    <section id="demo-theater" className="section border-t border-border">
      <div className="container-wide">
        <div className="mb-10">
          <p className="eyebrow">THE DEMO THEATER</p>
          <h2 className="section-title mt-5">See the game differently.</h2>
        </div>
        <div className="mb-7 flex flex-wrap gap-2">
          {scenarios.map((s, i) => (
            <Button
              key={s.file}
              variant={index === i ? "gold" : "ghost"}
              onClick={() => {
                setIndex(i);
                setAvailable(false);
                setPlaying(false);
              }}
            >
              {s.name}
            </Button>
          ))}
        </div>
        <div ref={frame} className="relative">
          <AnalyticsVisual
            mode={scenario.mode}
            tracking={tracking}
            heatmap={heatmap}
            sponsor={sponsor}
          />
          <video
            key={scenario.file}
            ref={video}
            src={`/media/demo-${scenario.file}.mp4`}
            muted
            playsInline
            onLoadedData={() => setAvailable(true)}
            onError={() => setAvailable(false)}
            onEnded={() => setPlaying(false)}
            className={`absolute inset-0 h-full w-full object-cover ${available ? "opacity-100" : "opacity-0 pointer-events-none"}`}
          />
          {available && (tracking || heatmap || sponsor) && (
            <div className="pointer-events-none absolute inset-0">
              <div className="frame-meta text-primary">
                {tracking ? "TRACKING ACTIVE" : ""} {heatmap ? " / HEATMAP ACTIVE" : ""}
              </div>
              {sponsor && (
                <div className="absolute bottom-20 right-5 bg-primary px-4 py-2 text-xs text-primary-foreground">
                  PARTNER / YOUR BRAND
                </div>
              )}
            </div>
          )}
          {!available && (
            <Button
              variant="gold"
              size="icon"
              className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full"
              aria-label={playing ? "Pause simulated demo" : "Play simulated demo"}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
          )}
        </div>
        <div className="video-controls flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              aria-label={playing ? "Pause demo" : "Play demo"}
              onClick={() => {
                if (available) {
                  if (playing) video.current?.pause();
                  else void video.current?.play();
                }
                setPlaying(!playing);
              }}
            >
              {playing ? <Pause /> : <Play />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Replay demo"
              onClick={() => {
                if (video.current) video.current.currentTime = 0;
                setPlaying(false);
                video.current?.pause();
              }}
            >
              <RotateCcw />
            </Button>
            <span className="font-mono text-[10px] text-muted-foreground">
              {playing ? "00:08" : "00:00"} / {available ? "VIDEO" : "CONCEPT PREVIEW"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {[
              { label: "Tracking", value: tracking, set: setTracking },
              { label: "Heatmap", value: heatmap, set: setHeatmap },
              { label: "Sponsor", value: sponsor, set: setSponsor },
            ].map((s) => (
              <label
                key={s.label}
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <Switch checked={s.value} onCheckedChange={s.set} aria-label={s.label} />
                {s.label}
              </label>
            ))}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Fullscreen demo"
              onClick={() => void frame.current?.requestFullscreen()}
            >
              <Maximize />
            </Button>
          </div>
        </div>
        {!available && (
          <p className="mt-4 text-[10px] text-muted-foreground">
            {playing
              ? "Simulated playback · Visual layers are interactive."
              : "Concept preview · Original video coming soon."}
          </p>
        )}
      </div>
    </section>
  );
}
