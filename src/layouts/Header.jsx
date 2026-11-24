import { Menu } from "lucide-react";
import LogoutButton from "../components/common/LogoutButton";

const Header = ({ toggleSidebar, pageTitle, pageSubTitle }) => {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between w-full px-4 py-2 bg-white border-b md:px-6 border-slate-200">
      {/* Left */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={toggleSidebar}
          className="p-2 -ml-1 rounded-lg text-slate-600 hover:bg-slate-100 md:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h2 className="text-base font-semibold truncate text-slate-900">
            {pageTitle || "Dashboard"}
          </h2>
          <p className="text-xs truncate text-slate-500">
            {pageSubTitle || "CMS / Overview"}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-4">
        <div className="items-center hidden gap-3 pr-4 border-r sm:flex border-slate-200">
          <div className="flex items-center justify-center w-8 h-8 text-sm font-semibold text-white bg-blue-600 rounded-full">
            A
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-800">Admin</p>
            <p className="text-xs text-slate-500">Super Admin</p>
          </div>
        </div>

        <LogoutButton />
      </div>
    </header>
  );
};

export default Header;
