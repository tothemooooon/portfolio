import { Composition } from "remotion";
import { PortfolioVideo } from "./components/PortfolioVideo";

export const RemotionRoot = () => {
  return (
    <Composition
      id="PortfolioVideo"
      component={PortfolioVideo}
      durationInFrames={1140}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
