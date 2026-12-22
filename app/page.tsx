import KalamLab from "@/components/home/KalamLab";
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
        <KalamLab /><StudentLife />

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


