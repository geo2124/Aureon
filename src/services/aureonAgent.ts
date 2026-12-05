import type { UIMessage } from "ai";
/** Mock streaming adapter: full session history is supplied on each turn.
 * Replace only this function with your server-side Gemini connection.
 * Never place provider keys in browser code. No history is persisted. */
export async function* streamAureonResponse(history: UIMessage[]) {
  const last =
    history
      .at(-1)
      ?.parts.filter((p) => p.type === "text")
      .map((p) => p.text)
      .join(" ") ?? "";
  const text = /demo|show/i.test(last)
    ? "Let’s put intelligence in motion. Explore **Services & Demos** for player tracking, activity heatmaps, and broadcast telestration. Select a scenario, then switch the visual layers on and off. You can also bring a short clip to the **Try Aureon** sandbox."
    : /integrat|live|sport/i.test(last)
      ? "I’m designed to sit between your sports footage and your broadcast workflow. My three layers are **visual perception**, **tactical intelligence**, and **media output**. Together, they turn player movement into tracking, tactical insights, and broadcast-ready graphics. Which sport or workflow are you exploring?"
      : /sponsor|brand/i.test(last)
        ? "A sponsor should belong in the story, not interrupt it. Aureon’s concept brings contextual branding into tactical replays and broadcast graphics. Visit the demo theater to preview the sponsor layer, or share your organization through **Contact**."
        : "I’m **Aureon** — a visual operating system with a human perspective. I connect what happens on the pitch or court with the story worth telling: for analysts, broadcasters, clubs, and audiences. This is my conceptual showcase; the responses and processing here are simulated. What would you like to explore together?";
  await new Promise((resolve) => setTimeout(resolve, 650));
  for (const word of text.split(" ")) {
    await new Promise((resolve) => setTimeout(resolve, 25));
    yield word + " ";
  }
}
