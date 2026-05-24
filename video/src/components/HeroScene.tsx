import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { site } from "../data";
import { C, springConfig } from "./style";

const Word = ({ word, i, frame, fps }: { word: string; i: number; frame: number; fps: number }) => {
  const delay = 30 + i * 6;
  const s = spring({ frame: frame - delay, fps, config: springConfig.gentle });
  return (
    <span
      style={{
        display: "inline-block",
        opacity: s,
        transform: `translateY(${(1 - s) * 30}px)`,
        marginRight: "0.25em",
      }}
    >
      {word}
    </span>
  );
};

export const HeroScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const diamond = spring({ frame: frame - 10, fps, config: springConfig.bouncy });
  const kicker = spring({ frame: frame - 22, fps, config: springConfig.gentle });
  const tagline = spring({ frame: frame - 55, fps, config: springConfig.gentle });

  const nameWords = site.name.split(" ");

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      {/* Ambient gradient orbs */}
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: "-15%", left: "20%",
          width: 600, height: 600, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(224,255,171,0.05) 0%, transparent 70%)`,
          transform: `translate(${Math.sin(frame * 0.02) * 20}px, ${Math.cos(frame * 0.015) * 15}px)`,
        }} />
        <div style={{
          position: "absolute", bottom: "-20%", right: "15%",
          width: 500, height: 500, borderRadius: "50%",
          background: `radial-gradient(circle, rgba(224,255,171,0.03) 0%, transparent 70%)`,
          transform: `translate(${Math.cos(frame * 0.018) * 25}px, ${Math.sin(frame * 0.022) * 20}px)`,
        }} />
      </AbsoluteFill>

      {/* Diamond */}
      <svg width="26" height="42" viewBox="0 0 36 56" style={{
        opacity: diamond,
        transform: `scale(${0.8 + diamond * 0.2}) rotate(${(1 - diamond) * 25}deg)`,
        marginBottom: 56,
      }}>
        <path d="M18 0 L36 28 L18 56 L0 28 Z" fill="none" stroke={C.accent} strokeWidth="1" opacity={0.3} />
        <path d="M17.9965 45.123L8.82448 27.9999L17.9965 27.9999L27.1685 27.9999L17.9965 45.123Z" fill={C.accent} opacity={0.4} />
        <path d="M17.9965 10.877L8.82648 28.0001L27.1665 28.0001L17.9965 10.877Z" fill={C.accent} opacity={0.3} />
      </svg>

      {/* Kicker */}
      <div style={{
        opacity: kicker,
        transform: `translateY(${(1 - kicker) * 10}px)`,
        fontSize: 15,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color: C.accent,
        fontWeight: 400,
        marginBottom: 28,
      }}>
        {site.kicker}
      </div>

      {/* Name - per-word stagger */}
      <h1 style={{
        fontFamily: C.heading,
        fontSize: 140,
        fontWeight: 200,
        color: C.text,
        lineHeight: 0.9,
        marginBottom: 36,
      }}>
        {nameWords.map((w, i) => (
          <Word key={i} word={w} i={i} frame={frame} fps={fps} />
        ))}
      </h1>

      {/* Tagline */}
      <p style={{
        opacity: tagline,
        transform: `translateY(${(1 - tagline) * 8}px)`,
        fontSize: 22,
        fontWeight: 300,
        color: C.text,
        maxWidth: 680,
        lineHeight: 1.55,
      }}>
        {site.tagline}
      </p>
    </AbsoluteFill>
  );
};
