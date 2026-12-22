"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

const questions = [["Where is the school located?", "Bakshi Ka Talab, Sitapur Road, Lucknow."], ["How can I apply?", "Contact the admissions office at 7388807999 for current eligibility and the application process."], ["What curriculum is followed?", "The school describes its curriculum as aligned with NEP 2020, emphasizing experiential and competency-based learning."], ["Where can I find fees?", "See the fee structure page for the published 2025–2026 schedule. Confirm current fees with admissions."], ["Is transport available?", "The source publishes distance-based transport charges. Confirm current routes and availability with the school."]];

export default function FAQSection() {
  const [active, setActive] =
    useState<number | null>(0);

  return (
    <section className="lower-faq lower-decorated">
      <div className="container">

        <Reveal>
          <h2 className="section-title">FAQ&apos;s</h2>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="faq-list">

            {questions.map(([question, answer], index) => {
              const open = active === index;

              return (
                <article
                  key={question}
                  className={`faq-item ${open ? "is-open" : ""}`}
                >
                  <button
                    className="faq-question"
                    aria-expanded={open}
                    aria-controls={`faq-answer-${index}`}
                    onClick={() =>
                      setActive(open ? null : index)
                    }
                  >
                    <span>{question}</span>

                    {open
                      ? <Minus size={20} />
                      : <Plus size={20} />
                    }
                  </button>

                  <div
                    id={`faq-answer-${index}`}
                    className="faq-answer"
                    aria-hidden={!open}
                  >
                    <div className="faq-answer-inner">
                      <p>{answer}</p>
                    </div>
                  </div>

                </article>
              );
            })}

          </div>
        </Reveal>
      </div>
    </section>
  );
}
