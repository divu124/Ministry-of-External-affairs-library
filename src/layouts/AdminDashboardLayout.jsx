import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";
import Footer from "./Footer";
import { getPageMeta } from "./navConfig";

const AdminDashboardLayout = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [actionButton, setActionButton] = useState(null);
  const [backButton, setBackButton] = useState(null);
  const { pathname } = useLocation();
  const { title, subtitle } = getPageMeta(pathname);

  // Kept from the original layout so pages can still read it through useOutletContext.
  const [pageTitle, setPageTitle] = useState(null);
  const [pageSubTitle, setPageSubTitle] = useState(null);

  const toggleSidebar = () => setIsOpen(!isOpen);

  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} toggle={toggleSidebar} />

      <div
        className={`flex flex-col flex-1 min-w-0 min-h-screen bg-white transition-all duration-300 ${
          isOpen ? "ml-64" : "ml-0 md:ml-64"
        }`}
      >
        <Header
          toggleSidebar={toggleSidebar}
          pageTitle={pageTitle || title}
          pageSubTitle={pageSubTitle || subtitle}
        />

        <main className="flex-grow px-3 pt-3 pb-3 md:px-4 bg-slate-50/60">
          <div className="space-y-4">
            <Outlet context={{ setPageTitle, setPageSubTitle, setActionButton, setBackButton }} />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
