/* AUREL DENTAL — custom logo system (Phase 01).
   Symbol: a single refined line draws the crown and twin roots of a tooth;
   a champagne arc crosses it — the smile line, and the crossbar of an "A".
   No stock dental iconography. Variants: primary horizontal, stacked,
   standalone symbol; light / dark / monochrome via `tone`. */

export type AurelTone = "dark" | "light" | "mono-dark" | "mono-light";

const TONES: Record<AurelTone, { main: string; accent: string; sub: string }> = {
  dark: { main: "#26352F", accent: "#A68D6D", sub: "#77766F" },
  light: { main: "#F5F1E9", accent: "#D8C8AD", sub: "#D8C8AD" },
  "mono-dark": { main: "#171B19", accent: "#171B19", sub: "#171B19" },
  "mono-light": { main: "#F5F1E9", accent: "#F5F1E9", sub: "#F5F1E9" },
};

export function AurelSymbol({
  size = 48,
  tone = "dark",
  strokeWidth = 2.4,
}: {
  size?: number;
  tone?: AurelTone;
  strokeWidth?: number;
}) {
  const c = TONES[tone];
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      role="img"
      aria-label="Aurel Dental symbol"
      style={{ flexShrink: 0, display: "block" }}
    >
      {/* Tooth crown + twin roots, one continuous line */}
      <path
        d="M24 5.5c-8.6 0-14.5 6.4-13.7 15.2.5 5.4 2.7 7.6 4.1 13.2.7 2.9 4.1 3.1 5.1.4.9-2.5 1.5-5.4 4.5-5.4s3.6 2.9 4.5 5.4c1 2.7 4.4 2.5 5.1-.4 1.4-5.6 3.6-7.8 4.1-13.2C38.5 11.9 32.6 5.5 24 5.5Z"
        stroke={c.main}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      {/* Smile arc / A crossbar */}
      <path
        d="M14.5 23.5c3 2.6 6.2 3.9 9.5 3.9s6.5-1.3 9.5-3.9"
        stroke={c.accent}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Precision point */}
      <circle cx="24" cy="14.5" r="1.7" fill={c.accent} />
    </svg>
  );
}

export function AurelLogo({
  variant = "horizontal",
  tone = "dark",
  symbolSize = 44,
  showTagline = false,
}: {
  variant?: "horizontal" | "stacked" | "symbol";
  tone?: AurelTone;
  symbolSize?: number;
  showTagline?: boolean;
}) {
  const c = TONES[tone];
  if (variant === "symbol") return <AurelSymbol size={symbolSize} tone={tone} />;

  const word = (
    <span
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: variant === "stacked" ? "center" : "flex-start",
        gap: 3,
        lineHeight: 1,
      }}
    >
      <span
        style={{
          fontFamily: "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
          fontSize: symbolSize * 0.62,
          fontWeight: 600,
          letterSpacing: "0.32em",
          marginRight: "-0.32em",
          color: c.main,
          whiteSpace: "nowrap",
        }}
      >
        AUREL
      </span>
      <span
        style={{
          fontFamily: "'Manrope', 'Inter', system-ui, sans-serif",
          fontSize: Math.max(9, symbolSize * 0.21),
          fontWeight: 600,
          letterSpacing: "0.58em",
          marginRight: "-0.58em",
          color: c.accent,
          whiteSpace: "nowrap",
        }}
      >
        DENTAL
      </span>
      {showTagline && (
        <span
          style={{
            marginTop: 8,
            fontFamily: "'Manrope', 'Inter', system-ui, sans-serif",
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: c.sub,
            whiteSpace: "normal",
            textAlign: variant === "stacked" ? "center" : "left",
            lineHeight: 1.55,
            maxWidth: 300,
          }}
        >
          Precision. Confidence. Timeless Smiles.
        </span>
      )}
    </span>
  );

  return (
    <span
      style={{
        display: "inline-flex",
        flexDirection: variant === "stacked" ? "column" : "row",
        alignItems: "center",
        gap: variant === "stacked" ? 14 : 14,
      }}
    >
      <AurelSymbol size={symbolSize} tone={tone} />
      {word}
    </span>
  );
}
