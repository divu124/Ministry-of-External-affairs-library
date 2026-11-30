
import { Navigate, Route, Routes } from "react-router-dom";
import AdminDashboardLayout from "./layouts/AdminDashboardLayout";

import CmsOverview from "./pages/admin-dashboard/CmsOverview";
import HeroBanner from "./pages/admin-dashboard/HeroBanner";
import News from "./pages/admin-dashboard/News";
import Gallery from "./pages/admin-dashboard/Gallery";
import Download from "./pages/admin-dashboard/Download";
import Contact from "./pages/admin-dashboard/Contact";
import Media from "./pages/admin-dashboard/Media";
import Tender from "./pages/admin-dashboard/Tender";
import Policy from "./pages/admin-dashboard/Policy";
import WhosWho from "./pages/admin-dashboard/WhosWho";
import Menu from "./pages/admin-dashboard/Menu";
import AllUser from "./pages/admin-dashboard/AllUser";
import Role from "./pages/admin-dashboard/Role";
import Audit from "./pages/admin-dashboard/Audit";


// import SLAConfig from "./pages/admin-dashboard/SLAConfig";
// import AddTrade from "./pages/admin-dashboard/AddTrad
// e";
// import AddSchedule from "./pages/admin-dashboard/AddSchedule";


import HomeLayout from "./layouts/home/HomeLayout";
import About1 from "./layouts/home/About1";
import Logo from "./pages/admin-dashboard/Logo";
import Login from "./Auth/Login";
import { AuthProvider } from "./context/authContext";

const App = () => (
  <Routes>
    {/* Login Page */}
    <Route path="/login" element={<Login />} />

    {/* Website */}
    <Route path="/" element={<HomeLayout />}>
      <Route path="about-us" element={<About1 />} />
    </Route>

    {/* Admin Dashboard */}
    <Route path="/admin-dashboard" element={
      <AuthProvider>
        <AdminDashboardLayout />
      </AuthProvider>
    }>
      <Route index element={<Navigate to="cmsoverview" replace />} />

      {/* CMS — Website */}
      <Route path="cmsoverview" element={<CmsOverview />} />
      <Route path="herobanner" element={<HeroBanner />} />
      <Route path="news" element={<News />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="logo" element={<Logo />} />
      <Route path="download" element={<Download />} />
      <Route path="contact" element={<Contact />} />
      <Route path="media" element={<Media />} />
      <Route path="tender" element={<Tender />} />
      <Route path="policy" element={<Policy />} />
      <Route path="who" element={<WhosWho />} />
      <Route path="menu" element={<Menu />} />

      {/* Administration */}
      <Route path="alluser" element={<AllUser />} />
      <Route path="role" element={<Role />} />
      <Route path="audit" element={<Audit />} />
    </Route>

    {/* Default Route */}
    <Route
      path="*"
      element={<Navigate to="/admin-dashboard/cmsoverview" replace />}
    />
  </Routes>
);

export default App;
