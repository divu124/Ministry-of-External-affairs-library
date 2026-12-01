import { useEffect, useState } from "react";
import theme from "../../config/theme";

import Header1 from "./Header1";
import Hero1 from "./Hero1";
import About1 from "./About1";
import Announcement from "./Announcement";
import Gallery1 from "./Gallery1";
import PartnerLogo1 from "./PartnerLogo1";
import Footer1 from "./Footer1";
import RESTClient from "../../services/RESTClient";
import ReadingRoom from "./Readingroom";
import SocialMedia from "./SocialMedia";
import OnlineResources from "./OnlineResources";
import NewsAnnouncementTicker from "./NewsAnnouncementTicker";

const HeaderComponent = Header1;
const FooterComponent = Footer1;

const innerPages = [
  {
    "id": 1793259310223,
    "title": "About Us",
    "titleHindi": "",
    "slug": "about-us",
    "description": "",
    "componentName": "AboutPage1",
    "header": {
      "id": "header-1",
      "type": "header",
      "name": "Header 1",
      "component": "Header1",
      "background": "default"
    },
    "headerComponent": null,
    "footer": {
      "id": "footer-1",
      "name": "Footer 1",
      "component": "Footer1",
      "type": "footer",
      "background": "default"
    },
    "footerComponent": null,
    "pageType": "about"
  }
];

const pages = {
  "about-us": About1,
};

function normalizePath(pathname) {
  return pathname
    .replace(/^\/+|\/+$/g, "")
    .trim()
    .toLowerCase();
}

function HomeLayout() {

  const [fontScale, setFontScale] = useState(() => {
    const savedFontScale = sessionStorage.getItem("accessibilityFontScale");
    return savedFontScale ? Number(savedFontScale) : 1;
  });
  const [logo, setLogo] = useState([]);
  const [news, setNews] = useState([]);

  const fetchLogos = async () => {
    await RESTClient.get("cms/public/logo-list?lang=" + language)
      .then(response => setLogo(response.data))
      .catch(error => console.log("ERROR: ", error));
  }

  const fetchNews = async () => {
    await RESTClient.get("cms/public/news?lang=" + language)
      .then(response => setNews(response.data))
      .catch(error => console.log("ERROR: ", error));
  }

  const [contrastMode, setContrastMode] = useState(() => {
    return sessionStorage.getItem("accessibilityContrast") === "true";
  });

  // SAVE ACCESSIBILITY SETTINGS

  useEffect(() => {
    sessionStorage.setItem(
      "accessibilityFontScale",
      String(fontScale)
    );
  }, [fontScale]);

  useEffect(() => {
    sessionStorage.setItem(
      "accessibilityContrast",
      String(contrastMode)
    );
  }, [contrastMode]);

  const toggleContrastMode = () => {

    setContrastMode((prev) => !prev);
  };

  // FONT SIZE CONTROLS

  const decreaseFontSize = () => {
    setFontScale((prev) =>
      Math.max(0.8, Number((prev - 0.1).toFixed(1)))
    );
  };

  const resetFontSize = () => {
    setFontScale(1);
  };

  const increaseFontSize = () => {
    setFontScale((prev) =>
      Math.min(1.2, Number((prev + 0.1).toFixed(1)))
    );
  };


  // CURRENT PAGE


  const getInitialPage = () => {
    const pathname = normalizePath(window.location.pathname);

    if (!pathname) {
      return null;
    }

    return (
      innerPages.find(
        (page) => normalizePath(page.slug || "") === pathname
      ) || null
    );
  };

  const [activeInnerPage, setActiveInnerPage] = useState(getInitialPage);
  const [language, setLanguage] = useState("en");


  // PAGE NAVIGATION


  const handlePageNavigate = (page) => {
    if (page === null || page === undefined) {
      setActiveInnerPage(null);
      window.history.pushState({}, "", "/");
      window.scrollTo(0, 0);
      return;
    }

    let foundPage = null;

    if (typeof page === "object") {
      foundPage =
        innerPages.find(
          (item) => item.id === page.id || item.slug === page.slug
        ) || page;
    } else {
      const targetSlug = normalizePath(String(page));
      foundPage = innerPages.find(
        (item) =>
          normalizePath(item.slug || "") === targetSlug ||
          normalizePath(item.pageType || "") === targetSlug ||
          String(item.id || "").toLowerCase() === targetSlug
      );
    }

    if (!foundPage) {
      return;
    }

    setActiveInnerPage(foundPage);
    const slug = foundPage.slug || "";
    window.history.pushState({}, "", slug ? `/${slug}` : "/");
    window.scrollTo(0, 0);
  };


  // BROWSER BACK / FORWARD


  useEffect(() => {
    const handlePopState = () => {
      const pathname = normalizePath(window.location.pathname);
      const foundPage =
        innerPages.find(
          (page) => normalizePath(page.slug || "") === pathname
        ) || null;
      setActiveInnerPage(foundPage);
      window.scrollTo(0, 0);
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    fetchLogos();
    fetchNews();
  }, [language])

  // INNER PAGE


  if (activeInnerPage) {
    const InnerComponent = pages[activeInnerPage.slug];

    if (!InnerComponent) {
      return (
        <div
          className={
            contrastMode
              ? "min-h-screen bg-black text-yellow-300"
              : "min-h-screen bg-white"
          }
          style={{
            zoom: fontScale,
            backgroundColor: contrastMode ? "#000000" : undefined,
            color: contrastMode ? "#FFFF00" : undefined,
          }}
        >
          <section className="flex min-h-[400px] items-center justify-center px-6 text-center">
            <div>
              <h1 className="text-xl font-bold">Page not found</h1>
              <p className="mt-2 text-sm text-gray-500">
                The selected page component could not be found.
              </p>
            </div>
          </section>
        </div>
      );
    }

    return (
      <div
        className={
          contrastMode
            ? "min-h-screen bg-black text-yellow-300"
            : "min-h-screen bg-white"
        }
        style={{
          zoom: fontScale,
          backgroundColor: contrastMode ? "#000000" : undefined,
          color: contrastMode ? "#FFFF00" : undefined,
        }}
      >
        {HeaderComponent && (
          <HeaderComponent
            theme={theme}
            innerPages={innerPages}
            onPageNavigate={handlePageNavigate}
            isPreview={true}
            language={language}
            onLanguageChange={setLanguage}
            contrastMode={contrastMode}
            onToggleContrast={toggleContrastMode}
            onDecreaseFontSize={decreaseFontSize}
            onResetFontSize={resetFontSize}
            onIncreaseFontSize={increaseFontSize}
          />
        )}

        <main aria-label={`${activeInnerPage.title} page content`}>
          <InnerComponent
            theme={theme}
            title={activeInnerPage.title}
            innerPages={innerPages}
            onPageNavigate={handlePageNavigate}
            language={language}
            onLanguageChange={setLanguage}
            contrastMode={contrastMode}
          />
        </main>

        {FooterComponent && (
          <FooterComponent
            theme={theme}
            innerPages={innerPages}
            onPageNavigate={handlePageNavigate}
            isPreview={true}
            language={language}
            onLanguageChange={setLanguage}
            contrastMode={contrastMode}
            onToggleContrast={toggleContrastMode}
          />
        )}
      </div>
    );
  }


  // LANDING PAGE


  return (
    <div
      className={
        contrastMode
          ? "min-h-screen bg-black text-yellow-300"
          : "min-h-screen bg-white"
      }
      style={{
        zoom: fontScale,
        backgroundColor: contrastMode ? "#000000" : undefined,
        color: contrastMode ? "#FFFF00" : undefined,
      }}
    >
      <Header1
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />
      <Hero1
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
        banners={[]}
      />
      <NewsAnnouncementTicker items={news}/>
      <About1
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />

      <ReadingRoom
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}

        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}


        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />

      <Announcement
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}

        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}

        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />
     
<OnlineResources
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize} 

        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />  

      <Gallery1
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />
      
      <SocialMedia
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />

      <PartnerLogo1
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
        logos={logo}
      />
      <Footer1
        theme={theme}
        innerPages={innerPages}
        onPageNavigate={handlePageNavigate}
        contrastMode={contrastMode}
        onToggleContrast={toggleContrastMode}
        onDecreaseFontSize={decreaseFontSize}
        onResetFontSize={resetFontSize}
        onIncreaseFontSize={increaseFontSize}
        language={language}
        onLanguageChange={setLanguage}
      />
    </div>
  );
}

export default HomeLayout;
