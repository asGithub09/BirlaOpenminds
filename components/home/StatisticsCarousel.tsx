"use client";

import { useRef, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Presentation,
  Monitor,
  Bus,
  School,
  Trophy
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

const statistics = [
  {
    value: "32K+",
    label: "Lorem ipsum",
    icon: GraduationCap
  },
  {
    value: "1,800+",
    label: "Lorem ipsum",
    icon: Presentation
  },
  {
    value: "1,000+",
    label: "Lorem ipsum",
    icon: Monitor
  },
  {
    value: "570+",
    label: "Lorem ipsum",
    icon: Bus
  },
  {
    value: "18+",
    label: "Lorem ipsum",
    icon: School
  },
  {
    value: "100+",
    label: "Lorem ipsum",
    icon: Trophy
  }
];

export default function StatisticsCarousel() {
  const swiperRef = useRef<SwiperType | null>(null);

  const [beginning, setBeginning] = useState(true);
  const [end, setEnd] = useState(false);

  const syncArrows = (swiper: SwiperType) => {
    setBeginning(swiper.isBeginning);
    setEnd(swiper.isEnd);
  };

  return (
    <section
      className="statistics-section container"
      aria-label="School Statistics"
    >
      <div className="statistics-panel">

        <button
          className="statistics-arrow"
          aria-label="Previous statistics"
          disabled={beginning}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          <ChevronLeft size={28} />
        </button>

        <Swiper
          className="statistics-slider"
          slidesPerView={2}
          speed={650}
          spaceBetween={0}
          breakpoints={{
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 }
          }}
          onSwiper={swiper => {
            swiperRef.current = swiper;
            syncArrows(swiper);
          }}
          onSlideChange={syncArrows}
          onResize={syncArrows}
        >
          {statistics.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <SwiperSlide key={index}>
                <div
                  className="statistic"
                  tabIndex={0}
                >
                  <span
                    className="statistic-hover-icon"
                    aria-hidden="true"
                  >
                    <Icon
                      size={48}
                      strokeWidth={1.2}
                    />
                  </span>

                  <div className="statistic-content">
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>

        <button
          className="statistics-arrow"
          aria-label="Next statistics"
          disabled={end}
          onClick={() => swiperRef.current?.slideNext()}
        >
          <ChevronRight size={28} />
        </button>

      </div>
    </section>
  );
}
