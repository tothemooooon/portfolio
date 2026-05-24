import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { site } from "../data";
import { C, springConfig } from "./style";

const StaggerItem = ({
  children, delay, frame, fps, config,
}: {
  children: React.ReactNode; delay: number; frame: number; fps: number; config?: { damping: number; stiffness: number };
}) => {
  const s = spring({ frame: frame - delay, fps, config: config || springConfig.gentle });
  return (
    <div style={{ opacity: s, transform: `translateY(${(1 - s) * 16}px) scale(${0.97 + s * 0.03})` }}>
      {children}
    </div>
  );
};

export const AboutScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const label = spring({ frame: frame - 8, fps, config: springConfig.gentle });
  const title = spring({ frame: frame - 18, fps, config: springConfig.gentle });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 160px" }}>
      {/* Label */}
      <div style={{
        opacity: label, transform: `translateY(${(1 - label) * 8}px)`,
        fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase",
        color: C.accent, fontWeight: 400, marginBottom: 24,
      }}>
        About
      </div>

      {/* Title */}
      <h2 style={{
        fontFamily: C.heading, fontSize: 68, fontWeight: 200, color: C.text,
        lineHeight: 1, marginBottom: 44,
        opacity: title, transform: `translateY(${(1 - title) * 24}px)`,
      }}>
        What I Do
      </h2>

      {/* Bio */}
      <StaggerItem delay={38} frame={frame} fps={fps}>
        <p style={{
          fontSize: 18, fontWeight: 300, color: C.text,
          maxWidth: 720, lineHeight: 1.85, marginBottom: 48,
        }}>
          {site.bio}
        </p>
      </StaggerItem>

      {/* Education */}
      <StaggerItem delay={62} frame={frame} fps={fps}>
        <div style={{
          padding: "22px 44px",
          border: `1px solid rgba(224, 255, 171, 0.08)`,
          borderRadius: 16,
          background: "rgba(255,255,255,0.02)",
          marginBottom: 32,
        }}>
          <div style={{ fontSize: 20, color: C.accent, fontFamily: C.heading, marginBottom: 2 }}>
            {site.education.school}
          </div>
          <div style={{ fontSize: 14, color: C.dim, marginBottom: 16 }}>
            {site.education.degree} &mdash; {site.education.graduation}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
            {site.education.coursework.map((c, i) => {
              const s = spring({ frame: frame - (85 + i * 6), fps, config: springConfig.gentle });
              return (
                <span key={c} style={{
                  opacity: s, transform: `translateY(${(1 - s) * 8}px)`,
                  fontSize: 13, color: C.dim, padding: "4px 14px",
                  borderRadius: 99, background: "rgba(255,255,255,0.04)",
                }}>
                  {c}
                </span>
              );
            })}
          </div>
        </div>
      </StaggerItem>

      {/* Focus tags */}
      <StaggerItem delay={105} frame={frame} fps={fps}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
          {site.focusAreas.map((area, i) => {
            const s = spring({ frame: frame - (105 + i * 8), fps, config: springConfig.gentle });
            return (
              <span key={area} style={{
                opacity: s * 0.6, transform: `translateY(${(1 - s) * 6}px)`,
                fontSize: 13, color: C.accent,
                padding: "6px 18px", borderRadius: 99,
                border: `1px solid rgba(224, 255, 171, 0.12)`,
              }}>
                {area}
              </span>
            );
          })}
        </div>
      </StaggerItem>
    </AbsoluteFill>
  );
};
