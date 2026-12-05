/** Frontend-only adapter. Replace runVideoAnalytics with a secure Google AI Studio
 * integration; keep this typed contract and upload validation at the UI boundary. */
export type IntegrationMode = "Player Tracking" | "2D Heatmap" | "Telestration";
export const MAX_CLIP_SECONDS = 15;
export function validateClipDuration(seconds: number): boolean {
  return Number.isFinite(seconds) && seconds > 0 && seconds <= MAX_CLIP_SECONDS;
}
export async function runVideoAnalytics(
  input: { mode: IntegrationMode; duration: number; file?: File },
  onProgress: (stage: string) => void,
) {
  if (!validateClipDuration(input.duration))
    throw new Error("Choose a video up to 15 seconds long.");
  for (const stage of [
    "Reading video frames…",
    "Calibrating visual perception…",
    "Mapping players and movement…",
    "Compositing broadcast output…",
  ]) {
    onProgress(stage);
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  return {
    mode: input.mode,
    frames: Math.round(input.duration * 30),
    duration: input.duration,
    simulated: true as const,
  };
}
