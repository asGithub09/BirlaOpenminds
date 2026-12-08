"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Pagination,
  Autoplay,
  A11y
} from "swiper/modules";

import Reveal from "@/components/animations/Reveal";

import "swiper/css";
import "swiper/css/pagination";

export default function VoicesOfTrust() {
  return (
    <section className="voices-section lower-decorated">

      <Reveal>
        <h2 className="section-title">
          Voices of <span>Trust</span>
        </h2>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="voices-carousel-wrap">

          <Swiper
            className="voices-slider"
            modules={[Pagination, Autoplay, A11y]}
            centeredSlides
            loop
            speed={800}
            slidesPerView={1.12}
            spaceBetween={24}
            pagination={{ clickable: true }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            breakpoints={{
              640: { slidesPerView: 1.7 },
              1024: { slidesPerView: 2.35 }
            }}
          >
            {[1, 2, 3, 4, 5, 6].map(index => (
              <SwiperSlide key={index}>
                <article className="voice-card">

                  <div className="voice-card-header">
                    <div>
                      <h3>Lorem Ipsum</h3>
                      <span>Lorem ipsum dolor</span>
                      <div className="voice-name-line" />
                    </div>

                    <Image
                      src="/brand/birla-logo.webp"
                      alt="Birla Open Minds"
                      width={80}
                      height={80}
                      className="voice-logo"
                    />
                  </div>

                  <p>
                    Lorem ipsum dolor sit amet,
                    consectetur adipiscing elit.
                    Sed do eiusmod tempor incididunt
                    ut labore et dolore magna aliqua.
                    Ut enim ad minim veniam,
                    quis nostrud exercitation ullamco
                    laboris nisi ut aliquip.
                  </p>

                  <span
                    className="voice-quote"
                    aria-hidden="true"
                  >
                    &rdquo;
                  </span>

                </article>
              </SwiperSlide>
            ))}
          </Swiper>

        </div>
      </Reveal>
    </section>
  );
}
