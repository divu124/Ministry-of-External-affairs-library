
import { useState } from "react";
import {
  FiArrowRight,
  FiBell,
  FiCalendar,
  FiFileText,
  FiInfo,
  FiLayers,
  FiExternalLink,
} from "react-icons/fi";

function Announcements({ theme = {}, contrastMode = false }) {
  const [activeTab, setActiveTab] = useState("news");

  const primaryColor =
    theme?.primaryColor || theme?.primary || "#173B67";

  const services = [
    {
      title: "Online Application Services",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.",
      icon: FiLayers,
      link: "#",
    },
    {
      title: "Information & Resources",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.",
      icon: FiInfo,
      link: "#",
    },
    {
      title: "Certificates & Documents",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor.",
      icon: FiFileText,
      link: "#",
    },
  ];

  const announcementData = {
    news: [
      {
        date: "21 Nov 2026",
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        category: "Latest News",
      },
      {
        date: "18 Nov 2026",
        title: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        category: "Update",
      },
      {
        date: "15 Nov 2026",
        title: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
        category: "Announcement",
      },
    ],
    notices: [
      {
        date: "20 Nov 2026",
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
        category: "Important Notice",
      },
      {
        date: "17 Nov 2026",
        title: "Duis aute irure dolor in reprehenderit in voluptate velit.",
        category: "Notice",
      },
      {
        date: "12 Nov 2026",
        title: "Excepteur sint occaecat cupidatat non proident.",
        category: "Information",
      },
    ],
  };

  const currentAnnouncements = announcementData[activeTab];

  return (
    <section
      className={`w-full py-12 ${
        contrastMode ? "bg-black text-white" : "bg-white text-slate-800"
      }`}
    >
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 items-stretch gap-7 px-4 sm:px-6 lg:grid-cols-[minmax(0,2.5fr)_minmax(280px,0.8fr)] lg:gap-7 lg:px-10">

        {/* Online Services */}
        <div className="flex min-w-0 flex-col">
          <div className="mb-5">
            <p
              className="mb-1 text-sm font-semibold uppercase tracking-wider"
              style={{ color: primaryColor }}
            >
              Quick Access
            </p>

            <h2 className="text-2xl font-bold sm:text-3xl">
              Online Services
            </h2>

            <p
              className={`mt-2 text-sm ${
                contrastMode ? "text-gray-300" : "text-slate-500"
              }`}
            >
              Access important online services and information from one place.
            </p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={index}
                  className={`flex min-h-[235px] flex-col rounded-xl border p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md ${
                    contrastMode
                      ? "border-yellow-300 bg-black"
                      : "border-slate-200 bg-white"
                  }`}
                >
                  <div
                    className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg text-xl text-white"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Icon />
                  </div>

                  <h3 className="mb-3 text-base font-bold leading-6">
                    {service.title}
                  </h3>

                  <p
                    className={`mb-5 flex-1 text-sm leading-6 ${
                      contrastMode ? "text-gray-300" : "text-slate-500"
                    }`}
                  >
                    {service.description}
                  </p>

                  <a
                    href={service.link}
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all hover:gap-3"
                    style={{ color: primaryColor }}
                  >
                    Explore Service
                    <FiArrowRight />
                  </a>
                </div>
              );
            })}
          </div>
        </div>

        {/* News & Announcements */}
        <aside
          className={`flex h-full min-w-0 flex-col rounded-xl border p-4 shadow-sm ${
            contrastMode
              ? "border-yellow-300 bg-black"
              : "border-slate-200 bg-white"
          }`}
        >
          {/* Announcement Header */}
          <div className="mb-4 flex items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-lg text-white"
              style={{ backgroundColor: primaryColor }}
            >
              <FiBell />
            </div>

            <div className="min-w-0">
              <h2 className="text-lg font-bold">
                News & Announcements
              </h2>
              <p
                className={`text-xs ${
                  contrastMode ? "text-gray-300" : "text-slate-500"
                }`}
              >
                Latest updates and notices
              </p>
            </div>
          </div>

          {/* Tabs */}
          <div
            className={`mb-2 flex border-b ${
              contrastMode ? "border-gray-600" : "border-slate-200"
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveTab("news")}
              className={`flex-1 border-b-2 px-2 py-2.5 text-xs font-semibold transition-colors ${
                activeTab === "news"
                  ? ""
                  : "border-transparent"
              }`}
              style={
                activeTab === "news"
                  ? {
                      color: primaryColor,
                      borderColor: primaryColor,
                    }
                  : {}
              }
            >
              Latest News
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("notices")}
              className={`flex-1 border-b-2 px-2 py-2.5 text-xs font-semibold transition-colors ${
                activeTab === "notices"
                  ? ""
                  : "border-transparent"
              }`}
              style={
                activeTab === "notices"
                  ? {
                      color: primaryColor,
                      borderColor: primaryColor,
                    }
                  : {}
              }
            >
              Notices
            </button>
          </div>

          {/* Announcement List */}
          <div className="flex-1" id="announcements-list">
            {currentAnnouncements.map((item, index) => (
              <div
                key={`${activeTab}-${index}`}
                className={`border-b py-3 last:border-b-0 ${
                  contrastMode ? "border-gray-700" : "border-slate-100"
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5 text-[11px]">
                  <FiCalendar
                    className="shrink-0"
                    style={{ color: primaryColor }}
                  />
                  <span
                    className={
                      contrastMode ? "text-gray-300" : "text-slate-500"
                    }
                  >
                    {item.date}
                  </span>
                </div>

                <h3 className="text-[13px] font-semibold leading-5">
                  {item.title}
                </h3>

                <span
                  className="mt-1 inline-block text-[10px] font-semibold"
                  style={{ color: primaryColor }}
                >
                  {item.category}
                </span>
              </div>
            ))}
          </div>

          {/* View All */}
          <div
            className={`mt-auto border-t pt-3 ${
              contrastMode ? "border-gray-700" : "border-slate-200"
            }`}
          >
            <a
              href="#announcements-list"
              className="inline-flex items-center gap-2 text-xs font-semibold transition-all hover:gap-3"
              style={{ color: primaryColor }}
            >
              View All Announcements
              <FiExternalLink />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

export default Announcements;
