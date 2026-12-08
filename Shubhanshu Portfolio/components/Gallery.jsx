"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const rows = [
  [
    ["India_Innovates_3.jpeg", "Event venue at dusk"],
    ["India_Innovates_1.jpeg", "Presentation on the main stage"],
    ["IIIT 1.jpeg", "Participants working in an auditorium"],
    ["IIIT 4.jpeg", "Teams seated in the event hall"],
    ["IIIT 3.png", "Walkway beside a campus building"],
    ["IIIT 6.png", "Campus entrance"],
  ],
  [
    ["Binary4.jpeg", "Participant certificates"],
    ["IIIT 5.png", "Team members holding their event badges"],
    ["IIIT 2.jpeg", "Group photograph on campus"],
    ["India_Innovates_2.jpeg", "Event admission passes"],
    ["Binary2.png", "Team gathered around laptops"],
    ["RIFT_1.jpeg", "Hackathon event photograph"],
  ],
];

export default function Gallery() {
  const films = useRef([]);
  function move(direction) {
    films.current.forEach((film, index) => {
      const animation = film?.getAnimations()[0];
      if (!animation) return;
      const cycle = animation.effect.getTiming().duration;
      const step = (cycle / rows[index].length) * (index === 0 ? 1 : -1);
      animation.currentTime =
        (((Number(animation.currentTime) + direction * step) % cycle) + cycle) %
        cycle;
    });
  }
  return (
    <section className="chapter photo-gallery" id="hackathons">
      <div className="wrap section-head">
        <h2>
          Hackathons <em>&amp; IRL.</em>
        </h2>
        <div className="rail-controls">
          <button onClick={() => move(-1)} aria-label="Previous photographs">
            <ArrowLeft size={17} />
          </button>
          <button onClick={() => move(1)} aria-label="Next photographs">
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
      <div
        className="gallery-window"
        role="group"
        aria-label="Hackathon photographs"
      >
        {rows.map((photos, index) => (
          <div
            key={photos[0][0]}
            className="gallery-film"
            ref={(node) => {
              films.current[index] = node;
            }}
          >
            {[false, true].map((copy) => (
              <div
                key={String(copy)}
                className="gallery-sequence"
                aria-hidden={copy || undefined}
              >
                {photos.map(([file, description]) => (
                  <figure key={file}>
                    <Image
                      className="photo-matte"
                      src={"/" + file}
                      alt=""
                      fill
                      sizes="100px"
                    />
                    <Image
                      className="event-photo"
                      src={"/" + file}
                      alt={copy ? "" : description}
                      fill
                      sizes="(max-width:720px) 74vw, 440px"
                    />
                  </figure>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
