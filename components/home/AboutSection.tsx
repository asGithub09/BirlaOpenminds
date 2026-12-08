import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";
import { lorem } from "@/data/placeholder-content";

export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="container">

        <div className="about-grid">

          <div className="about-composition">

            <div className="about-left-column">
              <Reveal direction="left">
                <MediaPlaceholder
                  src="/media/images/about-01.webp"
                  label="ABOUT IMAGE 01"
                  className="about-image-one"
                />
              </Reveal>

              <Reveal delay={0.15}>
                <div className="about-counter-row">
                  <div className="dot-pattern" />

                  <div className="about-counter">
                    <strong>00</strong>
                    <span>Lorem ipsum</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal direction="right" delay={0.12}>
              <MediaPlaceholder
                src="/media/images/about-02.webp"
                label="ABOUT IMAGE 02"
                className="about-image-two"
              />
            </Reveal>

          </div>

          <Reveal className="about-copy" delay={0.2}>
            <h2>
              About <span>Us</span>
            </h2>

            <p>{lorem.long}</p>
          </Reveal>

        </div>

        <Reveal className="section-action">
          <Link
            href="/admission"
            className="brand-button"
          >
            Apply for Admission
          </Link>
        </Reveal>

      </div>
    </section>
  );
}
