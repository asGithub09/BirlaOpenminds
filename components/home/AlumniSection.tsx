"use client";

import Link from "next/link";
import Image from "next/image";
import { UserRound } from "lucide-react";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  A11y
} from "swiper/modules";

import Reveal from "@/components/animations/Reveal";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

function AlumniPortrait({ index }: { index: number }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="alumni-portrait">
      {failed ? (
        <UserRound size={40} strokeWidth={1.2} />
      ) : (
        <Image
          src={`/media/images/alumni/alumni-0${index}.webp`}
          alt={`Alumni portrait placeholder ${index}`}
          fill
          sizes="120px"
          onError={() => setFailed(true)}
          style={{ objectFit: "cover" }}
        />
      )}
    </div>
  );
}

export default function AlumniSection() {
  return (
    <section className="lower-alumni">
      <div className="container">
        <Reveal>
          <div className="alumni-frame">
            <h2 className="section-title">Alumni</h2>

            <Swiper
              className="alumni-slider"
              modules={[
                Navigation,
                Pagination,
                Autoplay,
                A11y
              ]}
              navigation
              pagination={{ clickable: true }}
              loop
              speed={750}
              slidesPerView={1}
              spaceBetween={28}
              autoplay={{
                delay: 4500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true
              }}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 3 }
              }}
            >
              {[1, 2, 3, 4, 5, 6].map(index => (
                <SwiperSlide key={index}>
                  <article className="alumni-card">
                    <AlumniPortrait index={index} />

                    <h3>Lorem Ipsum</h3>
                    <h4>Lorem Ipsum</h4>

                    <div className="alumni-card-line" />

                    <p>
                      Lorem ipsum dolor sit amet,
                      consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt.
                    </p>
                  </article>
                </SwiperSlide>
              ))}
            </Swiper>

            <Link
              href="/alumni"
              className="lower-white-button"
            >
              View more
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
