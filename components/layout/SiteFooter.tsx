import { FaInstagram as Instagram, FaFacebookF as Facebook, FaYoutube as Youtube } from "react-icons/fa6";
import Link from "next/link";
import Image from "next/image";

import {
  Phone,
  Mail,
} from "lucide-react";

import { navigation } from "@/data/navigation";

const knowUs = [
  ["About Us", "/about"],
  ["Admissions", "/admission"],
  ["Careers", "/career"],
  ["Contact Us", "/contact"],
  ["Partner With Us", "/partner"],
  ["Awards", "/awards"],
  ["Blogs", "/blog"],
  ["Testimonials", "/testimonials"],
  ["Alumni", "/alumni"]
];

function CampusLinks({
  count,
  offset = 0
}: {
  count: number;
  offset?: number;
}) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Link
          key={i}
          href={`/campus-${offset + i + 1}`}
        >
          Lorem Ipsum School
        </Link>
      ))}
    </>
  );
}

export default function SiteFooter() {
  const whyLinks =
    navigation[0]?.columns?.flat() || [];

  return (
    <footer className="reference-footer">
      <div className="container">

        <div className="footer-top">

          <Link href="/">
            <Image
              src="/brand/birla-logo.webp"
              alt="Birla Open Minds International School"
              width={150}
              height={100}
              className="footer-logo"
            />
          </Link>

          <div className="footer-powered">
            <span>Powered by</span>
            <span>Lorem Ipsum</span>
          </div>

          <div className="footer-contact">
            <span>
              <Phone size={17} />
              +91 XXXXX XXXXX
            </span>

            <span>
              <Mail size={17} />
              Email placeholder
            </span>

            <div className="footer-socials">
              <Link href="/social-media" aria-label="Instagram">
                <Instagram size={15} />
              </Link>

              <Link href="/social-media" aria-label="YouTube">
                <Youtube size={15} />
              </Link>

              <Link href="/social-media" aria-label="Facebook">
                <Facebook size={15} />
              </Link>
            </div>
          </div>

        </div>

        <div className="footer-columns">

          <div className="footer-column">
            <h4>Why Birla Open Minds</h4>

            {whyLinks.map(link => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}

            <Link href="/calculators">Calculators</Link>
            <Link href="/converters">Converters</Link>
            <Link href="/cbse-syllabus">CBSE Syllabus</Link>
            <Link href="/icse-syllabus">ICSE Syllabus</Link>
          </div>

          <div className="footer-column">
            <h4>Know Us</h4>

            {knowUs.map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>

          <div className="footer-column">
            <h4>Campus 01</h4>
            <CampusLinks count={9} />

            <h4>Campus 02</h4>
            <CampusLinks count={5} offset={9} />
          </div>

          <div className="footer-column">
            <h4>Campus 03</h4>
            <CampusLinks count={5} offset={14} />

            <h4>Campus 04</h4>
            <CampusLinks count={2} offset={19} />
          </div>

        </div>

        <div className="footer-presence">
          <h3>Our Presence</h3>

          <div>
            {Array.from({ length: 9 }, (_, i) => (
              <Link
                key={i}
                href={`/campus-${i + 1}`}
              >
                Lorem Ipsum Schools
              </Link>
            ))}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {new Date().getFullYear()} Birla Open Minds.
            All Rights Reserved.
          </span>

          <div>
            <Link href="/disclaimer">Disclaimer</Link>
            <Link href="/terms">T&amp;C</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}

