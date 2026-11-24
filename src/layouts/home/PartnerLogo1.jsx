import { useEffect, useRef, useState } from "react";
import {
  FiChevronLeft,
  FiChevronRight,
} from "react-icons/fi";

import translationsData from "../../data/translations";
import { ImageRenderer } from "../../utils/ImageRenderer";
/*
   TEXT-BADGE FALLBACK
   Used whenever a logo has no image file yet,
   or its image fails to load. Renders the
   partner's name as a clean text badge instead
   of a broken-image icon.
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
  theme,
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

  /* Tracks which logo ids have a broken/failed image,
     keyed by id so a fallback badge can replace them */
  const [brokenImageIds, setBrokenImageIds] = useState(
    () => new Set()
  );

  const infiniteLogos = [
    ...logos,
    // ...logos,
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
    const last =
      firstSet[firstSet.length - 1];

    const firstRect =
      first.getBoundingClientRect();

    const lastRect =
      last.getBoundingClientRect();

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
    const setWidth =
      setWidthRef.current;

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

    const resizeObserver =
      new ResizeObserver(() => {
        measureSetWidth();
        normalizePosition();
      });

    if (trackRef.current) {
      resizeObserver.observe(
        trackRef.current
      );
    }

    const animate = (timestamp) => {
      if (!lastTimeRef.current) {
        lastTimeRef.current =
          timestamp;
      }

      const delta =
        timestamp -
        lastTimeRef.current;

      lastTimeRef.current =
        timestamp;

      if (!isPaused) {
        const speed = 35;

        positionRef.current +=
          speed * (delta / 1000);

        normalizePosition();
      }

      animationRef.current =
        requestAnimationFrame(
          animate
        );
    };

    animationRef.current =
      requestAnimationFrame(
        animate
      );

    return () => {
      if (
        animationRef.current
      ) {
        cancelAnimationFrame(
          animationRef.current
        );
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

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, [logos.length]);

  /*
     ARROWS
   */

  const scroll = (direction) => {
    if (!setWidthRef.current) {
      measureSetWidth();
    }

    const track =
      trackRef.current;

    if (!track || !track.children[0]) {
      return;
    }

    const first =
      track.children[0];

    const second =
      track.children[1];

    if (!second) {
      return;
    }

    const firstRect =
      first.getBoundingClientRect();

    const secondRect =
      second.getBoundingClientRect();

    const cardStep =
      secondRect.left -
      firstRect.left;

    if (direction === "right") {
      positionRef.current +=
        cardStep;
    } else {
      positionRef.current -=
        cardStep;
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
      className={`border-t border-b ${
        contrastMode
          ? "border-yellow-300"
          : "border-gray-200"
      }`}
      style={{
        backgroundColor: contrastMode
          ? "#000000"
          : "#FFFFFF",
      }}
      aria-labelledby="partner-logos-heading"
    >
      <div className="mx-auto max-w-7xl px-6 py-6">

        {/* HEADER */}

        <div className="mb-5 flex items-center justify-between">

          <div>

            <p
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{
                color: contrastMode
                  ? "#FFFF00"
                  : theme.primary,
              }}
            >
              {t.logo?.eyebrow || "Our Partners"}
            </p>

            <h2
              id="partner-logos-heading"
              className="mt-1 text-base font-semibold"
              style={{
                color: contrastMode
                  ? "#FFFF00"
                  : theme.primaryDark,
              }}
            >
              {t.logo?.title || "Partner Organizations"}
            </h2>

          </div>

          {/* ARROWS */}

          <div
            className="flex items-center gap-2"
            aria-label="Partner logo carousel controls"
          >

            <button
              type="button"
              onClick={() =>
                scroll("left")
              }
              aria-label="Previous partners"
              aria-controls="partner-logo-carousel"
              className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                borderColor: contrastMode
                  ? "#FFFF00"
                  : theme.primary,
                color: contrastMode
                  ? "#FFFF00"
                  : theme.primary,
                backgroundColor: contrastMode
                  ? "#000000"
                  : "#FFFFFF",
              }}
            >
              <FiChevronLeft
                aria-hidden="true"
                className="h-4 w-4"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                scroll("right")
              }
              aria-label="Next partners"
              aria-controls="partner-logo-carousel"
              className="flex h-8 w-8 items-center justify-center rounded-full border transition hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                borderColor: contrastMode
                  ? "#FFFF00"
                  : theme.primary,
                color: contrastMode
                  ? "#FFFF00"
                  : theme.primary,
                backgroundColor: contrastMode
                  ? "#000000"
                  : "#FFFFFF",
              }}
            >
              <FiChevronRight
                aria-hidden="true"
                className="h-4 w-4"
              />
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
          onMouseEnter={() =>
            setIsPaused(true)
          }
          onMouseLeave={() =>
            setIsPaused(false)
          }
        >

          {/* TRACK */}

          <div
            ref={trackRef}
            className="flex gap-5"
            style={{
              width: "max-content",
              transform:
                "translate3d(0, 0, 0)",
              willChange:
                "transform",
            }}
          >

            {infiniteLogos.map(
              (logo, index) => {
                const isOriginal =
                  index < logos.length;

                return (
                  <div
                    key={`${logo.id}-${index}`}
                    aria-hidden={!isOriginal}
                    className={`flex h-24 min-w-[210px] shrink-0 items-center justify-center rounded-lg border px-6 shadow-sm ${
                      contrastMode
                        ? "border-yellow-300 bg-black"
                        : "border-gray-200 bg-white"
                    }`}
                  >
                    {logo.logoUrl ? (<ImageRenderer imageUrl={logo.logoUrl} alt={logo.title} key={index}/>
                    ) : (
                      <LogoBadge
                        name={logo.title || t.logo?.title || "Partner"}
                        contrastMode={contrastMode}
                        theme={theme}
                      />
                    )}
                  </div>
                );
              }
            )}

          </div>
        </div>

      </div>
    </section>
  );
}

export default PartnerLogo1;