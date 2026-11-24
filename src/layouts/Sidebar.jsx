import { NavLink, useLocation } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, Headset, Layers } from "lucide-react";
import { menuSections } from "./navConfig";

export default function Sidebar({ isOpen, setIsOpen }) {
  const location = useLocation();

  // Open the section that contains the current page.
  const [openMenu, setOpenMenu] = useState(
    () =>
      menuSections.find((section) =>
        section.items.some((item) => location.pathname.startsWith(item.path))
      )?.key ?? null
  );
  const [showHelpModal, setShowHelpModal] = useState(false);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-20 bg-slate-900/50 backdrop-blur-[1px] md:hidden"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full bg-sidebar text-slate-300 flex flex-col z-30
          w-64 transition-all duration-300 border-r border-sidebar-border overflow-y-auto sidebar-scroll
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Brand */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-sidebar-border">
          <div className="flex items-center justify-center w-9 h-9 text-white bg-blue-600 rounded-lg shadow-lg shadow-blue-900/40">
            <Layers className="w-5 h-5" />
          </div>
          <div className="leading-tight">
            <h2 className="font-semibold text-white">CMS Portal</h2>
            <p className="text-[11px] tracking-widest text-slate-500">ADMIN</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-2">
          {menuSections.map((section) => (
            <div key={section.key} className="mb-1">
              {/* Section Title (Clickable for dropdown) */}
              <div
                onClick={() => toggleMenu(section.key)}
                className="flex items-center justify-between px-3 py-2 text-[11px] font-semibold tracking-wider uppercase cursor-pointer select-none text-slate-500 hover:text-slate-300"
              >
                {section.title}
                <ChevronDown
                  className={`w-4 h-4 transition ${openMenu === section.key ? "rotate-180" : ""}`}
                />
              </div>

              {/* Dropdown Items */}
              {openMenu === section.key &&
                section.items.map((item, index) => {
                  const Icon = item.icon;
                  const active =
                    location.pathname === item.path || location.pathname.startsWith(item.path);

                  return (
                    <NavLink
                      key={index}
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`
                        flex items-center justify-between px-3 py-2 mb-0.5 rounded-lg text-sm
                        transition-all duration-200 border-l-2
                        ${
                          active
                            ? "bg-blue-600/15 text-white border-blue-500 font-medium"
                            : "border-transparent text-slate-400 hover:bg-white/5 hover:text-white"
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className={`w-[18px] h-[18px] ${active ? "text-blue-400" : ""}`} />
                        {item.label}
                      </div>

                      {item.badge && (
                        <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
            </div>
          ))}
        </nav>

        {/* Help Box */}
        <div
          onClick={() => setShowHelpModal(true)}
          className="flex items-center gap-3 p-3 m-3 mt-auto text-sm text-white transition-all cursor-pointer select-none bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:shadow-lg hover:shadow-blue-900/40 active:scale-95"
        >
          <Headset className="w-5 h-5 opacity-90" />
          <div>
            <p className="font-semibold">Need Help?</p>
            <p className="text-xs opacity-80">Contact Support</p>
          </div>
        </div>
      </aside>

      {showHelpModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="relative w-full max-w-md p-6 text-gray-800 bg-white border border-gray-100 shadow-2xl rounded-2xl">
            <div className="text-center">
              <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 text-blue-600 bg-blue-100 rounded-full">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-6 h-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-bold text-gray-900">Support Assistance</h3>
              <p className="mb-4 text-sm leading-relaxed text-gray-500">
                For any queries or support, please contact:
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg py-2.5 px-4 mb-5 font-semibold text-blue-700 font-mono text-sm break-all select-all">
                support@netcreativemind.com
              </div>
              <button
                onClick={() => setShowHelpModal(false)}
                className="w-full px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
