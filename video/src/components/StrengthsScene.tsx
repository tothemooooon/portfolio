import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { strengths } from "../data";
import { C, springConfig } from "./style";

const Card = ({
  item, index, frame, fps,
}: {
  item: { title: string; description: string };
  index: number;
  frame: number;
  fps: number;
}) => {
  const delay = 30 + index * 20;
  const s = spring({ frame: frame - delay, fps, config: springConfig.gentle });

  // Number count-up effect
  const numScale = spring({ frame: frame - (delay + 8), fps, config: springConfig.bouncy });

  return (
    <div style={{
      display: "flex", gap: 28, textAlign: "left",
      padding: "26px 38px",
      border: "1px solid rgba(255,255,255,0.04)",
      borderRadius: 14,
      background: "rgba(255,255,255,0.015)",
      opacity: s,
      transform: `translateY(${(1 - s) * 24}px) scale(${0.98 + s * 0.02})`,
      width: "100%", maxWidth: 660,
    }}>
      <span style={{
        fontFamily: C.heading, fontSize: 56, color: C.accent,
        opacity: 0.22, lineHeight: 0.7, flexShrink: 0, width: 52,
        transform: `scale(${0.9 + numScale * 0.1})`,
      }}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <h3 style={{ fontFamily: C.heading, fontSize: 22, color: C.text, fontWeight: 400 }}>
          {item.title}
        </h3>
        <p style={{ fontSize: 15, color: C.text, opacity: 0.7, lineHeight: 1.6 }}>
          {item.description}
        </p>
      </div>
    </div>
  );
};

export const StrengthsScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const label = spring({ frame: frame - 8, fps, config: springConfig.gentle });
  const title = spring({ frame: frame - 18, fps, config: springConfig.gentle });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 160px" }}>
      <div style={{
        opacity: label, transform: `translateY(${(1 - label) * 8}px)`,
        fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase",
        color: C.accent, fontWeight: 400, marginBottom: 24,
      }}>
        Strengths
      </div>

      <h2 style={{
        fontFamily: C.heading, fontSize: 60, fontWeight: 200, color: C.text,
        lineHeight: 1, marginBottom: 52,
        opacity: title, transform: `translateY(${(1 - title) * 20}px)`,
      }}>
        What Sets Me Apart
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
        {strengths.map((s, i) => (
          <Card key={i} item={s} index={i} frame={frame} fps={fps} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
