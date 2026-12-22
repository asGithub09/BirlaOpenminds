import Link from "next/link";
import {
  MonitorSmartphone,
  ShieldCheck,
  Users,
  GraduationCap,
  HeartPulse,
  LibraryBig,
  BriefcaseMedical,
  Bus
} from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import MediaPlaceholder from "@/components/ui/MediaPlaceholder";

const ecosystem = [
  {
    title: "Digital Ecosystem",
    href: "/classroom",
    icon: MonitorSmartphone
  },
  {
    title: "Health & Safety",
    href: "/infrastructure",
    icon: ShieldCheck
  },
  {
    title: "Stream Labs",
    href: "/classroom",
    icon: Users
  },
  {
    title: "Aerospace Lab",
    href: "/classroom",
    icon: GraduationCap
  },
  {
    title: "Student Wellbeing",
    href: "/infrastructure",
    icon: HeartPulse
  },
  {
    title: "Library",
    href: "/infrastructure",
    icon: LibraryBig
  },
  {
    title: "Professional Infirmary",
    href: "/infrastructure",
    icon: BriefcaseMedical
  },
  {
    title: "Transport",
    href: "/transport",
    icon: Bus
  }
];

export default function SchoolEcosystem() {
  return (
    <section className="ecosystem-section">

      <div className="ecosystem-layout">

        <Reveal className="ecosystem-visual">
          <MediaPlaceholder
            src="/media/birla/infrastructure/bkt-birla-open-mind-school-computer-lab-efff4a6f.webp"
            label="SCHOOL ECOSYSTEM IMAGE"
            className="ecosystem-image"
          />
        </Reveal>

        <div className="ecosystem-content">

          <Reveal>
            <h2>School Ecosystem</h2>
          </Reveal>

          <div className="ecosystem-grid">
            {ecosystem.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.06}
                >
                  <Link
                    href={item.href}
                    className="ecosystem-item"
                  >
                    <span className="ecosystem-icon">
                      <Icon size={34} strokeWidth={1.3} />
                    </span>

                    <span>{item.title}</span>
                  </Link>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>

      <Reveal className="ecosystem-action">
        <Link
          href="/about"
          className="brand-button ecosystem-button"
        >
          Know More
        </Link>
      </Reveal>

    </section>
  );
}
