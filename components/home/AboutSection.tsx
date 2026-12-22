import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";


export default function AboutSection() {
  return (
    <section className="about-section">
      <div className="container">

        <div className="about-grid">

          <div className="about-composition">

            <div className="about-left-column">
              <Reveal direction="left">
                <MediaPlaceholder
                  src="/media/birla/campus/open-minds-a-birla-school-lucknow-campus-cbse-schools--89b1d551.webp"
                  label="ABOUT IMAGE 01"
                  className="about-image-one"
                />
              </Reveal>

              <Reveal delay={0.15}>
                <div className="about-counter-row">
                  <div className="dot-pattern" />

                  <div className="about-counter">
                    <strong>BKT</strong>
                    <span>Lucknow</span>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal direction="right" delay={0.12}>
              <MediaPlaceholder
                src="/media/birla/academics/preprimary-1-bkt-birla-open-mind-school-55fcd4a6.webp"
                label="ABOUT IMAGE 02"
                className="about-image-two"
              />
            </Reveal>

          </div>

          <Reveal className="about-copy" delay={0.2}>
            <h2>
              About <span>Us</span>
            </h2>

            <p>Birla Open Minds International School, BKT Campus, brings together academic learning, creativity, physical development and life skills. Its curriculum emphasizes experiential learning and the principles of NEP 2020.</p>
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
