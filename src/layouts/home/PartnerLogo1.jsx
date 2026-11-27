
import { useEffect, useRef, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import translationsData from "../../data/translations";
import { ImageRenderer } from "../../utils/ImageRenderer";

/*
   TEXT-BADGE FALLBACK
*/

function LogoBadge({ name, contrastMode, theme }) {
  return (
    <div
      className="flex h-full w-full items-center justify-center px-2 text-center"
      aria-label={name || "Partner logo"}
      role="img"
      style={{
        color: contrastMode
          ? "#FFFF00"
          : theme?.primaryDark || "#374151",
      }}
    >
      <span className="text-xs font-semibold leading-snug">
        {name}
      </span>
    </div>
  );
}

function PartnerLogo1({
  theme = {},
  logos = [],
  contrastMode = false,
  language = "en",
}) {
  const t = translationsData?.[language] || translationsData?.en || {};

  const viewportRef = useRef(null);
  const trackRef = useRef(null);

  const animationRef = useRef(null);
  const positionRef = useRef(0);
  const setWidthRef = useRef(0);
  const lastTimeRef = useRef(0);

  const [isPaused, setIsPaused] = useState(false);

  const [brokenImageIds, setBrokenImageIds] = useState(
    () => new Set()
  );

  const infiniteLogos = [
    ...logos,
    ...logos,
  ];

  /*
     MEASURE ONE COMPLETE LOGO SET
  */

  const measureSetWidth = () => {
    const track = trackRef.current;

    if (!track || logos.length === 0) {
      return;
    }

    const firstSet = Array.from(
      track.children
    ).slice(0, logos.length);

    if (!firstSet.length) {
      return;
    }

    const first = firstSet[0];
    const last = firstSet[firstSet.length - 1];

    const firstRect = first.getBoundingClientRect();
    const lastRect = last.getBoundingClientRect();

    setWidthRef.current =
      lastRect.right - firstRect.left;
  };

  /*
     UPDATE TRANSFORM
  */

  const updatePosition = () => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    track.style.transform =
      `translate3d(-${positionRef.current}px, 0, 0)`;
  };

  /*
     INFINITE LOOP
  */

  const normalizePosition = () => {
    const setWidth = setWidthRef.current;

    if (!setWidth) {
      return;
    }

    if (positionRef.current >= setWidth) {
      positionRef.current -= setWidth;
    }

    if (positionRef.current < 0) {
      positionRef.current += setWidth;
    }

    updatePosition();
  };

  /*
     AUTO SCROLL
  */

  useEffect(() => {
    if (logos.length <= 1) {
      return;
    }

    measureSetWidth();

    const resizeObserver = new ResizeObserver(() => {
      measureSetWidth();
      normalizePosition();
    });

    if (trackRef.current) {
      resizeObserver.observe(trackRef.current);
    }

    const animate = (timestamp) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current = timestamp;
      }

      const delta = timestamp - lastTimeRef.current;
      lastTimeRef.current = timestamp;

      if (!isPaused) {
        const speed = 35;

        positionRef.current += speed * (delta / 1000);

        normalizePosition();
      }

      animationRef.current =
        requestAnimationFrame(animate);
    };

    animationRef.current =
      requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      resizeObserver.disconnect();
      lastTimeRef.current = 0;
    };
  }, [isPaused, logos.length]);

  /*
     HANDLE WINDOW RESIZE
  */

  useEffect(() => {
    const handleResize = () => {
      measureSetWidth();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [logos.length]);

  /*
     ARROWS
  */

  const scroll = (direction) => {
    if (!setWidthRef.current) {
      measureSetWidth();
    }

    const track = trackRef.current;

    if (!track || !track.children[0]) {
      return;
    }

    const first = track.children[0];
    const second = track.children[1];

    if (!second) {
      return;
    }

    const firstRect = first.getBoundingClientRect();
    const secondRect = second.getBoundingClientRect();

    const cardStep = secondRect.left - firstRect.left;

    if (direction === "right") {
      positionRef.current += cardStep;
    } else {
      positionRef.current -= cardStep;
    }

    normalizePosition();
  };

  /*
     NO LOGOS
  */

  if (!logos.length) {
    return null;
  }

  return (
    <section
      className={`w-full border-y py-7 md:py-8 ${contrastMode
          ? "border-yellow-300 bg-black"
          : "border-gray-200 bg-white"
        }`}
      style={{
        borderTopWidth: "1px",
        borderBottomWidth: "1px",
      }}
      aria-labelledby="partner-logos-heading"
    >
      <div className="site-container">

        {/* HEADER */}

        <div className="mb-6 flex items-center justify-between gap-4">

          <div>
            <div className="flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: contrastMode
                    ? "#FFFF00"
                    : theme?.secondary || "#B86A13",
                }}
              />

              <p
                className="text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{
                  color: contrastMode
                    ? "#FFFF00"
                    : theme?.primary || "#17365D",
                }}
              >
                {t.logo?.eyebrow || "Our Partners"}
              </p>
            </div>

            <h2
              id="partner-logos-heading"
              className="mt-1.5 text-lg font-bold tracking-tight sm:text-xl"
              style={{
                color: contrastMode
                  ? "#FFFF00"
                  : theme?.primaryDark || "#10294B",
              }}
            >
              {t.logo?.title || "Partner Organizations"}
            </h2>

            <div
              className="mt-2 h-1 w-10 rounded-full"
              style={{
                backgroundColor: contrastMode
                  ? "#FFFF00"
                  : theme?.secondary || "#B86A13",
              }}
            />
          </div>

          {/* ARROWS */}

          <div
            className="flex shrink-0 items-center gap-2"
            aria-label="Partner logo carousel controls"
          >
            <button
              type="button"
              onClick={() => scroll("left")}
              aria-label="Previous partners"
              aria-controls="partner-logo-carousel"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200 hover:-translate-x-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                borderColor: contrastMode
                  ? "#FFFF00"
                  : "#DCE3EB",
                color: contrastMode
                  ? "#FFFF00"
                  : theme?.primary || "#17365D",
                backgroundColor: contrastMode
                  ? "#111111"
                  : "#F8FAFC",
              }}
            >
              <FiChevronLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scroll("right")}
              aria-label="Next partners"
              aria-controls="partner-logo-carousel"
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200 hover:translate-x-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                borderColor: contrastMode
                  ? "#FFFF00"
                  : "#DCE3EB",
                color: contrastMode
                  ? "#FFFF00"
                  : theme?.primary || "#17365D",
                backgroundColor: contrastMode
                  ? "#111111"
                  : "#F8FAFC",
              }}
            >
              <FiChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* VIEWPORT */}

        <div
          id="partner-logo-carousel"
          ref={viewportRef}
          role="region"
          aria-roledescription="carousel"
          aria-label={t.logo?.ariaLabel || "Partner organizations"}
          aria-live="off"
          className="overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* TRACK */}

          <div
            ref={trackRef}
            className="flex gap-4"
            style={{
              width: "max-content",
              transform: "translate3d(0, 0, 0)",
              willChange: "transform",
            }}
          >
            {infiniteLogos.map((logo, index) => {
              const isOriginal = index < logos.length;

              return (
                <div
                  key={`${logo.id}-${index}`}
                  aria-hidden={!isOriginal}
                  className={`group flex h-[88px] min-w-[175px] shrink-0 items-center justify-center rounded-xl border px-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:min-w-[195px] ${contrastMode
                      ? "border-yellow-300 bg-[#111111]"
                      : "border-[#E2E8F0] bg-white hover:border-[#17365D]/40"
                    }`}
                >
                  {logo.logoUrl && !brokenImageIds.has(logo.id) ? (
                    <div className="flex h-full w-full items-center justify-center overflow-hidden p-2">
                      <div className="w-[145px] h-[55px] flex items-center justify-center overflow-hidden">
                        <ImageRenderer
                          imageUrl={logo.logoUrl}
                          alt={logo.title || "Partner logo"}
                          key={index}
                        />
                      </div>
                    </div>
                  ) : (
                    <LogoBadge
                      name={logo.title || t.logo?.title || "Partner"}
                      contrastMode={contrastMode}
                      theme={theme}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
    
  );
}

export default PartnerLogo1;
