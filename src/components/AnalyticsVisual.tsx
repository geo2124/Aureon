import studio from "@/assets/aureon-studio.asset.json";
export function AnalyticsVisual({
  mode = "Player Tracking",
  tracking = true,
  heatmap = false,
  sponsor = false,
}: {
  mode?: string;
  tracking?: boolean;
  heatmap?: boolean;
  sponsor?: boolean;
}) {
  const podcast = mode.includes("Podcast");
  return (
    <div className="visual-frame">
      {podcast ? (
        <img
          src={studio.url}
          alt="Aureon in the broadcast studio"
          className="h-full w-full object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 600 370"
          className="pitch-svg"
          role="img"
          aria-label={`${mode} tactical football pitch preview`}
        >
          <defs>
            <pattern id="grass" width="60" height="370" patternUnits="userSpaceOnUse">
              <rect width="30" height="370" fill="currentColor" className="text-foreground/3" />
            </pattern>
          </defs>
          <rect width="600" height="370" fill="url(#grass)" />
          <g className="pitch-mark">
            <rect x="35" y="45" width="530" height="280" />
            <path d="M300 45V325" />
            <circle cx="300" cy="185" r="46" />
            <rect x="35" y="100" width="80" height="170" />
            <rect x="485" y="100" width="80" height="170" />
            <rect x="35" y="143" width="30" height="85" />
            <rect x="535" y="143" width="30" height="85" />
          </g>
          {(heatmap || mode.includes("Heatmap")) && (
            <g>
              <ellipse className="heat-spot" cx="375" cy="180" rx="90" ry="55" />
              <ellipse className="heat-spot" cx="405" cy="215" rx="65" ry="45" />
              <ellipse className="heat-spot" cx="235" cy="110" rx="60" ry="40" />
            </g>
          )}
          {[
            [145, 180],
            [235, 95],
            [260, 240],
            [375, 145],
            [405, 240],
            [460, 180],
            [325, 185],
            [175, 260],
          ].map(([x = 0, y = 0], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="5" className="tracking-player" />
              {tracking && (
                <>
                  <rect
                    x={x - 12}
                    y={y - 16}
                    width="24"
                    height="33"
                    rx="2"
                    className="tracking-mark"
                  />
                  <text
                    x={x - 12}
                    y={y - 22}
                    fill="currentColor"
                    className="text-primary"
                    fontSize="7"
                    fontFamily="monospace"
                  >
                    PLAYER 0{i + 1}
                  </text>
                </>
              )}
            </g>
          ))}
          {mode.includes("Telestration") && (
            <g>
              <path className="telemetry-line" d="M145 180L325 185L375 145L460 180" />
              <circle cx="375" cy="145" r="35" className="tracking-mark" />
            </g>
          )}
        </svg>
      )}
      <div className="frame-meta flex justify-between">
        <span className="flex items-center gap-2">
          <span className="status-dot" />
          AUREON VOS · {podcast ? "STUDIO" : "TACTICAL VIEW"}
        </span>
        <span className="text-muted-foreground">SIMULATION / 01</span>
      </div>
      <div className="frame-bottom flex items-center justify-between">
        <span className="rounded border border-primary/25 bg-background/80 px-3 py-2 font-mono text-[9px] text-primary">
          {mode.toUpperCase()}
        </span>
        {sponsor ? (
          <span className="bg-primary px-3 py-2 text-[9px] font-medium text-primary-foreground">
            PARTNER / YOUR BRAND
          </span>
        ) : (
          <span className="font-mono text-[9px] text-muted-foreground">00:08:24 · 30 FPS</span>
        )}
      </div>
    </div>
  );
}
