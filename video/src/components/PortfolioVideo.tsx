import { AbsoluteFill, Sequence, useCurrentFrame, interpolate } from "remotion";
import { HeroScene } from "./HeroScene";
import { AboutScene } from "./AboutScene";
import { StrengthsScene } from "./StrengthsScene";
import { ProjectsScene } from "./ProjectsScene";
import { ContactScene } from "./ContactScene";
import { projects } from "../data";
import { C } from "./style";

// Scene transition overlay: quick crossfade at sequence boundaries
const SceneTransition = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp", extrapolateLeft: "clamp" });
  const fadeOut = interpolate(frame, [frame, 8], [1, 0], { extrapolateRight: "clamp", extrapolateLeft: "clamp" }); // placeholder - actual transitions handled by Sequence

  return null; // Transitions are natural - Sequence handles enter/exit via component mount/unmount
};

export const PortfolioVideo = () => {
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: C.body }}>
      {/* Animated ambient gradient */}
      <AbsoluteFill style={{
        background: `radial-gradient(ellipse at 35% 25%, rgba(224,255,171,0.04) 0%, transparent 50%),
                     radial-gradient(ellipse at 65% 65%, rgba(224,255,171,0.03) 0%, transparent 50%)`,
      }} />

      {/* Subtle grain texture overlay */}
      <AbsoluteFill style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
        opacity: 0.5,
        pointerEvents: "none",
      }} />

      <Sequence from={0} durationInFrames={180}>
        <HeroScene />
      </Sequence>

      <Sequence from={175} durationInFrames={215}>
        <AboutScene />
      </Sequence>

      <Sequence from={385} durationInFrames={185}>
        <StrengthsScene />
      </Sequence>

      <Sequence from={565} durationInFrames={215}>
        <ProjectsScene title="Research & AI" items={[projects[0], projects[1]]} itemOffset={0} />
      </Sequence>

      <Sequence from={775} durationInFrames={215}>
        <ProjectsScene title="Data & Pipelines" items={[projects[2], projects[3]]} itemOffset={2} />
      </Sequence>

      <Sequence from={985} durationInFrames={155}>
        <ContactScene />
      </Sequence>
    </AbsoluteFill>
  );
};
