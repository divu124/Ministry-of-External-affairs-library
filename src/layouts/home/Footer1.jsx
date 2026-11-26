
import {
  FaXTwitter,
  FaYoutube,
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

function Footer1({
  theme = {},
  contrastMode = false,
}) {
  const usefulLinks = [
    { label: "Archives", href: "/archives" },
    { label: "Website Policies", href: "/website-policies" },
    { label: "Related Links", href: "/related-links" },
    { label: "Sitemap", href: "/sitemap" },
    { label: "Help", href: "/help" },
    { label: "Contact Us", href: "/contact-us" },
  ];

  const socialLinks = [
    { icon: FaXTwitter, href: "#", label: "X" },
    { icon: FaYoutube, href: "#", label: "YouTube" },
    { icon: FaFacebookF, href: "#", label: "Facebook" },
    { icon: FaInstagram, href: "#", label: "Instagram" },
  ];

  return (
    <footer
      className={`w-full border-t ${
        contrastMode
          ? "border-yellow-400 bg-black text-yellow-300"
          : "border-[#D1D5DB] bg-[#06264B] text-white"
      }`}
      style={{
        fontFamily: "'Noto Sans', sans-serif",
      }}
    >
      <div className="site-container py-9 md:py-11">

        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:gap-14">

          {/* USEFUL LINKS */}
          <div className="flex-1">
            <div className="mb-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.12em]">
                Useful Links
              </h3>
              <div className="mt-3 h-[3px] w-12 rounded-full bg-[#D6A84F]" />
            </div>

            <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 lg:max-w-[700px]">
              {usefulLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className={`group flex w-fit items-center gap-2 text-sm transition-all duration-300 hover:translate-x-1 ${
                    contrastMode
                      ? "text-yellow-300 hover:text-white"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D6A84F] transition-transform duration-300 group-hover:scale-125" />
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col lg:min-w-[300px] lg:items-end">

            <div className="mb-5">
              <h3 className="text-sm font-bold uppercase tracking-[0.12em]">
                Subscribe For Updates
              </h3>
              <div className="mt-3 h-[3px] w-12 rounded-full bg-[#D6A84F] lg:ml-auto" />
            </div>

            {/* SOCIAL MEDIA */}
            <div className="mb-6 flex items-center gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 hover:-translate-y-1 ${
                    contrastMode
                      ? "border-yellow-400 text-yellow-300 hover:bg-yellow-300 hover:text-black"
                      : "border-white/20 bg-white/10 text-white hover:border-[#D6A84F] hover:bg-[#D6A84F] hover:text-[#06264B]"
                  }`}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

            {/* GOVERNMENT PORTAL LOGOS */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <a
                href="https://www.mygov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center justify-center rounded-md bg-white px-3 shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="text-[19px] font-extrabold leading-5">
                  <span className="text-green-500">my</span>
                  <span className="text-pink-500">G</span>
                  <span className="text-orange-500">O</span>
                  <span className="text-teal-500">V</span>
                </span>
              </a>

              <a
                href="https://www.india.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 flex-col items-center justify-center rounded-md bg-white px-3 text-[#092B70] shadow-sm transition-transform duration-300 hover:-translate-y-1"
              >
                <span className="text-[18px] font-extrabold leading-5">
                  india.gov.in
                </span>
                <span className="text-[7px] font-semibold">
                  National Portal of India
                </span>
              </a>
            </div>

            {/* DATE AND VISITOR COUNT */}
            <div
              className={`text-left text-xs leading-6 lg:text-right ${
                contrastMode ? "text-yellow-300" : "text-gray-300"
              }`}
            >
              <p>Last Updated On: 28.10.2025</p>
              <p>Visitor Count: 3959</p>
            </div>
          </div>
        </div>

        {/* BOTTOM CONTENT */}
        <div
          className={`mt-9 border-t pt-5 ${
            contrastMode ? "border-yellow-400/40" : "border-white/15"
          }`}
        >
          <p
            className={`text-xs leading-6 sm:text-sm ${
              contrastMode ? "text-yellow-300" : "text-gray-300"
            }`}
          >
            Website Content Managed by Central Secretariat Library,
            Ministry of Culture, Government of India
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer1;
