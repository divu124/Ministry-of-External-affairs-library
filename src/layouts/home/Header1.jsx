
import {
  FiMenu,
  FiX,
  FiSearch,
  FiGlobe,
  FiChevronDown,
  FiChevronRight,
  FiMonitor,
  FiLogIn,
} from "react-icons/fi";

import { useEffect, useState } from "react";
import translations from "../../data/translations";
import RESTClient from "../../services/RESTClient";
import Login from "../../Auth/Login";

function Header1({
  theme = {},
  innerPages = [],
  onPageNavigate,
  isPreview = false,
  language = "en",
  onLanguageChange,
  contrastMode = false,
  onToggleContrast,
  onDecreaseFontSize,
  onResetFontSize,
  onIncreaseFontSize,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [menus, setMenus] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [showLoginModal, setShowLoginModal] = useState(false);
  const t = translations[language] || translations.en;

  const primary = theme?.primary || "#17365D";
  const primaryDark = theme?.primaryDark || "#10294B";
  const secondary = theme?.secondary || "#B86A13";
  const text = theme?.text || "#24354A";

  const colors = contrastMode
    ? {
      background: "#000000",
      text: "#FFFF00",
      border: "#FFFF00",
      accent: "#FFFF00",
    }
    : {
      background: "#FFFFFF",
      text,
      border: "#E5EAF0",
      accent: secondary,
    };

  // Fetch navigation menus from CMS
  useEffect(() => {
    RESTClient.get("/cms/public/menus?lang=" + language)
      .then((response) => {
        const data = response.data;
        setMenus(data || []);
      })
      .catch((error) => console.log("ERROR: ", error));
  }, [language]);

  const handleHome = (event) => {
    if (isPreview && onPageNavigate) {
      event.preventDefault();
      onPageNavigate(null);
      setMenuOpen(false);
    }
  };

  const handlePageClick = (event, page) => {
    if (isPreview && onPageNavigate) {
      event.preventDefault();
      onPageNavigate(page);
      setMenuOpen(false);
    }
  };

  const handleLanguageChange = (selectedLanguage) => {
    onLanguageChange?.(selectedLanguage);
    setLanguageOpen(false);
    setMenuOpen(false);
  };

  const handleSkipToMain = (event) => {
    event.preventDefault();

    const mainSection =
      document.getElementById("main-content") ||
      document.getElementById("about");

    if (mainSection) {
      mainSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  const handleSearch = (event) => {
    event.preventDefault();

    if (!searchValue.trim()) return;

    console.log("Search:", searchValue);
  };

  const HeaderMenuItem = ({ menu, level = 0 }) => {
    const hasChildren = menu.children?.length > 0;

    const getMenuUrl = (item) =>
      item.documentUrl || item.webUrl || item.primaryLink || "#";

    return (
      <div className="relative group">
        <a
          href={getMenuUrl(menu)}
          {...(menu.documentUrl ? { download: true } : {})}
          target={menu.webUrl ? "_blank" : undefined}
          rel={menu.webUrl ? "noopener noreferrer" : undefined}
          className={`
            flex items-center justify-between gap-2
            px-4 py-[15px]
            text-[13px] font-semibold tracking-[0.1px]
            transition-all duration-200
            focus:outline-none focus-visible:ring-2
            focus-visible:ring-inset
            ${contrastMode
              ? "text-yellow-300 hover:bg-yellow-300 hover:text-black focus-visible:ring-yellow-300"
              : "text-white hover:bg-white/10 hover:text-white focus-visible:ring-white"
            }
          `}
          aria-haspopup={hasChildren ? "true" : undefined}
        >
          <span className="flex items-center gap-1.5 whitespace-nowrap">
            {menu.title}

            {menu.documentUrl && menu.fileType && (
              <span className="text-[9px] opacity-80">
                ({menu.fileType.split("/").pop()?.toUpperCase()})
              </span>
            )}
          </span>

          {hasChildren &&
            (level === 0 ? (
              <FiChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            ) : (
              <FiChevronRight className="h-3.5 w-3.5" />
            ))}
        </a>

        {hasChildren && (
          <div
            className={`
              absolute z-[1100] hidden
              min-w-[245px]
              overflow-visible
              rounded-b-lg
              border shadow-xl
              group-hover:block
              group-focus-within:block
              ${level === 0 ? "left-0 top-full" : "left-full top-0"}
              ${contrastMode
                ? "border-yellow-300 bg-black"
                : "border-gray-100 bg-white"
              }
            `}
          >
            {menu.children.map((child) => (
              <HeaderMenuItem
                key={child.id}
                menu={child}
                level={level + 1}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <header
      className="sticky top-0 z-[1000] w-full"
      aria-label="Government portal header"
      style={{
        fontFamily: "'Noto Sans', sans-serif",
        color: colors.text,
        backgroundColor: colors.background,
      }}
    >
      {/* TOP UTILITY BAR */}

      <div
        style={{
          backgroundColor: contrastMode ? "#000000" : primaryDark,
          color: contrastMode ? "#FFFF00" : "#FFFFFF",
        }}
        className={`border-b ${contrastMode ? "border-yellow-300" : "border-white/10"
          }`}
      >
        <div className="mx-auto flex min-h-[34px] max-w-[1400px] flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-1.5 lg:px-8">
          {/* GOVERNMENT IDENTITY */}

          <div className="flex items-center gap-2 text-[10px] font-medium tracking-wide sm:text-[11px]">
            <span className="font-bold">
              {t.header.government ||
                "भारत सरकार | Government of India"}
            </span>

            <span className="hidden text-white/40 sm:inline">|</span>

            <span className="hidden text-white/80 sm:inline">
              {t.header.MinistryofExternalAffairs ||
                "Ministry of External Affairs"}
            </span>
          </div>

          {/* ACCESSIBILITY TOOLS */}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] sm:text-[11px]">
            <a
              href="#main-content"
              onClick={handleSkipToMain}
              className="transition hover:underline focus-visible:outline focus-visible:outline-2"
            >
              Skip to Main Content
            </a>

            <span className="hidden opacity-40 sm:inline">|</span>

            <a
              href="#main-content"
              className="hidden transition hover:underline sm:inline"
            >
              Screen Reader Access
            </a>

            <span className="hidden opacity-40 sm:inline">|</span>

            {/* FONT SIZE CONTROLS */}

            <div
              className="flex items-center gap-2"
              aria-label="Font size controls"
            >
              <button
                type="button"
                onClick={onDecreaseFontSize}
                aria-label="Decrease font size"
                className="font-semibold transition hover:underline"
              >
                A-
              </button>

              <button
                type="button"
                onClick={onResetFontSize}
                aria-label="Reset font size"
                className="font-bold transition hover:underline"
              >
                A
              </button>

              <button
                type="button"
                onClick={onIncreaseFontSize}
                aria-label="Increase font size"
                className="font-semibold transition hover:underline"
              >
                A+
              </button>
            </div>

            <span className="hidden opacity-40 sm:inline">|</span>

            {/* CONTRAST BUTTON */}

            <button
              type="button"
              onClick={onToggleContrast}
              aria-pressed={contrastMode}
              className={`
                rounded-sm border px-2 py-1
                font-bold transition-all
                ${contrastMode
                  ? "border-yellow-300 bg-yellow-300 text-black"
                  : "border-white/40 text-white hover:bg-white hover:text-[#17365D]"
                }
              `}
            >
              {contrastMode ? "Normal" : "Contrast"}
            </button>

            <span className="hidden opacity-40 sm:inline">|</span>

            {/* LANGUAGE BUTTON */}

            <div className="relative">
              <button
                type="button"
                onClick={() => setLanguageOpen((prev) => !prev)}
                aria-expanded={languageOpen}
                aria-haspopup="true"
                aria-label="Select language"
                className={`
                  flex items-center gap-2 rounded-md
                  border px-3 py-1.5
                  text-[11px] font-bold
                  transition-all duration-200
                  ${contrastMode
                    ? "border-yellow-300 bg-black text-yellow-300 hover:bg-yellow-300 hover:text-black"
                    : "border-white/40 bg-white/10 text-white hover:bg-white hover:text-[#17365D]"
                  }
                `}
              >
                <FiGlobe className="h-3.5 w-3.5" />

                {language === "hi" ? "हिन्दी" : "English"}

                <FiChevronDown
                  className={`h-3 w-3 transition-transform ${languageOpen ? "rotate-180" : ""
                    }`}
                />
              </button>

              {languageOpen && (
                <div
                  className={`
                    absolute right-0 top-full z-[1200]
                    mt-2 w-36 overflow-hidden
                    rounded-md border shadow-xl
                    ${contrastMode
                      ? "border-yellow-300 bg-black"
                      : "border-gray-200 bg-white"
                    }
                  `}
                >
                  <button
                    type="button"
                    onClick={() => handleLanguageChange("en")}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-xs transition ${contrastMode
                      ? "text-yellow-300 hover:bg-yellow-300 hover:text-black"
                      : "text-gray-700 hover:bg-gray-100 hover:text-[#17365D]"
                      }`}
                  >
                    English
                    {language === "en" && <span>✓</span>}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleLanguageChange("hi")}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left text-xs transition ${contrastMode
                      ? "text-yellow-300 hover:bg-yellow-300 hover:text-black"
                      : "text-gray-700 hover:bg-gray-100 hover:text-[#17365D]"
                      }`}
                  >
                    हिन्दी
                    {language === "hi" && <span>✓</span>}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* BRANDING SECTION */}

      <div
        className={`border-b ${contrastMode
          ? "border-yellow-300 bg-black"
          : "border-gray-200 bg-white"
          }`}
      >
        <div className="mx-auto flex min-h-[91px] max-w-[1400px] items-center justify-between gap-5 px-4 py-3 lg:px-8">
          {/* STATIC LOGO AND MINISTRY NAME */}

          <a
            href="/"
            onClick={handleHome}
            aria-label="Government portal home"
            className="flex min-w-0 items-center gap-3 rounded-sm focus-visible:outline focus-visible:outline-2"
            style={{
              outlineColor: contrastMode ? "#FFFF00" : primary,
            }}
          >
            {/* STATIC LOGO FROM PUBLIC FOLDER */}

            <div className="flex h-[66px] w-[58px] shrink-0 items-center justify-center sm:h-[72px] sm:w-[66px]">
              <img
                src="/logo.jpg"
                alt="National Emblem of India"
                className="h-full w-full object-contain"
              />
            </div>

            {/* MINISTRY NAME */}

            <div
              className={`min-w-0 border-l-2 pl-3 sm:pl-4 ${contrastMode
                ? "border-yellow-300"
                : "border-gray-200"
                }`}
            >
              <p
                className="mb-1 text-[10px] font-bold uppercase tracking-[1.1px] sm:text-[11px]"
                style={{
                  color: contrastMode ? "#FFFF00" : primary,
                }}
              >
                {t.header.MinistryofExternalAffairsLibrary?.toUpperCase() ||
                  "MINISTRY OF EXTERNAL AFFAIRS LIBRARY"}
              </p>

              <h1
                className="text-[15px] font-bold leading-snug sm:text-[19px] sm:tracking-[0.1px]"
                style={{
                  color: contrastMode ? "#FFFF00" : primaryDark,
                }}
              >
                {t.header.विदेशमंत्रालयपुस्तकालय ||
                  "विदेश मंत्रालय पुस्तकालय"}
              </h1>

              <p
                className={`mt-1 text-[10px] font-medium tracking-wide sm:text-[11px] ${contrastMode
                  ? "text-yellow-300"
                  : "text-gray-500"
                  }`}
              >
                Government of India
              </p>
            </div>
          </a>

          {/* DESKTOP SEARCH BAR + LOGIN BUTTON */}

          <div className="hidden md:flex items-center gap-3">

            <form
              onSubmit={handleSearch}
              role="search"
              className={`
                flex h-[42px] w-full max-w-[380px]
                items-center overflow-hidden
                rounded-md border
                transition-all duration-200
                focus-within:ring-2
                ${contrastMode
                  ? "border-yellow-300 bg-black focus-within:ring-yellow-300"
                  : "border-gray-300 bg-white shadow-sm focus-within:border-[#17365D] focus-within:ring-[#17365D]/10"
                }
              `}
            >
              <FiSearch
                className={`ml-3 h-[17px] w-[17px] shrink-0 ${contrastMode ? "text-yellow-300" : "text-gray-500"
                  }`}
              />

              <input
                type="search"
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search pages, documents and PDFs"
                aria-label="Search the portal"
                className={`
                  h-full min-w-0 flex-1
                  bg-transparent px-3
                  text-[12px] outline-none
                  ${contrastMode
                    ? "text-yellow-300 placeholder:text-yellow-300/60"
                    : "text-gray-700 placeholder:text-gray-400"
                  }
                `}
              />

              <button
                type="submit"
                className="h-full shrink-0 px-5 text-[11px] font-bold text-white transition hover:opacity-90"
                style={{
                  backgroundColor: contrastMode ? "#FFFF00" : primary,
                  color: contrastMode ? "#000000" : "#FFFFFF",
                }}
              >
                Search
              </button>
            </form>

            {/* LOGIN BUTTON */}

            <button
              type="button"
              onClick={() => setShowLoginModal(true)}
              className={`
    flex h-[42px] shrink-0 items-center gap-2
    rounded-md px-4
    text-[12px] font-bold whitespace-nowrap
    transition-all duration-200
    ${contrastMode
                  ? "border border-yellow-300 bg-black text-yellow-300 hover:bg-yellow-300 hover:text-black"
                  : "bg-[#17365D] text-white hover:bg-[#10294B]"
                }
  `}
            >
              <FiLogIn size={16} />
              Login
            </button>

          </div>
        </div>

        {/* MOBILE SEARCH */}

        <div className="px-4 pb-3 md:hidden">
          <form
            onSubmit={handleSearch}
            role="search"
            className={`flex h-[40px] overflow-hidden rounded-md border ${contrastMode
              ? "border-yellow-300 bg-black"
              : "border-gray-300 bg-white"
              }`}
          >
            <FiSearch
              className={`ml-3 mt-auto mb-auto h-4 w-4 shrink-0 ${contrastMode ? "text-yellow-300" : "text-gray-500"
                }`}
            />

            <input
              type="search"
              value={searchValue}
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Search pages, documents and PDFs"
              aria-label="Search the portal"
              className={`min-w-0 flex-1 bg-transparent px-2 text-xs outline-none ${contrastMode
                ? "text-yellow-300 placeholder:text-yellow-300/60"
                : "text-gray-700 placeholder:text-gray-400"
                }`}
            />

            <button
              type="submit"
              className="px-4 text-[11px] font-bold text-white"
              style={{
                backgroundColor: contrastMode ? "#FFFF00" : primary,
                color: contrastMode ? "#000000" : "#FFFFFF",
              }}
            >
              Search
            </button>
          </form>
        </div>
      </div>

      {/* MAIN NAVIGATION */}

      <div
        style={{
          backgroundColor: contrastMode ? "#000000" : primary,
        }}
        className={`relative ${contrastMode
          ? "border-b border-yellow-300"
          : "border-b border-black/10 shadow-sm"
          }`}
      >
        <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
          {/* MOBILE NAVIGATION HEADER */}

          <div className="flex items-center justify-between py-2.5 md:hidden">
            <span
              className={`text-[11px] font-bold uppercase tracking-[1.2px] ${contrastMode ? "text-yellow-300" : "text-white"
                }`}
            >
              Main Navigation
            </span>

            <button
              type="button"
              aria-label={
                menuOpen
                  ? "Close navigation menu"
                  : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="main-navigation"
              onClick={() => setMenuOpen((prev) => !prev)}
              className={`
                flex items-center gap-2 rounded-md
                border px-3 py-2
                transition
                ${contrastMode
                  ? "border-yellow-300 text-yellow-300 hover:bg-yellow-300 hover:text-black"
                  : "border-white/30 text-white hover:bg-white/10"
                }
              `}
            >
              <span className="text-[11px] font-semibold">
                {menuOpen ? "Close Menu" : "Menu"}
              </span>

              {menuOpen ? (
                <FiX className="h-4 w-4" />
              ) : (
                <FiMenu className="h-4 w-4" />
              )}
            </button>
          </div>

          {/* NAVIGATION LINKS */}

          <nav
            id="main-navigation"
            aria-label="Main navigation"
            className={`${menuOpen ? "block" : "hidden"} md:block`}
          >
            <div className="flex flex-col md:flex-row md:items-center">
              {menus?.Header?.length > 0 &&
                menus.Header.map((menu) => (
                  <HeaderMenuItem
                    key={menu.id}
                    menu={menu}
                  />
                ))}
            </div>
          </nav>
        </div>
      </div>

      {/* RESPONSIVE STYLES */}

      <style>{`
        @media (min-width: 768px) {
          #main-navigation > div > .group {
            border-right: 1px solid rgba(255,255,255,0.12);
          }

          #main-navigation > div > .group:first-child {
            border-left: 1px solid rgba(255,255,255,0.12);
          }

          #main-navigation .group > div a {
            color: ${contrastMode ? "#FFFF00" : "#26364A"};
            border-bottom: 1px solid ${contrastMode ? "#FFFF00" : "#EEF1F5"
        };
          }

          #main-navigation .group > div a:hover {
            background: ${contrastMode ? "#FFFF00" : "#F0F4F9"};
            color: ${contrastMode ? "#000000" : primary};
          }
        }

        @media (max-width: 767px) {
          #main-navigation > div > .group {
            border-top: 1px solid ${contrastMode ? "#FFFF00" : "rgba(255,255,255,0.15)"
        };
          }

          #main-navigation > div > .group > div {
            position: static;
            width: 100%;
            min-width: 0;
            border-radius: 0;
            box-shadow: none;
          }

          #main-navigation > div > .group > div a {
            padding-left: 28px;
          }

          #main-navigation > div > .group > div > .group > div {
            padding-left: 12px;
          }
        }
      `}</style>

      {showLoginModal && (
        <div
          className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/70 p-3 sm:p-5"
          onClick={() => setShowLoginModal(false)}
        >
          <div
            className="relative max-h-[95vh] w-full max-w-5xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowLoginModal(false)}
              className="sticky top-3 z-50 float-right mr-3 -mb-10 rounded-full bg-white p-2 text-gray-600 shadow-md hover:bg-gray-100"
              aria-label="Close login"
            >
              <FiX size={22} />
            </button>

            <Login />
          </div>
        </div>
      )}
    </header>
  );
}

export default Header1;
