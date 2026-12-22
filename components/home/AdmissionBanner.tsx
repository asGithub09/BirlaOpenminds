import Link from "next/link";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";

export default function AdmissionBanner() {
  return (
    <section className="lower-admission-banner">
      <div className="container admission-banner-inner">

        <Reveal
          direction="left"
          className="admission-student-wrap"
        >
          <MediaPlaceholder
            src="/media/birla/academics/class-6nd-bkt-open-mind-school-a3e6687a.webp"
            label="School learning photograph"
            className="admission-student-image"
          />
        </Reveal>

        <Reveal
          direction="right"
          className="admission-banner-copy"
        >
          <h2>
            Let&apos;s build your child&apos;s future together
          </h2>

          <Link
            href="/campus-visit"
            className="lower-white-button"
          >
            Book an Appointment
          </Link>
        </Reveal>

      </div>
    </section>
  );
}
