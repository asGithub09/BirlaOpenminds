"use client";

import { FaInstagram as Instagram } from "react-icons/fa6";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  ImageIcon,
  Play,
  X
} from "lucide-react";

import Reveal from "@/components/animations/Reveal";

function UpdateTile({
  index,
  onClick
}: {
  index: number;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);
  const video = [3, 4, 7, 10].includes(index);

  return (
    <button
      className="update-tile"
      onClick={onClick}
      aria-label={`Open update ${index}`}
    >
      {failed ? (
        <div className="update-placeholder">
          <ImageIcon size={32} strokeWidth={1.2} />
          <span>UPDATE {String(index).padStart(2, "0")}</span>
          <small>
            {video ? "Video placeholder" : "Image placeholder"}
          </small>
        </div>
      ) : (
        <Image
          src={`/media/images/events/update-${index}.webp`}
          alt={`Update ${index}`}
          fill
          sizes="(max-width: 767px) 50vw, 33vw"
          onError={() => setFailed(true)}
          style={{ objectFit: "cover" }}
        />
      )}

      {video && (
        <span className="update-play">
          <Play size={34} fill="white" />
        </span>
      )}

      <span className="update-instagram">
        <Instagram size={18} />
      </span>
    </button>
  );
}

export default function LatestUpdates() {
  const [visible, setVisible] = useState(6);
  const [selected, setSelected] =
    useState<number | null>(null);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };

    window.addEventListener("keydown", close);

    return () =>
      window.removeEventListener("keydown", close);
  }, []);

  return (
    <section className="latest-updates lower-decorated">
      <div className="container">

        <Reveal>
          <h2 className="section-title">
            Latest <span>Updates</span>
          </h2>
        </Reveal>

        <div className="updates-grid">
          {Array.from({ length: visible }, (_, i) => (
            <Reveal key={i} delay={(i % 3) * 0.08}>
              <UpdateTile
                index={i + 1}
                onClick={() => setSelected(i + 1)}
              />
            </Reveal>
          ))}
        </div>

        <div className="updates-actions">

          {visible < 12 && (
            <button
              className="updates-load"
              onClick={() =>
                setVisible(value => Math.min(value + 6, 12))
              }
            >
              Load More
            </button>
          )}

          <a
            href="/social-media"
            className="updates-follow"
          >
            <Instagram size={15} />
            Follow on Instagram
          </a>

        </div>
      </div>

      {selected !== null && (
        <div
          className="update-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Update preview"
          onClick={() => setSelected(null)}
        >
          <button
            className="update-modal-close"
            aria-label="Close preview"
            onClick={() => setSelected(null)}
          >
            <X size={30} />
          </button>

          <div
            className="update-modal-content"
            onClick={event => event.stopPropagation()}
          >
            <ImageIcon size={50} strokeWidth={1.2} />
            <h3>Media Placeholder {selected}</h3>
            <p>Lorem ipsum dolor sit amet.</p>
          </div>
        </div>
      )}
    </section>
  );
}

