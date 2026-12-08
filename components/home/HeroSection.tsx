import fs from "node:fs";
import path from "node:path";
import { Play } from "lucide-react";

export default function HeroSection() {
  const videoPath = "/media/videos/hero.mp4";

  const videoExists = fs.existsSync(
    path.join(
      process.cwd(),
      "public",
      "media",
      "videos",
      "hero.mp4"
    )
  );

  return (
    <section className="hero-section" aria-label="Hero">
      {videoExists ? (
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        >
          <source src={videoPath} type="video/mp4" />
        </video>
      ) : (
        <div className="hero-media-placeholder">
          <div className="placeholder-play">
            <Play size={30} strokeWidth={1.5} />
          </div>

          <span>HERO VIDEO PLACEHOLDER</span>

          <small>{videoPath}</small>
        </div>
      )}
    </section>
  );
}
