
import { useEffect, useState } from "react";
import translationsData from "../../data/translations";
import RESTClient from "../../services/RESTClient";
import { ImageRenderer } from "../../utils/ImageRenderer";

function Hero1({
  theme = {},
  contrastMode = false,
  language = "en",
}) {
  const [banners, setBanners] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    RESTClient.get("/cms/public/banners?lang=" + language)
      .then((response) => {
        setBanners(response.data || []);
      })
      .catch((error) => console.error("ERROR: ", error));
  }, [language]);

  useEffect(() => {
    if (banners.length <= 1) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [banners.length]);

  const t = translationsData?.[language] || translationsData?.en || {};
  const banner = t.banner || {};

  const primary = theme?.primary || "#198754";
  const primaryDark = theme?.primaryDark || "#12633E";
  const secondary = theme?.secondary || "#F28C28";

  const defaultImages = [
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1800&q=85",
    "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=85",
    "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
  ];

  const slideImages = banners.length > 0
    ? banners
    : defaultImages;

  const activeImage = slideImages[currentSlide];

  return (
    <section
      className="relative overflow-hidden"
      aria-label={banner.ariaLabel || "Government digital services overview"}
      style={{
        fontFamily: "'Noto Sans', sans-serif",
        backgroundColor: contrastMode ? "#000000" : "#FFFFFF",
      }}
    >
      {/* HERO IMAGE SLIDER */}

      <div className="relative grid w-full overflow-hidden">



        {slideImages.map((slide, index) => {
          const imageUrl =
            typeof slide === "string"
              ? slide
              : slide.imageUrl || slide.image || slide.bannerImage;

          const isActive = currentSlide === index;

          return (
            <div
              key={index}
              className={`w-full transition-opacity duration-700 ${isActive
                  ? "relative opacity-100"
                  : "absolute inset-0 opacity-0 pointer-events-none"
                }`}
              style={{
                pointerEvents: isActive ? "auto" : "none",
              }}
            >
              <ImageRenderer
                imageUrl={imageUrl}
                alt="Government building"
              />
            </div>
          );
        })}


        {/* CONTENT

        <div className="relative mx-auto flex h-full w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
          <div
            className="max-w-[680px]"
            style={{
              color: contrastMode ? "#FFFF00" : "#FFFFFF",
            }}
          >

            <p
              className="mb-2 text-[12px] font-semibold leading-[1.4] tracking-wide sm:text-[14px]"
              style={{
                color: contrastMode
                  ? "#FFFF00"
                  : "rgba(255,255,255,0.90)",
              }}
            >
              {banner.eyebrow || "Government Digital Services"}
            </p>

            <h1
              className="text-[18px] font-medium leading-[1.35] sm:text-[22px] lg:text-[26px]"
              style={{
                color: contrastMode ? "#FFFF00" : "#FFFFFF",
              }}
            >
              {banner.title || "Citizen Services & Information"}
            </h1>

            <p
              className="mt-3 max-w-[600px] text-[14px] font-normal leading-[1.5] sm:text-[16px]"
              style={{
                color: contrastMode
                  ? "#FFFF00"
                  : "rgba(255,255,255,0.95)",
              }}
            >
              {banner.description || "Access government services, information, notifications and digital facilities from one official government portal."}
            </p>

            <button
              type="button"
              aria-label={banner.button || "Explore services"}
              className="mt-5 inline-flex min-h-[44px] items-center justify-center rounded-sm px-5 py-2.5 text-[14px] font-semibold transition-all duration-150 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                backgroundColor: contrastMode
                  ? "#FFFF00"
                  : secondary,

                color: contrastMode
                  ? "#000000"
                  : "#FFFFFF",

                border: contrastMode
                  ? "1px solid #FFFF00"
                  : "none",
              }}
            >
              {banner.button || "Explore Services"}
            </button>

          </div>
        </div> */}

        {/* SLIDER DOTS */}

        {slideImages.length > 1 && (
          <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
            {slideImages.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={currentSlide === index}
                className="h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: currentSlide === index ? "26px" : "10px",
                  backgroundColor: contrastMode
                    ? "#FFFF00"
                    : "#FFFFFF",
                }}
              />
            ))}
          </div>
        )}

      </div>

      {/* PRIMARY ACCENT */}

      <div
        className="h-[4px]"
        style={{
          backgroundColor: contrastMode ? "#FFFF00" : primary,
        }}
      />
    </section>
  );
}

export default Hero1;
