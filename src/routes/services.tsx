import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, ScanLine, Activity, Layers, Mic, Tv } from "lucide-react";
import { pageMeta } from "@/lib/page-meta";
import { DemoTheater } from "@/components/DemoTheater";
import { VideoSandbox } from "@/components/VideoSandbox";
import { Button } from "@/components/ui/button";
export const Route = createFileRoute("/services")({
  head: () =>
    pageMeta(
      "Services & Demos",
      "Explore Aureon sports video analytics: player tracking, heatmaps, telestration, podcast clips, and a simulated 15-second video trial.",
    ),
  component: Services,
});
const services = [
  {
    icon: ScanLine,
    title: "Live & VOD Player Tracking",
    description:
      "Follow every player, reveal every movement. A continuous view of performance across live feeds and recorded footage.",
  },
  {
    icon: Activity,
    title: "2D Pitch & Court Activity Heatmaps",
    description:
      "Translate movement into spatial intelligence. Discover where the game is won, one position at a time.",
  },
  {
    icon: Layers,
    title: "Broadcast Telestration",
    description:
      "Spotlights, passing lanes, and tactical zones. On-screen perspective that makes the story instantly clear.",
  },
  {
    icon: Mic,
    title: "Podcast & Clip Engine",
    description:
      "Find the defining talking points and create focused clips. Aureon brings a thoughtful voice to sports media.",
  },
  {
    icon: Tv,
    title: "Sponsor & Broadcast Branding",
    description:
      "Contextual sponsor graphics and integrated broadcast identity. Brand presence that belongs in the moment.",
  },
];
function Services() {
  return (
    <>
      <section className="container-wide page-heading">
        <p className="eyebrow">SPORTS VIDEO ANALYTICS INTEGRATIONS</p>
        <h1>
          Beyond the footage.
          <br />
          Into the game.
        </h1>
        <p className="copy">
          One visual operating system. Multiple ways to see more.
          <br />
          Explore the intelligence behind your next broadcast.
        </p>
      </section>
      <section className="container-wide pb-20">
        {services.map((s, i) => (
          <div className="service-line" key={s.title}>
            <span className="editorial-number">0{i + 1}</span>
            <div className="grid gap-4 md:grid-cols-[.9fr_1fr] md:gap-12">
              <h2 className="flex items-center gap-4 text-base">
                <s.icon size={18} className="text-primary" />
                {s.title}
              </h2>
              <p className="copy text-sm">{s.description}</p>
            </div>
            <Button
              size="icon"
              variant="ghost"
              aria-label={`Preview ${s.title}`}
              onClick={() =>
                document.getElementById("demo-theater")?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <ArrowUpRight className="text-muted-foreground" />
            </Button>
          </div>
        ))}
      </section>
      <DemoTheater />
      <VideoSandbox />
    </>
  );
}
