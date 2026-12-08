import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";

const campuses = [
  { name: "Lorem Ipsum", image: "campus-01.webp" },
  { name: "Lorem Ipsum", image: "campus-02.webp" },
  { name: "Lorem Ipsum", image: "campus-03.webp" },
  { name: "Lorem Ipsum", image: "campus-04.webp" }
];

export default function SchoolNetwork() {
  return (
    <section className="school-network">
      <div className="container">

        <Reveal>
          <h2 className="section-title">
            Our Network of Schools
          </h2>
        </Reveal>

        <div className="network-grid">
          {campuses.map((campus, index) => (
            <Reveal
              key={campus.image}
              delay={index * 0.1}
            >
              <Link
                href={`/campus-${index + 1}`}
                className="network-campus"
              >
                <div className="campus-media-wrap">
                  <MediaPlaceholder
                    src={`/media/images/${campus.image}`}
                    label={`CAMPUS IMAGE ${index + 1}`}
                    className="campus-media"
                  />

                  <span className="campus-arrow">
                    <ArrowRight size={15} />
                  </span>
                </div>

                <h3>{campus.name}</h3>
              </Link>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
