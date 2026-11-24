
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
      <div className="mx-auto max-w-[1440px] px-6 py-7 md:px-10 lg:px-16">

        {/* TOP FOOTER */}

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:gap-12">

          {/* USEFUL LINKS */}

          <div className="flex-1">
            <h3 className="mb-7 text-sm font-semibold uppercase tracking-wide">
              Useful Links
            </h3>

            <div className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-3 lg:max-w-[700px]">
              {usefulLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="w-fit text-sm text-gray-200 transition-colors hover:text-white hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="flex flex-col lg:min-w-[300px] lg:items-end">

            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wide">
              Subscribe For Updates
            </h3>

            {/* SOCIAL MEDIA */}

            <div className="mb-4 flex items-center gap-5">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="transition-opacity hover:opacity-70"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>

            {/* GOVERNMENT PORTAL LOGOS */}

            <div className="mb-2 flex items-center gap-2">

              <a
                href="https://www.mygov.in/"
                target="_blank"
                rel="noreferrer"
                className="flex h-11 items-center justify-center rounded bg-white px-2"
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
                className="flex h-11 flex-col items-center justify-center rounded bg-white px-3 text-[#092B70]"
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

            <div className="text-right text-xs leading-6 text-gray-200">
              <p>Last Updated On: 28.10.2025</p>
              <p>Visitor Count: 3959</p>
            </div>

          </div>
        </div>

        {/* BOTTOM CONTENT */}

        <div className="mt-8">
          <p className="text-sm leading-6 text-gray-200">
            Website Content Managed by Central Secretariat Library,
            Ministry of Culture, Government of India
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer1;
