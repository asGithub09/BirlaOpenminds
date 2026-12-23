"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./StudentLife.module.css";
const photos = [{"src": "/media/birla/student-life/computer-lab.webp", "title": "Digital Learning", "alt": "Computer workstations in the school laboratory", "width": 800, "height": 600}, {"src": "/media/birla/student-life/red-colour-day.webp", "title": "Early Years", "alt": "Children celebrating Red Colour Day", "width": 1204, "height": 1600}, {"src": "/media/birla/student-life/classroom-joy.webp", "title": "Joyful Learning", "alt": "Students and teachers in a colourful classroom", "width": 1280, "height": 960}, {"src": "/media/birla/student-life/mentorship.webp", "title": "Mentorship", "alt": "Students with their teacher", "width": 1280, "height": 960}, {"src": "/media/birla/student-life/outdoor-sports.webp", "title": "Beyond the Classroom", "alt": "Students playing on the school grounds", "width": 718, "height": 554}, {"src": "/media/birla/student-life/nature-learning.webp", "title": "Learning with Nature", "alt": "Children exploring flowers in the garden", "width": 717, "height": 1157}, {"src": "/media/birla/student-life/campus-life.webp", "title": "Everyday Campus Life", "alt": "Children sharing lunch in their classroom", "width": 780, "height": 1040}, {"src": "/media/birla/student-life/traditions.webp", "title": "Values & Traditions", "alt": "Children attending a cultural gathering", "width": 1040, "height": 780}, {"src": "/media/birla/student-life/innovation.webp", "title": "Innovation & Technology", "alt": "Students attending an aerospace lesson", "width": 1600, "height": 1200}, {"src": "/media/birla/student-life/celebrations.webp", "title": "Celebrations & Expression", "alt": "Students performing at a school celebration", "width": 1280, "height": 720}];
export default function StudentLife() {
 const root = useRef<HTMLElement>(null);
 useEffect(() => {
  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
   const ctx = gsap.context(() => {
    gsap.utils.toArray<HTMLElement>("[data-life-card]").forEach(card => {
     gsap.fromTo(card,{y:36,opacity:0.65},{y:0,opacity:1,duration:0.8,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 92%",toggleActions:"play none none reverse"}});
     const photo=card.querySelector("[data-life-photo]");
     if(photo) gsap.fromTo(photo,{yPercent:-3},{yPercent:3,ease:"none",scrollTrigger:{trigger:card,start:"top bottom",end:"bottom top",scrub:1}});
    });
   },root);
   return () => ctx.revert();
  });
  return () => mm.revert();
 },[]);
 return <section ref={root} id="student-life" className={styles.section} aria-labelledby="student-life-title">
  <div className={styles.inner}>
   <header className={styles.heading}><div><span className={styles.kicker}>LIFE AT BIRLA OPEN MINDS</span><h2 id="student-life-title">Every day, a new discovery.</h2></div><p>Real moments. Meaningful experiences. A glimpse into life at our BKT campus.</p></header>
   <div className={styles.gallery}>{photos.map((photo,i)=><figure key={photo.src} data-life-card className={styles.card}>
    <div className={styles.frame} style={{aspectRatio: `${photo.width} / ${photo.height}`}}><div data-life-photo className={styles.photo}><Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 60vw" unoptimized /></div></div>
    <figcaption><span>{photo.title}</span><small>{String(i+1).padStart(2,"0")}</small></figcaption>
   </figure>)}</div>
  </div>
 </section>;
}
