import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { contactLinks } from "../data";
import { C, springConfig } from "./style";

export const ContactScene = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const diamond = spring({ frame: frame - 10, fps, config: springConfig.bouncy });
  const label = spring({ frame: frame - 8, fps, config: springConfig.gentle });
  const title = spring({ frame: frame - 20, fps, config: springConfig.gentle });
  const subtitle = spring({ frame: frame - 40, fps, config: springConfig.gentle });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center" }}>
      {/* Diamond */}
      <svg width="30" height="48" viewBox="0 0 36 56" style={{
        opacity: diamond,
        transform: `scale(${0.8 + diamond * 0.2}) rotate(${(1 - diamond) * 20}deg)`,
        marginBottom: 56,
      }}>
        <path d="M18 0 L36 28 L18 56 L0 28 Z" fill="none" stroke={C.accent} strokeWidth="1" opacity={0.3} />
        <path d="M17.9965 45.123L8.82448 27.9999L17.9965 27.9999L27.1685 27.9999L17.9965 45.123Z" fill={C.accent} opacity={0.4} />
        <path d="M17.9965 10.877L8.82648 28.0001L27.1665 28.0001L17.9965 10.877Z" fill={C.accent} opacity={0.3} />
      </svg>

      <div style={{
        opacity: label, transform: `translateY(${(1 - label) * 8}px)`,
        fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase",
        color: C.accent, fontWeight: 400, marginBottom: 24,
      }}>
        Get in Touch
      </div>

      <h2 style={{
        fontFamily: C.heading, fontSize: 76, fontWeight: 200, color: C.text,
        lineHeight: 1.1, marginBottom: 24,
        opacity: title, transform: `translateY(${(1 - title) * 24}px)`,
      }}>
        Let's Build
        <br />
        Something Great
      </h2>

      <p style={{
        opacity: subtitle * 0.7, transform: `translateY(${(1 - subtitle) * 8}px)`,
        fontSize: 18, fontWeight: 300, color: C.text,
        marginBottom: 56,
      }}>
        I'm always open to new opportunities and collaborations.
      </p>

      {/* Contact pills */}
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", justifyContent: "center" }}>
        {contactLinks.map((link, i) => {
          const s = spring({ frame: frame - (65 + i * 18), fps, config: springConfig.gentle });
          return (
            <div key={link.platform} style={{
              opacity: s, transform: `translateY(${(1 - s) * 14}px) scale(${0.96 + s * 0.04})`,
              padding: "18px 42px",
              border: `1px solid rgba(224, 255, 171, 0.12)`,
              borderRadius: 99,
              background: "rgba(255,255,255,0.02)",
            }}>
              <div style={{
                fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase",
                color: C.accent, opacity: 0.55, marginBottom: 4,
              }}>
                {link.platform}
              </div>
              <div style={{ fontSize: 16, color: C.text, fontWeight: 300 }}>
                {link.label}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
