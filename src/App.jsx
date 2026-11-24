import { Navigate, Route, Routes } from "react-router-dom";
import AdminDashboardLayout from "./layouts/AdminDashboardLayout";

import CmsOverview from "./pages/admin-dashboard/CmsOverview";
import HeroBanner from "./pages/admin-dashboard/HeroBanner";
import News from "./pages/admin-dashboard/News";
import Gallery from "./pages/admin-dashboard/Gallery";
import AboutLeader from "./pages/admin-dashboard/AboutLeader";
import Download from "./pages/admin-dashboard/Download";
import Contact from "./pages/admin-dashboard/Contact";
import TestImonials from "./pages/admin-dashboard/TestImonials";
import SeoMeta from "./pages/admin-dashboard/SeoMeta";
import Media from "./pages/admin-dashboard/Media";
import IndustrialPark from "./pages/admin-dashboard/IndustrialPark";
import Tender from "./pages/admin-dashboard/Tender";
import Policy from "./pages/admin-dashboard/Policy";
import WhosWho from "./pages/admin-dashboard/WhosWho";
import Dic from "./pages/admin-dashboard/Dic";
import Odop from "./pages/admin-dashboard/Odop";
import MsmeFunctionalUnits from "./pages/admin-dashboard/MsmeFunctionalUnits";
import Menu from "./pages/admin-dashboard/Menu";
import AllUser from "./pages/admin-dashboard/AllUser";
import Role from "./pages/admin-dashboard/Role";
import Audit from "./pages/admin-dashboard/Audit";
import SLAConfig from "./pages/admin-dashboard/SLAConfig";
import AddTrade from "./pages/admin-dashboard/AddTrade";
import AddSchedule from "./pages/admin-dashboard/AddSchedule";
import HomeLayout from "./layouts/home/HomeLayout";
import About1 from "./layouts/home/About1";
import Logo from "./pages/admin-dashboard/Logo";

const App = () => (
  <Routes>
    <Route path="/" element={<HomeLayout />} >
    <Route path="about-us" element={<About1/>}/>
    </Route>

    <Route path="/admin-dashboard" element={<AdminDashboardLayout />}>
      <Route index element={<Navigate to="cmsoverview" replace />} />

      {/* CMS — Website */}
      <Route path="cmsoverview" element={<CmsOverview />} />
      <Route path="herobanner" element={<HeroBanner />} />
      <Route path="news" element={<News />} />
      <Route path="gallery" element={<Gallery />} />
      <Route path="logo" element={<Logo />} />
      <Route path="aboutleader" element={<AboutLeader />} />
      <Route path="download" element={<Download />} />
      <Route path="contact" element={<Contact />} />
      <Route path="testimonials" element={<TestImonials />} />
      <Route path="seometa" element={<SeoMeta />} />
      <Route path="media" element={<Media />} />
      <Route path="industrialpark" element={<IndustrialPark />} />
      <Route path="tender" element={<Tender />} />
      <Route path="policy" element={<Policy />} />
      <Route path="who" element={<WhosWho />} />
      <Route path="dic" element={<Dic />} />
      <Route path="odop" element={<Odop />} />
      <Route path="msmefunctionalunits" element={<MsmeFunctionalUnits />} />
      <Route path="menu" element={<Menu />} />

      {/* Administration */}
      <Route path="alluser" element={<AllUser />} />
      <Route path="role" element={<Role />} />
      <Route path="audit" element={<Audit />} />
      <Route path="slaconfig" element={<SLAConfig />} />

      {/* Trade / Schedule */}
      <Route path="addtrade" element={<AddTrade />} />
      <Route path="addschedule" element={<AddSchedule />} />
    </Route>

    <Route path="*" element={<Navigate to="/admin-dashboard/cmsoverview" replace />} />
  </Routes>
);

export default App;
