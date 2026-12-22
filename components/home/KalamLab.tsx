import Image from "next/image";
import Reveal from "@/components/animations/Reveal";

const gallery = [
  ["robotics.webp", "Robotics"],
  ["aeromodelling.webp", "Aeromodelling"],
  ["aviation-drones.webp", "Aviation and Drones"],
  ["rocket-model.webp", "Rocket Models"],
  ["aerospace-display.webp", "Aerospace Technology"],
  ["hydraulics.webp", "Hydraulic Engineering"]
];

export default function KalamLab() {
  return (
    <section className="container kalam-lab-section">
      <Reveal>
        <h2 className="section-title">Kalam Lab</h2>
        <p className="kalam-lab-intro">
          Hands-on learning through robotics, aerospace
          technology, engineering and scientific innovation.
        </p>
      </Reveal>

      <div className="kalam-lab-gallery">
        {gallery.map(([file, title]) => (
          <Reveal key={file}>
            <figure className="kalam-lab-card">
              <Image
                src={`/media/birla/new-gallery/kalam-lab/${file}`}
                alt={title}
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw"
              />
              <figcaption>{title}</figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
