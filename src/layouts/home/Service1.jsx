import {
  FiArrowRight,
  FiFileText,
  FiGrid,
  FiAward,
  FiShield,
} from "react-icons/fi";
import translationsData from "../../data/translations";

function Service1({
  theme,
  contrastMode = false,
  language = "en",
}) {
  const t = translationsData?.[language] || translationsData?.en || {};

  const primary =
    theme?.primary || "#006B3F";

  const primaryDark =
    theme?.primaryDark || "#004D2C";

  const primaryLight =
    theme?.primaryLight || "#EAF5EF";

  const secondary =
    theme?.secondary || "#F4A000";

  const light =
    theme?.light || "#F7F8F6";

  const border =
    theme?.border || "#D9DEE3";

  const text =
    theme?.text || "#1F2937";

  /* =========================
     CONTRAST COLORS
  ========================= */

  const backgroundColor = contrastMode
    ? "#000000"
    : "#FFFFFF";

  const headingColor = contrastMode
    ? "#FFFF00"
    : primaryDark;

  const textColor = contrastMode
    ? "#FFFF00"
    : text;

  const accentColor = contrastMode
    ? "#FFFF00"
    : secondary;

  const borderColor = contrastMode
    ? "#FFFF00"
    : border;

  const cardBackground = contrastMode
    ? "#000000"
    : "#FFFFFF";

  const iconBackground = contrastMode
    ? "#000000"
    : primaryLight;

  const iconColor = contrastMode
    ? "#FFFF00"
    : "#FFFFFF";

  const stripBackground = contrastMode
    ? "#000000"
    : light;

  const services = [
    {
      title: t.service?.items?.[0]?.title || "Citizen Services",
      description:
        t.service?.items?.[0]?.description ||
        "Access essential government services and citizen facilities through a single portal.",
      icon: FiGrid,
    },
    {
      title: t.service?.items?.[1]?.title || "Online Applications",
      description:
        t.service?.items?.[1]?.description ||
        "Apply for government services online and track the status of your applications.",
      icon: FiFileText,
    },
    {
      title: t.service?.items?.[2]?.title || "Certificates",
      description:
        t.service?.items?.[2]?.description ||
        "Apply for and access important certificates and related government documents.",
      icon: FiAward,
    },
    {
      title: t.service?.items?.[3]?.title || "Government Schemes",
      description:
        t.service?.items?.[3]?.description ||
        "Find information about welfare schemes, eligibility and available citizen benefits.",
      icon: FiShield,
    },
  ];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      aria-describedby="services-description"
      className="relative overflow-hidden px-5 py-12 sm:px-8 sm:py-14 lg:px-10 lg:py-16"
      style={{
        backgroundColor,
      }}
    >
      {/* THEME TEXTURE BACKGROUND */}

      {!contrastMode && (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `
                radial-gradient(
                  circle at 10% 15%,
                  ${primary}14 0,
                  ${primary}08 18%,
                  transparent 38%
                ),
                radial-gradient(
                  circle at 90% 85%,
                  ${secondary}12 0,
                  ${secondary}06 20%,
                  transparent 40%
                ),
                radial-gradient(
                  circle,
                  ${primary}18 0.7px,
                  transparent 0.8px
                )
              `,
              backgroundSize:
                "100% 100%, 100% 100%, 26px 26px",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.5]"
            style={{
              backgroundImage: `
                linear-gradient(
                  135deg,
                  transparent 0%,
                  ${primary}06 25%,
                  transparent 50%,
                  ${secondary}05 75%,
                  transparent 100%
                )
              `,
              backgroundSize:
                "220px 220px",
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full blur-3xl"
            style={{
              backgroundColor: primary,
              opacity: 0.045,
            }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full blur-3xl"
            style={{
              backgroundColor: secondary,
              opacity: 0.035,
            }}
          />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* SECTION HEADER */}

        <div
          className="flex flex-col gap-3 border-b pb-6 sm:flex-row sm:items-end sm:justify-between"
          style={{
            borderColor,
          }}
        >
          <div className="max-w-2xl">

            <p
              className="text-[10px] font-semibold leading-5"
              style={{
                color: accentColor,
              }}
            >
              {t.service?.eyebrow || "Citizen Services"}
            </p>

            <h2
              id="services-heading"
              className="mt-1 text-[13px] font-semibold leading-[1.25] sm:text-[15px]"
              style={{
                color: headingColor,
              }}
            >
              {t.service?.title || "Government Services"}
            </h2>

            <p
              id="services-description"
              className="mt-2 max-w-xl text-[10px] leading-[1.5] sm:text-base"
              style={{
                color: textColor,
              }}
            >
              {t.service?.description || "Explore online services and information provided by the government for citizens."}
            </p>

          </div>

          <button
            type="button"
            aria-label="View all government services"
            className="flex w-fit items-center gap-2 rounded-md px-4 py-2.5 text-[12px] font-semibold shadow-sm transition-all duration-200 hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              backgroundColor: contrastMode
                ? "#FFFF00"
                : primary,

              color: contrastMode
                ? "#000000"
                : "#FFFFFF",

              border: contrastMode
                ? "1px solid #FFFF00"
                : "none",
            }}
          >
            {t.service?.viewAll || "View All Services"}

            <FiArrowRight
              className="h-4 w-4"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* SERVICE CARDS */}

        <div
          className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Government services"
        >
          {services.map((service) => {
            const Icon = service.icon;

            const serviceId = service.title
              .toLowerCase()
              .replace(/\s+/g, "-");

            return (
              <article
                key={service.title}
                role="listitem"
                aria-labelledby={`service-${serviceId}-title`}
                className="group rounded-lg p-5 transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: cardBackground,
                  border: `1px solid ${borderColor}`,
                  boxShadow: contrastMode
                    ? "none"
                    : `0 2px 8px ${primary}0D`,
                }}
              >
                {/* ICON */}

                <div
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-md"
                  style={{
                    backgroundColor: iconBackground,
                    color: iconColor,
                    border: contrastMode
                      ? "1px solid #FFFF00"
                      : "none",
                  }}
                >
                  <Icon
                    className="h-5 w-5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                {/* TITLE */}

                <h3
                  id={`service-${serviceId}-title`}
                  className="mt-4 text-[13px] font-semibold leading-[1.35]"
                  style={{
                    color: headingColor,
                  }}
                >
                  {service.title}
                </h3>

                {/* DESCRIPTION */}

                <p
                  id={`service-${serviceId}-description`}
                  className="mt-2 text-[10px] leading-[1.5] sm:text-[12px]"
                  style={{
                    color: textColor,
                  }}
                >
                  {service.description}
                </p>

                {/* ACTION */}

                <button
                  type="button"
                  aria-label={`View details for ${service.title}`}
                  aria-describedby={`service-${serviceId}-description`}
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold transition-all duration-200 group-hover:gap-2.5 focus:outline-none focus-visible:underline"
                  style={{
                    color: accentColor,
                  }}
                >
                  {t.service?.viewDetails || "View Details"}

                  <FiArrowRight
                    className="h-4 w-4"
                    aria-hidden="true"
                  />
                </button>
              </article>
            );
          })}
        </div>

        {/* INFORMATION STRIP */}

        <div
          className="mt-6 flex flex-col gap-3 rounded-lg px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
          style={{
            backgroundColor: stripBackground,
            border: `1px solid ${borderColor}`,
          }}
        >
          <div>

            <p
              id="service-search-heading"
              className="text-[12px] font-semibold leading-[1.4]"
              style={{
                color: headingColor,
              }}
            >
              {t.service?.searchHeading || "Looking for a specific service?"}
            </p>

            <p
              id="service-search-description"
              className="mt-1 text-[10px] leading-[1.5] sm:text-[12px]"
              style={{
                color: textColor,
              }}
            >
              {t.service?.searchDescription || "Search government services and find the information you need."}
            </p>

          </div>

          <button
            type="button"
            aria-label="Search government services"
            aria-describedby="service-search-description"
            className="w-fit rounded-md border px-4 py-2 text-[12px] font-semibold transition-colors duration-200 hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
            style={{
              backgroundColor: contrastMode
                ? "#000000"
                : "transparent",

              borderColor: accentColor,

              color: contrastMode
                ? "#FFFF00"
                : primaryDark,
            }}
          >
            {t.service?.searchButton || "Search Services"}
          </button>

        </div>
      </div>
    </section>
  );
}

export default Service1;