import Link from "next/link";
import {
  GraduationCap,
  Waves,
  Presentation
} from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { lorem } from "@/data/placeholder-content";

const programmes = [
  {
    title: "Academic Excellence",
    href: "/academics",
    icon: GraduationCap
  },
  {
    title: "Co-curricular Programs",
    href: "/co-curricular",
    icon: Waves
  },
  {
    title: "Extra Curricular Programs",
    href: "/extra-curricular",
    icon: Presentation
  }
];

export default function SchoolingExperience() {
  return (
    <section className="schooling-experience">
      <div className="container">

        <Reveal>
          <h2 className="section-title">
            The Complete Schooling Experience
          </h2>

          <p className="section-description">
            {lorem.medium}
          </p>
        </Reveal>

        <div className="experience-grid">
          {programmes.map((programme, index) => {
            const Icon = programme.icon;

            return (
              <Reveal
                key={programme.title}
                delay={index * 0.12}
              >
                <Link
                  href={programme.href}
                  className="experience-panel"
                >
                  <h3>{programme.title}</h3>

                  <p>{lorem.long}</p>

                  <span className="experience-icon">
                    <Icon size={35} strokeWidth={1.4} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>
  );
}
