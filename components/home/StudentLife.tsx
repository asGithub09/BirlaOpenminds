import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";
import { lorem } from "@/data/placeholder-content";

export default function StudentLife() {
  return (
    <section className="student-life">
      <div className="container">

        <Reveal>
          <h2 className="section-title">
            Student <span>Life</span>
          </h2>

          <p className="section-description">
            {lorem.medium}
          </p>
        </Reveal>

        <div className="student-gallery">
          {[1, 2, 3, 4].map((index) => (
            <Reveal
              key={index}
              className={`gallery-item gallery-item-${index}`}
              delay={index * 0.08}
            >
              <MediaPlaceholder
                src={`/media/images/student-life/image-0${index}.webp`}
                label={`STUDENT LIFE IMAGE 0${index}`}
                className="gallery-image"
              />
            </Reveal>
          ))}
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
