import Image from "next/image";
import Link from "next/link";
export default function HeroSection() { return <section className="hero-section birla-hero"><Image src="/media/birla/hero/school-image-slider-f9e130f8.webp" alt="Birla Open Minds BKT campus" fill priority sizes="100vw"/><div className="birla-hero-copy"><p>BAKSHI KA TALAB · LUCKNOW</p><h1>The right school for your child.</h1><Link href="/admission" className="brand-button">Explore admissions</Link></div></section>; }
