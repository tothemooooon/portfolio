import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("png");
Config.setPixelFormat("yuv444p");
Config.setCodec("h264");
Config.setOutputLocation("out/video.mp4");
