import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ScanLine,
  AudioLines,
  Layers,
  Activity,
  Volume2,
  VolumeX,
  RotateCcw,
  Radio,
  Shield,
  Trophy,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAureon } from "@/components/SiteShell";
import { AnalyticsVisual } from "@/components/AnalyticsVisual";
import { pageMeta } from "@/lib/page-meta";
import studio from "@/assets/aureon-studio.asset.json";
import portrait from "@/assets/aureon-portrait.asset.json";
export const Route = createFileRoute("/")({
  head: () =>
    pageMeta(
      "Intelligence in Motion",
      "Meet Aureon: sports video analytics integrations, personified. Visual intelligence for broadcasts, clubs, and sports media.",
    ),
  component: Home,
});
const capabilities = [
  {
    name: "Player Tracking",
    icon: ScanLine,
    description: "Every player. Every movement. A clearer picture of the game.",
  },
  {
    name: "2D Activity Heatmaps",
    icon: Activity,
    description: "Turn movement into meaning. Reveal the spaces that shape the match.",
  },
  {
    name: "Broadcast Telestration",
    icon: Layers,
    description:
      "Make the invisible visible. Passing lanes, tactical zones, and moments that matter.",
  },
  {
    name: "Podcast & Clip Engine",
    icon: AudioLines,
    description: "From the full conversation to the defining moment. A new voice for sports media.",
  },
];
function Home() {
  const openAgent = useAureon();
  const [mode, setMode] = useState(0);
  const [videoReady, setVideoReady] = useState(false);
  const [muted, setMuted] = useState(true);
  const heroVideo = useRef<HTMLVideoElement>(null);
  const selected = capabilities[mode] ?? capabilities[0];
  return (
    <>
      <section className="hero">
        <img
          className="hero-media"
          src={studio.url}
          alt="Aureon, the golden-aperture AI analyst, in his broadcast studio"
        />
        <video
          ref={heroVideo}
          src="/media/aureon-birth.mp4"
          autoPlay
          loop
          muted={muted}
          playsInline
          onLoadedData={() => setVideoReady(true)}
          onError={() => setVideoReady(false)}
          className={`hero-media ${videoReady ? "opacity-100" : "opacity-0"}`}
        />
        <div className="hero-shade" />
        <div className="hero-bottom" />
        <div className="container-wide hero-content">
          <div className="eyebrow fade-in flex items-center gap-3">
            <span className="h-px w-7 bg-primary" />
            AUREON VOS · THE NEXT VISION
          </div>
          <h1 className="fade-in delay-1">
            Intelligence
            <br />
            in <span>Motion.</span>
          </h1>
          <p className="hero-copy fade-in delay-2">
            Sports Video Analytics Integrations.
            <br />
            Personified.
          </p>
          <div className="mt-9 flex flex-wrap gap-4 fade-in delay-2">
            <Button
              className="h-12 gap-5 px-6 text-xs"
              onClick={() =>
                document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Experience Aureon
              <ArrowUpRight />
            </Button>
            <Button
              variant="outline"
              className="h-12 gap-3 border-foreground/20 bg-background/20 px-5 text-xs"
              onClick={openAgent}
            >
              <AudioLines />
              Speak with Aureon
            </Button>
          </div>
        </div>
        <div className="hero-baseline">
          <div className="container-wide flex items-center justify-between">
            <div className="hero-detail flex items-center gap-3">
              <span className="status-dot" />
              VISUAL INTELLIGENCE. HUMAN PERSPECTIVE.
            </div>
            <div className="flex items-center gap-7">
              <span className="hero-detail optional">EST. 2026 / BEYOND THE FRAME</span>
              {videoReady ? (
                <>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Replay hero video"
                    onClick={() => {
                      if (heroVideo.current) heroVideo.current.currentTime = 0;
                    }}
                  >
                    <RotateCcw />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={muted ? "Unmute hero video" : "Mute hero video"}
                    onClick={() => setMuted(!muted)}
                  >
                    {muted ? <VolumeX /> : <Volume2 />}
                  </Button>
                </>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Meet Aureon"
                  onClick={() =>
                    document.getElementById("meet-aureon")?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  <ChevronDown />
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>
      <div className="border-b border-border">
        <div className="container-wide flex flex-col items-start justify-between gap-5 py-7 sm:flex-row sm:items-center">
          <span className="text-[10px] uppercase tracking-[2px] text-muted-foreground">
            ONE INTELLIGENCE. EVERY ARENA.
          </span>
          <div className="flex items-center gap-7 text-xs text-muted-foreground sm:gap-12">
            <span>Broadcast</span>
            <span>Performance</span>
            <span>Sports Media</span>
            <span className="hidden sm:block">Brand Integration</span>
          </div>
        </div>
      </div>
      <section id="meet-aureon" className="section">
        <div className="container-wide grid items-center gap-12 md:grid-cols-[.9fr_1fr] md:gap-24">
          <div className="portrait-panel">
            <img
              src={portrait.url}
              alt="Aureon’s precision-engineered golden optical aperture"
              loading="lazy"
            />
            <div className="portrait-caption flex justify-between text-muted-foreground">
              <span>ENTITY / AUREON</span>
              <span className="text-primary">VISION, PERSONIFIED.</span>
            </div>
          </div>
          <div>
            <p className="eyebrow">NOT JUST A SYSTEM. A PRESENCE.</p>
            <h2 className="section-title mt-6">
              Meet the intelligence
              <br />
              behind the insight.
            </h2>
            <p className="copy mt-7">
              He sees the patterns others miss.
              <br />
              He connects the moment to the bigger picture.
            </p>
            <p className="copy mt-5">
              Meet Aureon — your visual analyst, tactical partner, and on-air presence. A single
              intelligence connecting the world of sport to the stories that move it.
            </p>
            <Button variant="link" asChild className="mt-8 gap-6 px-0 text-xs">
              <Link to="/about">
                Discover Aureon
                <ArrowRight />
              </Link>
            </Button>
            <div className="mt-12 flex gap-8 border-t border-border pt-6">
              <div>
                <span className="text-xs">Vision</span>
                <p className="mt-2 text-[10px] text-muted-foreground">Beyond the frame</p>
              </div>
              <div className="border-l border-border pl-8">
                <span className="text-xs">Intelligence</span>
                <p className="mt-2 text-[10px] text-muted-foreground">Beyond the data</p>
              </div>
              <div className="border-l border-border pl-8">
                <span className="text-xs">Presence</span>
                <p className="mt-2 text-[10px] text-muted-foreground">Beyond software</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="capabilities" className="section border-t border-border">
        <div className="container-wide">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">INTELLIGENCE, INTEGRATED.</p>
              <h2 className="section-title mt-5">A new lens on every moment.</h2>
            </div>
            <Button variant="link" asChild className="justify-start px-0 text-xs">
              <Link to="/services">
                Explore services & demos
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <div className="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              {capabilities.map((c, i) => (
                <Button
                  key={c.name}
                  variant="ghost"
                  className={`cap-tab ${mode === i ? "selected" : ""}`}
                  onClick={() => setMode(i)}
                  aria-pressed={mode === i}
                >
                  <span className="flex items-center gap-4">
                    <c.icon size={18} />
                    <span className="text-sm font-normal">{c.name}</span>
                  </span>
                  <ArrowUpRight className="tab-arrow" />
                </Button>
              ))}
              <p className="copy mt-6 min-h-14 text-sm">{selected?.description}</p>
            </div>
            <AnalyticsVisual key={mode} mode={selected?.name ?? "Player Tracking"} />
          </div>
        </div>
      </section>
      <section className="section border-t border-border bg-card/30">
        <div className="container-wide flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">FROM CONCEPT TO YOUR CLIP.</p>
            <h2 className="section-title mt-5">
              Bring a moment.
              <br />
              Find a new perspective.
            </h2>
            <p className="copy mt-6">
              Your footage. Aureon’s vision. Fifteen seconds is all it takes.
            </p>
          </div>
          <Button asChild className="h-12 gap-8 self-start px-7 md:self-center">
            <Link to="/services" hash="try-aureon">
              Try Aureon
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="border-t border-border py-14">
        <div className="container-wide">
          <p className="mb-8 text-center text-[9px] uppercase tracking-[2px] text-muted-foreground">
            BUILT FOR THE ENTIRE SPORTS ECOSYSTEM
          </p>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { icon: Radio, name: "Broadcast Networks" },
              { icon: Trophy, name: "Leagues & Federations" },
              { icon: Shield, name: "Sports Clubs" },
              { icon: Building2, name: "Brand Sponsors" },
            ].map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-center gap-3 text-muted-foreground"
              >
                <s.icon size={19} />
                <span className="text-xs">{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
