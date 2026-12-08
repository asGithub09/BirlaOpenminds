"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

const questions = [
  "Where are our schools located?",
  "Why Choose Birla Open Minds?",
  "How can I apply for admission?",
  "How can I get in touch for more information?",
  "What are the programmes offered?",
  "What are the key differences between CBSE and ICSE boards?"
];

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

            {questions.map((question, index) => {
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
                      <p>
                        Lorem ipsum dolor sit amet,
                        consectetur adipiscing elit.
                        Sed do eiusmod tempor incididunt
                        ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam,
                        quis nostrud exercitation ullamco
                        laboris nisi ut aliquip ex ea
                        commodo consequat.
                      </p>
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
