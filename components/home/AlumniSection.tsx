import Reveal from "@/components/animations/Reveal";
import Image from "next/image";
import principal from "@/data/principal-message.json";

export default function AlumniSection() {
  return (
    <section
      className="container birla-principal principal-editorial"
      aria-labelledby="principal-heading"
    >
      <Reveal>
        <div className="principal-portrait-column">
          <div className="principal-portrait">
            <Image
              src="/media/birla/leadership/principal-mam-dbf52199.webp"
              alt={principal.name}
              width={735}
              height={981}
              sizes="(max-width: 768px) 85vw, 380px"
            />
          </div>

          <div className="principal-identity">
            <h3>{principal.name}</h3>
            <span>{principal.designation}</span>
            <small>
              Birla Open Minds International School
            </small>
            <small>BKT Campus, Lucknow</small>
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="principal-message-content">
          <span className="principal-eyebrow">
            A MESSAGE FROM OUR LEADERSHIP
          </span>

          <h2
            id="principal-heading"
            className="section-title"
          >
            Principal&apos;s Desk
          </h2>

          <div className="principal-accent" />

          {principal.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}

          <div className="principal-signoff">
            <strong>{principal.name}</strong>
            <span>Principal</span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
