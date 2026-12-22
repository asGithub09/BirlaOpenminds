import AlumniSection from "@/components/home/AlumniSection";
import VoicesOfTrust from "@/components/home/VoicesOfTrustClient";
import AdmissionBanner from "@/components/home/AdmissionBanner";
import LatestUpdates from "@/components/home/LatestUpdates";
import FAQSection from "@/components/home/FAQSection";
import SiteFooter from "@/components/layout/SiteFooter";

import "@/styles/lower-homepage.css";

import Link from "next/link";

import SiteHeader from "@/components/layout/SiteHeader";
import HeroSection from "@/components/home/HeroSection";
import StatisticsCarousel from "@/components/home/StatisticsCarousel";
import AboutSection from "@/components/home/AboutSection";
import SchoolNetwork from "@/components/home/SchoolNetwork";
import SchoolingExperience from "@/components/home/SchoolingExperience";
import SchoolEcosystem from "@/components/home/SchoolEcosystem";
import StudentLife from "@/components/home/StudentLife";

import SmoothScroll from "@/components/animations/SmoothScroll";
import Reveal from "@/components/animations/Reveal";
import FloatingEnquiry from "@/components/ui/FloatingEnquiry";

import "@/styles/home-sections.css";
import "@/styles/reference-interactions.css";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <SiteHeader />

      <main>
        <HeroSection />
        <StatisticsCarousel />
        <AboutSection />

        <SchoolNetwork />
        <SchoolingExperience />

        <Reveal className="admission-divider">
          <Link
            href="/admission"
            className="brand-button"
          >
            Talk to an Admission Counsellor
          </Link>
        </Reveal>

        <SchoolEcosystem />
        <section className="container birla-inner-copy"><Reveal><h2 className="section-title">Innovation & Technology</h2><p>Explore the school’s AeroBay laboratory.</p><video controls playsInline preload="none" style={{width:"100%",maxHeight:540,background:"#171717",borderRadius:16}} poster="/media/birla/labs/aerobay-1-1514dc61.webp" src="/media/birla/videos/birla-openminds_aerobay-lab-2-0c571848.mp4"/></Reveal></section><StudentLife />

        <AlumniSection />
        <VoicesOfTrust />
        <AdmissionBanner />
        <LatestUpdates />
        <FAQSection />
      </main>
      <SiteFooter />

      <FloatingEnquiry />
    </>
  );
}


