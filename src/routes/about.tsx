import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, ScanEye, Activity, Cpu, Radio, Mic, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { pageMeta } from "@/lib/page-meta";
import portrait from "@/assets/aureon-portrait.asset.json";
import studio from "@/assets/aureon-studio.asset.json";
export const Route = createFileRoute("/about")({
  head: () =>
    pageMeta(
      "Meet Aureon",
      "Discover the personified intelligence behind Aureon VOS: visual perception, tactical thinking, and a human perspective on sports media.",
    ),
  component: About,
});
const anatomy = [
  {
    name: "Golden Optical Aperture",
    role: "Computer Vision",
    icon: ScanEye,
    className: "hotspot-optic",
    copy: "The world enters here. Aureon reads movement, identifies players, and finds the patterns hidden in every frame.",
  },
  {
    name: "Cyan Micro-Sensor",
    role: "Real-Time Telemetry",
    icon: Activity,
    className: "hotspot-sensor",
    copy: "A quiet signal of constant awareness. Movement and context stay connected from one moment to the next.",
  },
  {
    name: "Luminous Chest Core",
    role: "Tactical Engine",
    icon: Cpu,
    className: "hotspot-core",
    copy: "Where perception becomes perspective. Aureon connects observations to tactical context and broadcast storytelling.",
  },
];
function About() {
  const [hotspot, setHotspot] = useState(0);
  const current = anatomy[hotspot] ?? anatomy[0];
  return (
    <>
      <section className="container-wide page-heading">
        <p className="eyebrow">THE PERSON BEHIND THE PERCEPTION</p>
        <h1>
          A system with vision.
          <br />A presence with purpose.
        </h1>
        <p className="copy">
          Meet Aureon. The bridge between raw visual intelligence
          <br className="hidden sm:block" /> and the very human art of telling a story.
        </p>
      </section>
      <div className="container-wide">
        <img
          src={studio.url}
          alt="Aureon presenting in his sports media studio"
          className="aspect-[2/1] w-full rounded-md object-cover sm:aspect-[2.5/1]"
        />
      </div>
      <section className="section">
        <div className="container-wide grid gap-10 md:grid-cols-[.5fr_1fr]">
          <p className="eyebrow">01 / THE ORIGIN</p>
          <div>
            <h2 className="section-title">
              Intelligence should feel
              <br />
              less like an interface.
              <br />
              More like a conversation.
            </h2>
            <div className="mt-8 grid gap-7 md:grid-cols-2">
              <p className="copy">
                Sport is movement, instinct, and emotion. Data can describe it. But it takes
                perspective to reveal what matters. Aureon was imagined to bring both worlds
                together.
              </p>
              <p className="copy">
                A calm executive presence, a precise tactical mind, and a natural storyteller. He is
                the face and engine of a visual operating system built for the next era of sports.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="container-wide grid items-center gap-12 md:grid-cols-2 md:gap-24">
          <div className="portrait-panel">
            <img src={portrait.url} alt="Interactive anatomy of Aureon" />
            {anatomy.map((a, i) => (
              <Button
                key={a.name}
                size="icon-sm"
                variant="ghost"
                className={`hotspot ${a.className}`}
                aria-label={`Explore ${a.name}`}
                aria-pressed={hotspot === i}
                onClick={() => setHotspot(i)}
              >
                {i + 1}
              </Button>
            ))}
          </div>
          <div>
            <p className="eyebrow">02 / ANATOMY OF PRECISION</p>
            <h2 className="section-title mt-5">
              Every detail.
              <br />
              An intention.
            </h2>
            <div className="mt-8 flex gap-3">
              {anatomy.map((a, i) => (
                <Button
                  key={a.name}
                  variant={hotspot === i ? "gold" : "outline"}
                  size="icon"
                  aria-label={a.name}
                  onClick={() => setHotspot(i)}
                >
                  <a.icon />
                </Button>
              ))}
            </div>
            <div className="mt-8 min-h-44 border-t border-border pt-7" key={hotspot}>
              <p className="eyebrow">{current?.role}</p>
              <h3 className="mt-4 text-xl">{current?.name}</h3>
              <p className="copy mt-4">{current?.copy}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section border-t border-border">
        <div className="container-wide">
          <p className="eyebrow">03 / HOW AUREON THINKS</p>
          <h2 className="section-title mt-5">
            From seeing. To understanding.
            <br />
            To telling the story.
          </h2>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {[
              {
                title: "Visual Perception",
                desc: "Read the frame. Recognize players, space, and motion.",
              },
              {
                title: "Tactical Intelligence",
                desc: "Connect the patterns. Find the opportunity behind the action.",
              },
              {
                title: "Broadcast & Media Output",
                desc: "Deliver the perspective. Turn insight into a story worth sharing.",
              },
            ].map((s, i) => (
              <div key={s.title} className="border-t border-border pt-7">
                <div className="flex justify-between">
                  <span className="editorial-number">0{i + 1}</span>
                  <ArrowUpRight className="text-primary" size={18} />
                </div>
                <h3 className="mt-8 text-lg">{s.title}</h3>
                <p className="copy mt-4 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section border-t border-border bg-card/30">
        <div className="container-wide">
          <p className="eyebrow">ONE PRESENCE. MANY PERSPECTIVES.</p>
          <h2 className="section-title mt-5">At home, wherever sport happens.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Radio,
                title: "Live Broadcast Analyst",
                copy: "A clear, composed presence turning live action into immediate understanding.",
              },
              {
                icon: Target,
                title: "Tactical Coaching Assistant",
                copy: "A second set of eyes for the patterns, spaces, and decisions that shape performance.",
              },
              {
                icon: Mic,
                title: "AI Podcast Co-Host",
                copy: "An informed voice that brings context, perspective, and a new dimension to the conversation.",
              },
            ].map((r) => (
              <div key={r.title} className="rounded-md border border-border bg-card p-7">
                <r.icon className="text-primary" size={22} />
                <h3 className="mt-7 text-base">{r.title}</h3>
                <p className="copy mt-4 text-sm">{r.copy}</p>
              </div>
            ))}
          </div>
          <Button asChild variant="link" className="mt-10 px-0">
            <Link to="/services">
              See Aureon in action
              <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
