import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from "remotion";
import { C, springConfig } from "./style";

interface ProjectItem {
  title: string;
  description: string;
  details: string[];
  tags: string[];
}

const ProjectCard = ({
  project, index, frame, fps,
}: {
  project: ProjectItem; index: number; frame: number; fps: number;
}) => {
  const delay = 25 + index * 20;
  const card = spring({ frame: frame - delay, fps, config: springConfig.gentle });

  // Border accent line animates in
  const borderProgress = spring({ frame: frame - (delay + 15), fps, config: springConfig.slow });

  return (
    <div style={{
      flex: 1, textAlign: "left",
      padding: "34px 38px 34px 38px",
      position: "relative",
      opacity: card,
      transform: `translateY(${(1 - card) * 28}px)`,
    }}>
      {/* Animated left border accent */}
      <div style={{
        position: "absolute", left: 0, top: 30, bottom: 30,
        width: 1,
        background: C.accent,
        opacity: 0.25 * borderProgress,
        transform: `scaleY(${borderProgress})`,
        transformOrigin: "top",
        borderRadius: 1,
      }} />

      {/* Diamond icon */}
      <svg width="10" height="14" viewBox="0 0 36 56" style={{ marginBottom: 18, opacity: 0.35 }}>
        <path d="M17.9965 10.877L8.82648 28.0001L27.1665 28.0001L17.9965 10.877Z" fill={C.accent} />
      </svg>

      <h3 style={{
        fontFamily: C.heading, fontSize: 24, fontWeight: 400,
        color: C.text, opacity: 0.95, marginBottom: 14,
      }}>
        {project.title}
      </h3>

      <p style={{
        fontSize: 14, color: C.text, opacity: 0.65,
        lineHeight: 1.65, marginBottom: 18,
      }}>
        {project.description}
      </p>

      {/* Detail bullets */}
      <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 7, marginBottom: 22 }}>
        {project.details.map((d, i) => {
          const ds = spring({ frame: frame - (delay + 30 + i * 10), fps, config: springConfig.gentle });
          return (
            <li key={i} style={{
              opacity: ds * 0.58, transform: `translateX(${(1 - ds) * 10}px)`,
              fontSize: 13, color: C.text,
              lineHeight: 1.5, paddingLeft: 14, position: "relative",
            }}>
              <span style={{ position: "absolute", left: 0, color: C.accent, opacity: 0.3 }}>&mdash;</span>
              {d}
            </li>
          );
        })}
      </ul>

      {/* Tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {project.tags.map((tag, i) => {
          const ts = spring({ frame: frame - (delay + 45 + i * 6), fps, config: springConfig.snappy });
          return (
            <span key={tag} style={{
              opacity: ts * 0.65, transform: `scale(${0.9 + ts * 0.1})`,
              fontSize: 11, letterSpacing: "0.04em", textTransform: "uppercase",
              color: C.accent,
              padding: "3px 10px", borderRadius: 4,
              border: `1px solid rgba(224, 255, 171, 0.15)`,
              background: "rgba(224, 255, 171, 0.04)",
            }}>
              {tag}
            </span>
          );
        })}
      </div>
    </div>
  );
};

interface Props {
  title: string;
  items: ProjectItem[];
  itemOffset: number;
}

export const ProjectsScene = ({ title, items }: Props) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const label = spring({ frame: frame - 8, fps, config: springConfig.gentle });
  const sectionTitle = spring({ frame: frame - 18, fps, config: springConfig.gentle });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 100px" }}>
      <div style={{
        opacity: label, transform: `translateY(${(1 - label) * 8}px)`,
        fontSize: 12, letterSpacing: "0.16em", textTransform: "uppercase",
        color: C.accent, fontWeight: 400, marginBottom: 24,
      }}>
        Portfolio
      </div>

      <h2 style={{
        fontFamily: C.heading, fontSize: 60, fontWeight: 200, color: C.text,
        lineHeight: 1, marginBottom: 50,
        opacity: sectionTitle, transform: `translateY(${(1 - sectionTitle) * 20}px)`,
      }}>
        {title}
      </h2>

      <div style={{ display: "flex", gap: 0, maxWidth: 1180, width: "100%" }}>
        {items.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} frame={frame} fps={fps} />
        ))}
      </div>
    </AbsoluteFill>
  );
};
