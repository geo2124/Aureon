import { useEffect, useRef, useState } from "react";
import { Upload, ArrowUpRight, Check, Film, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  runVideoAnalytics,
  validateClipDuration,
  type IntegrationMode,
} from "@/services/videoAnalytics";
import { AnalyticsVisual } from "./AnalyticsVisual";
const modes: IntegrationMode[] = ["Player Tracking", "2D Heatmap", "Telestration"];
export function VideoSandbox() {
  const [file, setFile] = useState<File>();
  const [sample, setSample] = useState(false);
  const [duration, setDuration] = useState(0);
  const [mode, setMode] = useState<IntegrationMode>("Player Tracking");
  const [state, setState] = useState<"idle" | "processing" | "done">("idle");
  const [stage, setStage] = useState("");
  const [error, setError] = useState("");
  const [dragging, setDragging] = useState(false);
  const [url, setUrl] = useState("");
  const input = useRef<HTMLInputElement>(null);
  useEffect(
    () => () => {
      if (url) URL.revokeObjectURL(url);
    },
    [url],
  );
  async function selectFile(chosen?: File) {
    if (!chosen) return;
    setError("");
    setState("idle");
    setSample(false);
    setDuration(0);
    setFile(undefined);
    if (!chosen.type.startsWith("video/")) {
      setError("Please select a video file.");
      return;
    }
    const next = URL.createObjectURL(chosen);
    const video = document.createElement("video");
    video.preload = "metadata";
    video.src = next;
    try {
      const seconds = await new Promise<number>((resolve, reject) => {
        video.onloadedmetadata = () => resolve(video.duration);
        video.onerror = () => reject(new Error("This video could not be read."));
      });
      if (!validateClipDuration(seconds)) throw new Error("Choose a clip up to 15 seconds long.");
      setFile(chosen);
      setDuration(seconds);
      setUrl(next);
    } catch (e) {
      URL.revokeObjectURL(next);
      setError(e instanceof Error ? e.message : "Unable to read the video.");
    } finally {
      video.removeAttribute("src");
      video.load();
    }
  }
  async function run() {
    setError("");
    setState("processing");
    try {
      await runVideoAnalytics({ mode, duration, ...(file ? { file } : {}) }, setStage);
      setState("done");
    } catch (e) {
      setState("idle");
      setError(e instanceof Error ? e.message : "Please try again.");
    }
  }
  return (
    <div id="try-aureon" className="section border-t border-border">
      <div className="container-wide">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">YOUR FOOTAGE. HIS INTELLIGENCE.</p>
            <h2 className="section-title mt-5">Try Aureon.</h2>
          </div>
          <p className="copy max-w-sm">
            A short clip. A new perspective.
            <br />
            Discover what your footage can become.
          </p>
        </div>
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <input
              ref={input}
              type="file"
              accept="video/*"
              className="hidden"
              aria-label="Upload short video"
              onChange={(e) => void selectFile(e.target.files?.[0])}
            />
            <div
              className={`sandbox-drop ${dragging ? "dragging" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                void selectFile(e.dataTransfer.files[0]);
              }}
            >
              <Upload className="mx-auto mb-5 text-primary" size={25} />
              <h3 className="text-base">
                {file
                  ? file.name
                  : sample
                    ? "Football sample selected"
                    : "Bring your own perspective."}
              </h3>
              <p className="mt-3 text-xs text-muted-foreground">
                Upload a short clip — up to 15 seconds
              </p>
              <Button
                variant="outline"
                className="mt-6 text-xs"
                disabled={state === "processing"}
                onClick={() => input.current?.click()}
              >
                <Upload />
                Choose a clip
              </Button>
              <span className="mx-3 text-xs text-muted-foreground">or</span>
              <Button
                variant="link"
                className="px-0 text-xs"
                disabled={state === "processing"}
                onClick={() => {
                  setSample(true);
                  setFile(undefined);
                  setDuration(12);
                  setState("idle");
                  setError("");
                  setUrl("");
                }}
              >
                Select a sample
              </Button>
              {duration > 0 && (
                <p className="mt-4 font-mono text-[10px] text-primary">
                  <Film size={12} className="mr-2 inline" />
                  {duration.toFixed(1)}s · Ready for analysis
                </p>
              )}
            </div>
            <div className="mt-7 flex flex-wrap gap-2">
              {modes.map((m) => (
                <Button
                  key={m}
                  variant={mode === m ? "gold" : "outline"}
                  className="text-xs"
                  disabled={state === "processing"}
                  onClick={() => {
                    setMode(m);
                    setState("idle");
                  }}
                >
                  {m}
                </Button>
              ))}
            </div>
            <Button
              className="mt-7 h-12 w-full justify-between"
              disabled={!duration || state === "processing"}
              onClick={() => void run()}
            >
              {state === "processing" ? "Aureon is processing…" : "Run Aureon Engine"}
              <ArrowUpRight />
            </Button>
            {state === "processing" && (
              <div className="mt-5">
                <div className="sandbox-progress">
                  <span />
                </div>
                <p className="mt-3 font-mono text-xs text-primary" aria-live="polite">
                  {stage}
                </p>
              </div>
            )}
            {error && (
              <p role="alert" className="mt-4 text-sm text-destructive">
                {error}
              </p>
            )}
          </div>
          <div>
            {state === "done" && url ? (
              <div className="visual-frame">
                <video src={url} controls playsInline className="h-full w-full object-contain" />
                <div className="frame-meta text-primary">
                  AUREON VOS / {mode.toUpperCase()} · MOCK RESULT
                </div>
              </div>
            ) : (
              <AnalyticsVisual
                mode={state === "done" ? mode : "Player Tracking"}
                tracking={state === "done" && mode === "Player Tracking"}
                heatmap={state === "done" && mode === "2D Heatmap"}
              />
            )}
            <div className="mt-5 flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                {state === "done" ? (
                  <>
                    <Check className="mr-2 inline text-primary" size={14} />
                    Simulated analysis complete · {Math.round(duration * 30)} frames
                  </>
                ) : (
                  "PREVIEW / WAITING FOR YOUR CLIP"
                )}
              </p>
              {state === "done" && (
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Reset trial"
                  onClick={() => setState("idle")}
                >
                  <RotateCcw />
                </Button>
              )}
            </div>
            <p className="mt-3 text-[10px] text-muted-foreground">
              Concept trial · Visual processing is simulated; your clip stays on your device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
