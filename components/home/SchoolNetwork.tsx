import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";

const campuses = [{"name": "Classrooms", "image": "/media/birla/infrastructure/classrom-bf9355bd.webp", "href": "/infrastructure"}, {"name": "Stream Labs", "image": "/media/birla/infrastructure/lab-84d05941.webp", "href": "/classroom"}, {"name": "Sports", "image": "/media/birla/sports/bkt-birla-open-mind-school-crickrt-academy-2eb852c3.webp", "href": "/sports"}, {"name": "The Gurukul Hub", "image": "/media/birla/campus/gurukul-d648c744.webp", "href": "/infrastructure"}];

export default function SchoolNetwork() {
  return (
    <section className="school-network">
      <div className="container">

        <Reveal>
          <h2 className="section-title">
            Discover Our Campus
          </h2>
        </Reveal>

        <div className="network-grid">
          {campuses.map((campus, index) => (
            <Reveal
              key={campus.image}
              delay={index * 0.1}
            >
              <Link
                href={campus.href}
                className="network-campus"
              >
                <div className="campus-media-wrap">
                  <MediaPlaceholder
                    src={campus.image}
                    label={campus.name}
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
