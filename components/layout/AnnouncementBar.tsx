"use client";

import { useState } from "react";

const announcements = [
  "Admissions Open 2027-28",
  "Discover Kalam Lab",
  "Robotics, Aerospace and Innovation",
  "Day Boarding and Residential Facilities",
  "Explore the New Fee Structure 2027-28",
  "Schedule a Campus Visit"
];

export default function AnnouncementBar() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className="birla-inline-ad"
      aria-label="School announcements"
      data-paused={paused}
    >
      <div className="birla-ad-window">
        <div className="birla-ad-track">
          {[0, 1].map(copy => (
            <div
              className="birla-ad-group"
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
            >
              {announcements.map((message, index) => (
                <span
                  key={message}
                  className={
                    index === 0 ? "birla-ad-featured" : ""
                  }
                >
                  {message}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="birla-ad-pause"
        onClick={() => setPaused(value => !value)}
        aria-label={paused ? "Resume announcements" : "Pause announcements"}
      >
        {paused ? "Play" : "Pause"}
      </button>
    </div>
  );
}
