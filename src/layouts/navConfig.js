import {
  FileText,
  Image,
  Users,
  Phone,
} from "lucide-react";

// Sidebar structure. Items that were commented out in the original sidebar stay out of the menu,
// but their routes still exist (see App.jsx).
export const menuSections = [
  {
    title: "CMS — WEBSITE",
    key: "cms",
    items: [
      { label: "CMS Overview", icon: FileText, path: "/admin-dashboard/cmsoverview" },
      { label: "Hero Banner", icon: Image, path: "/admin-dashboard/herobanner" },
      { label: "Announcements", icon: FileText, path: "/admin-dashboard/news" },
      { label: "Gallery", icon: Image, path: "/admin-dashboard/gallery" },
      { label: "Logo", icon: Image, path: "/admin-dashboard/logo" },
      // { label: "Contact Us", icon: Phone, path: "/admin-dashboard/contact" },
      { label: "Tender", icon: Image, path: "/admin-dashboard/tender" },
      { label: "Policy", icon: Image, path: "/admin-dashboard/policy" },
      { label: "Who's Who", icon: Users, path: "/admin-dashboard/who" },
      { label: "Menu", icon: Users, path: "/admin-dashboard/menu" },
    ],
  },
  {
    title: "ADMINISTRATION",
    key: "admin",
    items: [
      { label: "All User", icon: Users, path: "/admin-dashboard/alluser" },
      { label: "Audit Log", icon: FileText, path: "/admin-dashboard/audit" },
    ],
  },
];

const DEFAULT_SUBTITLE = "Welcome to Industrial Unit Portal";

// Routes that exist but are not shown in the sidebar.
const hiddenPages = {
  "/admin-dashboard/download": "Downloads & Forms",
  "/admin-dashboard/testimonials": "Testimonials",
  "/admin-dashboard/seometa": "SEO & Meta",
  "/admin-dashboard/media": "Media Library",
  "/admin-dashboard/role": "Roles & Permissions",
  "/admin-dashboard/slaconfig": "SLA Configuration",
  "/admin-dashboard/addtrade": "Add Trade",
  "/admin-dashboard/addschedule": "Add Schedule",
};

// Header text for the current route. Falls back to the original default title.
export const getPageMeta = (pathname) => {
  if (hiddenPages[pathname]) return { title: hiddenPages[pathname], subtitle: DEFAULT_SUBTITLE };

  for (const section of menuSections) {
    const item = section.items.find((i) => pathname === i.path || pathname.startsWith(`${i.path}/`));
    if (item) return { title: item.label, subtitle: section.title.replace("—", "/") };
  }
  return { title: "Dashboard Overview", subtitle: DEFAULT_SUBTITLE };
};
