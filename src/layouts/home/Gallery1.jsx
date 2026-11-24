
import { useEffect, useRef, useState } from "react";
import {
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiBookOpen,
} from "react-icons/fi";

import translationsData from "../../data/translations";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";

function Gallery1({
  theme = {},
  contrastMode = false,
  language = "en",
}) {
  const t = translationsData?.[language] || translationsData?.en || {};

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const scrollRef = useRef(null);
  const animationRef = useRef(null);
  const lastTimeRef = useRef(null);
  const manualScrollRef = useRef(false);
  const resumeTimeoutRef = useRef(null);

  const primary = theme?.primary || "#17365D";
  const primaryDark = theme?.primaryDark || "#10294B";
  const secondary = theme?.secondary || "#B86A13";

  const fallbackBooks = [
    { id: 1, title: "Library Collection", imageUrl: "" },
    { id: 2, title: "Knowledge and Research", imageUrl: "" },
    { id: 3, title: "Indian History", imageUrl: "" },
    { id: 4, title: "International Relations", imageUrl: "" },
    { id: 5, title: "Government Publications", imageUrl: "" },
    { id: 6, title: "Special Collections", imageUrl: "" },
  ];

  useEffect(() => {
    let isMounted = true;

    const fetchBooks = async () => {
      setLoading(true);

      try {
        const response = await RESTClient.get(
          "/cms/public/galleries?lang=" + language
        );

        if (isMounted) {
          setBooks(
            Array.isArray(response.data) ? response.data : []
          );
        }
      } catch (error) {
        console.log("New Arrivals ERROR:", error);

        if (isMounted) {
          setBooks([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchBooks();

    return () => {
      isMounted = false;
    };
  }, [language]);

  const isFallback = books.length === 0;
  const bookItems = isFallback ? fallbackBooks : books;

  const carouselBooks = [...bookItems, ...bookItems];

  const scrollByCard = (direction) => {
    const container = scrollRef.current;

    if (!container) return;

    manualScrollRef.current = true;
    setIsPaused(true);

    clearTimeout(resumeTimeoutRef.current);

    const card = container.querySelector(".arrival-card");
    const cardWidth = card
      ? card.getBoundingClientRect().width
      : 180;

    const gap = 20;
    const visibleCards = Math.max(
      1,
      Math.floor(container.clientWidth / (cardWidth + gap))
    );

    const distance = (cardWidth + gap) * Math.max(1, visibleCards - 1);

    const halfWidth = container.scrollWidth / 2;
    const currentPosition = container.scrollLeft;

    if (direction > 0 && currentPosition + distance >= halfWidth) {
      container.scrollTo({
        left: 0,
        behavior: "instant",
      });
    } else if (direction < 0 && currentPosition <= 2) {
      container.scrollTo({
        left: halfWidth,
        behavior: "instant",
      });
    }

    container.scrollBy({
      left: distance * direction,
      behavior: "smooth",
    });

    resumeTimeoutRef.current = setTimeout(() => {
      manualScrollRef.current = false;
      setIsPaused(false);
    }, 1200);
  };

  useEffect(() => {
    const container = scrollRef.current;

    if (!container || loading || bookItems.length === 0) {
      return;
    }

    let frameId;

    const animate = (time) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }

      const delta = Math.min(time - lastTimeRef.current, 40);
      lastTimeRef.current = time;

      if (
        !isPaused &&
        !manualScrollRef.current &&
        container.scrollWidth > container.clientWidth
      ) {
        const halfWidth = container.scrollWidth / 2;

        container.scrollLeft += delta * 0.025;

        if (container.scrollLeft >= halfWidth) {
          container.scrollLeft -= halfWidth;
        }
      }

      frameId = requestAnimationFrame(animate);
      animationRef.current = frameId;
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(resumeTimeoutRef.current);
      lastTimeRef.current = null;
    };
  }, [isPaused, loading, books]);

  return (
    <section
      id="gallery"
      aria-labelledby="new-arrivals-heading"
      className={`w-full overflow-hidden border-t px-4 py-12 sm:px-6 md:py-16 lg:px-8 ${
        contrastMode ? "bg-black" : "bg-[#F5F6F8]"
      }`}
      style={{
        fontFamily: "'Noto Sans', sans-serif",
        borderTopColor: contrastMode ? "#FFFF00" : "#D1D5DB",
        borderTopWidth: "1px",
        borderTopStyle: "solid",
      }}
    >
      <div className="mx-auto max-w-[1300px]">

        {/* HEADING AND ARROWS */}

        <div
          className="mb-8 flex items-center justify-between gap-4 border-b pb-5"
          style={{
            borderColor: contrastMode ? "#FFFF00" : "#E5E7EB",
          }}
        >
          <h2
            id="new-arrivals-heading"
            className="text-2xl font-bold sm:text-3xl md:text-[34px]"
            style={{
              color: contrastMode ? "#FFFF00" : primaryDark,
            }}
          >
            New Arrivals
          </h2>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll to previous books"
              className="flex h-10 w-10 items-center justify-center rounded-md border transition-all duration-200 hover:-translate-x-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: contrastMode ? "#FFFF00" : "#D1D5DB",
                color: contrastMode ? "#FFFF00" : primary,
                outlineColor: contrastMode ? "#FFFF00" : primary,
              }}
            >
              <FiChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll to next books"
              className="flex h-10 w-10 items-center justify-center rounded-md border transition-all duration-200 hover:translate-x-0.5 hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              style={{
                borderColor: contrastMode ? "#FFFF00" : "#D1D5DB",
                color: contrastMode ? "#FFFF00" : primary,
                outlineColor: contrastMode ? "#FFFF00" : primary,
              }}
            >
              <FiChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* BOOK CAROUSEL */}

        {loading ? (
          <div
            className="flex gap-5 overflow-hidden"
            aria-busy="true"
            aria-label="Loading new arrivals"
          >
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className={`h-[280px] w-[170px] shrink-0 animate-pulse rounded-lg ${
                  contrastMode ? "bg-gray-900" : "bg-[#E5E7EB]"
                }`}
              />
            ))}
          </div>
        ) : (
          <div
            ref={scrollRef}
            className="new-arrivals-track flex gap-5 overflow-x-auto pb-4"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => {
              if (!manualScrollRef.current) {
                setIsPaused(false);
              }
            }}
            onFocus={() => setIsPaused(true)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) {
                if (!manualScrollRef.current) {
                  setIsPaused(false);
                }
              }
            }}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => {
              if (!manualScrollRef.current) {
                setIsPaused(false);
              }
            }}
            aria-label="New arrival books"
          >
            {carouselBooks.map((item, index) => (
              <a
                key={`${item.id || item.title || index}-${index}`}
                href={item.webUrl || "/gallery"}
                className="arrival-card group w-[155px] shrink-0 rounded-lg bg-white p-2.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[180px] md:w-[195px]"
                aria-label={`View ${item.title || "book"}`}
                tabIndex={index >= bookItems.length ? -1 : 0}
              >
                <div
                  className="relative mb-3 aspect-[3/4] overflow-hidden rounded-md"
                  style={{
                    backgroundColor: contrastMode
                      ? "#000000"
                      : index % 2 === 0
                        ? primary
                        : primaryDark,
                    border: contrastMode
                      ? "1px solid #FFFF00"
                      : "1px solid #E2E8F0",
                  }}
                >
                  {item.imageUrl && !isFallback ? (
                    <div className="book-image h-full w-full">
                      <ImageRenderer
                        imageUrl={item.imageUrl}
                        alt={item.title || "Book cover"}
                      />
                    </div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
                      <FiBookOpen
                        className="h-12 w-12"
                        style={{
                          color: contrastMode ? "#FFFF00" : "#FFFFFF",
                        }}
                      />

                      <span
                        className="text-xs font-bold leading-5"
                        style={{
                          color: contrastMode ? "#FFFF00" : "#FFFFFF",
                        }}
                      >
                        {item.title || "Library Book"}
                      </span>

                      <span
                        className="h-1 w-10 rounded-full"
                        style={{
                          backgroundColor: contrastMode
                            ? "#FFFF00"
                            : secondary,
                        }}
                      />
                    </div>
                  )}

                  {index < bookItems.length && (
                    <span
                      className="absolute left-2 top-2 rounded-sm px-2 py-1 text-[9px] font-bold uppercase tracking-wider"
                      style={{
                        backgroundColor: contrastMode
                          ? "#FFFF00"
                          : secondary,
                        color: contrastMode ? "#000000" : "#FFFFFF",
                      }}
                    >
                      New
                    </span>
                  )}

                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-all duration-300 group-hover:bg-black/20">
                    <span className="flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white text-slate-900 opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                      <FiArrowRight />
                    </span>
                  </div>
                </div>

                <h3
                  className="line-clamp-2 text-sm font-bold leading-5"
                  style={{
                    color: contrastMode ? "#FFFF00" : primaryDark,
                  }}
                >
                  {item.title || "Book Title"}
                </h3>

                <p
                  className={`mt-1 text-xs ${
                    contrastMode ? "text-yellow-100" : "text-slate-500"
                  }`}
                >
                  {item.author || "Library Collection"}
                </p>
              </a>
            ))}
          </div>
        )}

        {/* VIEW ALL */}

        {!loading && (
          <div className="mt-5 flex justify-end">
            <a
              href="/gallery"
              className="group inline-flex items-center gap-2 text-sm font-bold transition-all hover:gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              style={{
                color: contrastMode ? "#FFFF00" : primary,
                outlineColor: contrastMode ? "#FFFF00" : primary,
              }}
            >
              {t.gallery?.viewAll || "View All Books"}
              <FiArrowRight />
            </a>
          </div>
        )}
      </div>

      <style>{`
        .new-arrivals-track {
          scrollbar-width: none;
          -ms-overflow-style: none;
          scroll-behavior: auto;
        }

        .new-arrivals-track::-webkit-scrollbar {
          display: none;
        }

        .book-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 400ms ease;
        }

        .arrival-card:hover .book-image img {
          transform: scale(1.05);
        }

        @media (prefers-reduced-motion: reduce) {
          .arrival-card,
          .arrival-card *,
          .book-image img {
            transition: none !important;
            animation: none !important;
          }

          .arrival-card:hover .book-image img {
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}

export default Gallery1;
