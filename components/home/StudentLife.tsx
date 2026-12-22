import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";


export default function StudentLife() {
  return (
    <section className="student-life">
      <div className="container">

        <Reveal>
          <h2 className="section-title">
            Student <span>Life</span>
          </h2>

          <p className="section-description">
            Explore moments from school life at the BKT campus.
          </p>
        </Reveal>

        <div className="student-gallery">
          {["/media/birla/gallery/img_20250416_164404_170-45ab0154.webp", "/media/birla/gallery/img_20250416_164403_898-39927e7b.webp", "/media/birla/gallery/img_20250416_164409_123-29f1da0a.webp", "/media/birla/gallery/img-20250309-wa0079-03f5c01c.webp"].map((src, i) => { const index = i + 1; return (
            <Reveal
              key={index}
              className={`gallery-item gallery-item-${index}`}
              delay={index * 0.08}
            >
              <MediaPlaceholder
                src={src}
                label={`School gallery photograph ${index}`}
                className="gallery-image"
              />
            </Reveal>
          ); })}
        </div>

        <Reveal className="section-action">
          <Link
            href="/campus-visit"
            className="brand-button"
          >
            Schedule a Campus Visit
          </Link>
        </Reveal>

      </div>
    </section>
  );
}
