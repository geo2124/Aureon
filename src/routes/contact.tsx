import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight, Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { pageMeta } from "@/lib/page-meta";
import portrait from "@/assets/aureon-portrait.asset.json";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageMeta(
      "Partner with Aureon",
      "Start a conversation about the future of sports video intelligence. Executive, broadcast, club, sponsor, and investor inquiries.",
    ),
  component: Contact,
});
function Contact() {
  const [done, setDone] = useState(false);
  const [role, setRole] = useState("");
  const [name, setName] = useState("");
  return (
    <section className="container-wide section grid gap-16 lg:grid-cols-2 lg:gap-28">
      <div>
        <p className="eyebrow">THE NEXT CHAPTER STARTS HERE.</p>
        <h1 className="mt-6 text-5xl font-normal leading-tight sm:text-6xl">
          Partner with
          <br />
          <span className="text-primary">Aureon.</span>
        </h1>
        <p className="copy mt-7 max-w-sm">
          For those shaping the future of sports.
          <br />
          Let’s bring a new perspective to your world.
        </p>
        <div className="mt-12 flex items-center gap-5 border-t border-border pt-7">
          <img src={portrait.url} alt="Aureon" className="agent-avatar" />
          <div>
            <p className="text-sm">Aureon VOS</p>
            <p className="mt-2 text-xs text-muted-foreground">Vision. Intelligence. Presence.</p>
          </div>
        </div>
        <p className="mt-8 max-w-sm text-xs leading-7 text-muted-foreground">
          Broadcast networks. Clubs and leagues. Brand partners. Forward-thinking investors. A
          shared vision starts with a conversation.
        </p>
      </div>
      <div className="pt-3">
        {done ? (
          <div className="border-t border-primary/30 py-12">
            <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-full border border-primary/30 text-primary">
              <Check />
            </div>
            <p className="eyebrow">A NEW PERSPECTIVE BEGINS.</p>
            <h2 className="mt-5 text-3xl">Thank you, {name.split(" ")[0]}.</h2>
            <p className="copy mt-6">
              Your inquiry preview is complete. This showcase does not send or store submissions.
            </p>
            <Button variant="link" className="mt-8 px-0" onClick={() => setDone(false)}>
              Back to your inquiry
              <ArrowRight />
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (role) setDone(true);
            }}
            className="space-y-7"
          >
            <div>
              <p className="text-lg">Let’s begin a conversation.</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Tell us where you see the opportunity.
              </p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <label className="text-xs">
                Your name
                <Input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="mt-3 h-12 bg-card/40"
                />
              </label>
              <label className="text-xs">
                Organization
                <Input
                  required
                  placeholder="Company or institution"
                  className="mt-3 h-12 bg-card/40"
                />
              </label>
            </div>
            <div>
              <label htmlFor="inquiry-role" className="text-xs">
                Your perspective
              </label>
              <Select value={role} onValueChange={setRole} required>
                <SelectTrigger id="inquiry-role" className="mt-3 h-12 w-full bg-card/40">
                  <SelectValue placeholder="Select your role or organization type" />
                </SelectTrigger>
                <SelectContent>
                  {["Broadcast Network", "Club & League", "Sponsor", "Investor"].map((r) => (
                    <SelectItem key={r} value={r}>
                      {r}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <label className="block text-xs">
              What do you have in mind?
              <Textarea
                required
                placeholder="A project, a partnership, a possibility…"
                className="mt-3 min-h-44 bg-card/40 p-4"
              />
            </label>
            <Button type="submit" className="h-12 w-full justify-between px-6">
              Start the conversation
              <ArrowUpRight />
            </Button>
            <p className="text-[10px] leading-5 text-muted-foreground">
              Concept inquiry form · No submission is sent or stored.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}
