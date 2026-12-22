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
            {[{"quote": "â€œThe principal and school leadership are always available and responsive. Any concern weâ€™ve raised has been handled professionally and with empathy.â€", "name": "Mrs. Divya Chauhan, Parent of Class 8 student"}, {"quote": "We are extremely satisfied with the progress our daughter has made at Birla Openminds. The academic rigor, combined with value-based education and co-curricular exposure, ensures well-rounded development. The teachers are approachable and truly care.", "name": "Mrs. Mehta, Parent of Class 5 student"}, {"quote": "What stands out the most at BKT Campus is the individual attention each child receives. My son was a shy student, but within months, he has become confident and expressive. The teachers understood his pace and nurtured him accordingly.!!", "name": "Mr. and Mrs. Sharma, Parents of Class 3 student"}, {"quote": "A school is a childâ€™s second home, and Birla Openminds has truly lived up to this. The environment is safe, warm, and encouraging. We drop our child each morning with complete peace of mind.!!!", "name": "Mrs. Fatima, Parent of Class 1 student"}, {"quote": "The school maintains excellent communication through timely updates, parent-teacher interactions, and digital platforms. We always feel informed and involved in our childâ€™s learning journey.", "name": "Mr. Rajeev Bansal, Parent of Class 6 student"}, {"quote": "From sports to art, music to dance â€” our child has explored it all! The balance between academics and extracurriculars at Birla Openminds is truly commendable.", "name": "Mrs. Pooja Sinha, Parent of Class 4 student"}, {"quote": "The teaching staff at BKT Campus is not only well-qualified but also deeply committed. They make learning engaging, interactive, and joyful. My child looks forward to going to school every day.", "name": "Mr. Naveen Agarwal, Parent of Class 2 student"}, {"quote": "The school goes beyond textbooks. From leadership to empathy, my daughter is learning life skills that will shape her future. The SEL (Social Emotional Learning) integration is impactful.", "name": "Mrs. Ruchi Tandon, Parent of Class 7 student"}, {"quote": "\"We love how the school blends global standards with Indian culture. Festivals are celebrated with joy and the curriculum promotes cultural awareness. Itâ€™s the best of both worlds.\"", "name": "Mr. & Mrs. Saxena, Parents of Class 5 student"}, {"quote": "â€Choosing Birla Openminds BKT Campus was the best decision for our child. Weâ€™ve seen positive changes in attitude, academics, and overall personality. Weâ€™re proud to be part of this growing learning communityâ€", "name": "Abhishek Mathur"}].map((voice, index) => (
              <SwiperSlide key={index}>
                <article className="voice-card">

                  <div className="voice-card-header">
                    <div>
                      <h3>{voice.name}</h3>
                      <span>Published parent feedback</span>
                      <div className="voice-name-line" />
                    </div>

                    
        <Image
      src="/brand/birla-approved.webp"
      alt="Birla Open Minds International School BKT Campus"
      width={165}
      height={119}
      className="voice-logo"
      unoptimized
    />
                  </div>

                  <p>{voice.quote}</p>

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

