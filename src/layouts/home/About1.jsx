
import {
  FiArrowRight,
  FiCheckCircle,
  FiShield,
  FiUsers,
  FiMonitor,
  FiGlobe,
} from "react-icons/fi";

function About1({
  theme = {},
  contrastMode = false,
  language = "en",
}) {
  const primary = theme?.primary || "#14532D";
  const primaryDark = theme?.primaryDark || "#123D2A";
  const light = theme?.light || "#ECFDF3";

  const features = [
    {
      number: "01",
      icon: FiUsers,
      title: "Lorem Ipsum",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante.",
    },
    {
      number: "02",
      icon: FiShield,
      title: "Dolor Sit Amet",
      description:
        "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      number: "03",
      icon: FiMonitor,
      title: "Consectetur",
      description:
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    },
    {
      number: "04",
      icon: FiGlobe,
      title: "Adipiscing Elit",
      description:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.",
    },
  ];

  return (
    <section
      id="about"
      aria-labelledby="about1-heading"
      className={`relative overflow-hidden py-16 md:py-20 ${
        contrastMode
          ? "bg-black text-yellow-300"
          : "bg-[#F7F9F7] text-gray-900"
      }`}
    >
      <div className="site-container">
        {/* ABOUT SECTION */}

        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          {/* LEFT CONTENT */}

          <div className="relative z-10">
            <div className="mb-5 flex items-center gap-3">
              <span
                className="h-[3px] w-10 rounded-full"
                style={{
                  backgroundColor: contrastMode ? "#ffff00" : primary,
                }}
              />

              <span
                className="text-xs font-bold uppercase tracking-[0.18em]"
                style={{
                  color: contrastMode ? "#ffff00" : primary,
                }}
              >
                Lorem Ipsum
              </span>
            </div>

            <h2
              id="about1-heading"
              className="max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[42px]"
              style={{
                color: contrastMode ? "#ffff00" : primaryDark,
              }}
            >
              Lorem Ipsum Dolor Sit Amet Consectetur Adipiscing
            </h2>

            <p
              className={`mt-6 max-w-xl text-sm leading-7 md:text-base ${
                contrastMode ? "text-yellow-200" : "text-gray-600"
              }`}
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Sed do eiusmod tempor incididunt ut labore et dolore magna
              aliqua. Ut enim ad minim veniam, quis nostrud exercitation
              ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>

            <p
              className={`mt-4 max-w-xl text-sm leading-7 md:text-base ${
                contrastMode ? "text-yellow-200" : "text-gray-600"
              }`}
            >
              Duis aute irure dolor in reprehenderit in voluptate velit
              esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
              occaecat cupidatat non proident, sunt in culpa qui officia
              deserunt mollit anim id est laborum.
            </p>

            {/* HIGHLIGHTS */}

            {/*
            <div className="mt-7 grid grid-cols-2 gap-4">
              {[
                "Lorem Ipsum Dolor",
                "Consectetur Adipiscing",
                "Sed Do Eiusmod",
                "Ut Enim Ad Minim",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <FiCheckCircle
                    className="mt-1 h-5 w-5 shrink-0"
                    style={{
                      color: contrastMode ? "#ffff00" : primary,
                    }}
                  />
                  <span className="text-sm font-medium">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            */}

            {/* READ MORE */}

            <a
              href="/about"
              className="mt-9 inline-flex items-center gap-3 rounded-md px-6 py-3 text-sm font-semibold transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                backgroundColor: contrastMode ? "#ffff00" : primary,
                color: contrastMode ? "#000000" : "#ffffff",
                "--tw-ring-color": contrastMode ? "#ffff00" : primary,
              }}
            >
              Read More
              <FiArrowRight aria-hidden="true" />
            </a>
          </div>

          {/* RIGHT IMAGE SECTION */}

          <div className="relative">
            <div
              className="group relative overflow-hidden rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl"
              style={{
                backgroundColor: contrastMode ? "#111111" : light,
                border: contrastMode ? "1px solid #ffff00" : "none",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1100&q=85"
                alt="Modern architectural building"
                className={`h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[420px] ${
                  contrastMode ? "opacity-40" : ""
                }`}
                loading="lazy"
              />

              {!contrastMode && (
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              )}

              {/* IMAGE LABEL */}

              <div className="absolute left-5 top-5">
                <span
                  className="rounded-md px-4 py-2 text-xs font-semibold shadow-lg"
                  style={{
                    backgroundColor: contrastMode ? "#ffff00" : "#ffffff",
                    color: contrastMode ? "#000000" : primaryDark,
                  }}
                >
                  LOREM IPSUM DOLOR
                </span>
              </div>

              {/* IMAGE CONTENT */}

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-white/80">
                  CONSECTETUR ADIPISCING
                </p>

                <h3 className="mt-2 max-w-md text-2xl font-bold leading-snug text-white sm:text-3xl">
                  Lorem Ipsum Dolor Sit Amet
                </h3>

                <p className="mt-3 max-w-md text-sm leading-6 text-white/85">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Vivamus suscipit tortor eget felis porttitor volutpat.
                </p>
              </div>
            </div>

            {/* FLOATING INFORMATION CARD */}

            <div
              className="absolute -bottom-6 left-5 right-5 rounded-xl p-4 shadow-xl transition-transform duration-300 hover:-translate-y-1 sm:left-auto sm:right-8 sm:w-[260px]"
              style={{
                backgroundColor: contrastMode ? "#111111" : "#ffffff",
                border: contrastMode
                  ? "1px solid #ffff00"
                  : "1px solid #E5E7EB",
              }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg"
                  style={{
                    backgroundColor: contrastMode ? "#ffff00" : light,
                    color: contrastMode ? "#000000" : primary,
                  }}
                >
                  <FiGlobe className="h-5 w-5" />
                </div>

                <div>
                  <p
                    className="text-sm font-bold"
                    style={{
                      color: contrastMode ? "#ffff00" : primaryDark,
                    }}
                  >
                    Lorem Ipsum
                  </p>

                  <p
                    className={`mt-1 text-xs ${
                      contrastMode ? "text-yellow-200" : "text-gray-500"
                    }`}
                  >
                    Dolor Sit Amet Consectetur
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* FEATURE CARDS */}

        {/*
        <div className="mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group rounded-xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{
                  backgroundColor: contrastMode ? "#111111" : "#ffffff",
                  border: contrastMode
                    ? "1px solid #ffff00"
                    : "1px solid #E5EAE6",
                  borderTop: contrastMode
                    ? "3px solid #ffff00"
                    : `3px solid ${primary}`,
                }}
              >
                <div className="flex items-center justify-between">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-lg"
                    style={{
                      backgroundColor: contrastMode ? "#ffff00" : light,
                      color: contrastMode ? "#000000" : primary,
                    }}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>

                  <span
                    className="text-2xl font-bold"
                    style={{
                      color: contrastMode ? "#ffff00" : "#D1DAD3",
                    }}
                  >
                    {item.number}
                  </span>
                </div>

                <h3
                  className="mt-5 text-base font-bold"
                  style={{
                    color: contrastMode ? "#ffff00" : primaryDark,
                  }}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-3 text-[13px] leading-6 ${
                    contrastMode ? "text-yellow-200" : "text-gray-500"
                  }`}
                >
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
        */}
      </div>
    </section>
  );
}

export default About1;
