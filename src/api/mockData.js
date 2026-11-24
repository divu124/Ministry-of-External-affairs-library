// Seed data for the static build. All names, numbers and contacts are fictional sample data.
import { asset } from "./mockStore";

const DOC = () => asset("sample-document.pdf");

export const districts = [
  "Agra",
  "Aligarh",
  "Bareilly",
  "Ghaziabad",
  "Gorakhpur",
  "Jhansi",
  "Kanpur Nagar",
  "Lucknow",
  "Meerut",
  "Moradabad",
  "Prayagraj",
  "Varanasi",
].map((districtName, i) => ({ id: i + 1, districtName }));

export const roles = [
  { roleId: 1, roleName: "SUPER ADMIN" },
  { roleId: 2, roleName: "STATE ADMIN" },
  { roleId: 3, roleName: "DIC" },
  { roleId: 4, roleName: "FIELD OFFICER" },
  { roleId: 5, roleName: "ENQUIRY OFFICER" },
  { roleId: 6, roleName: "CMS EDITOR" },
];

const roleById = (id) => roles.find((r) => r.roleId === id);

const userSeed = [
  ["Aarav Mehta", 1, "Lucknow", "Director", "State Head Office"],
  ["Priya Sharma", 2, "Lucknow", "Joint Director", "State Head Office"],
  ["Rohit Verma", 3, "Kanpur Nagar", "Deputy Commissioner", "General Manager"],
  ["Sunita Yadav", 3, "Varanasi", "Deputy Commissioner", "Joint Commissioner"],
  ["Imran Qureshi", 3, "Agra", "Deputy Commissioner", "General Manager"],
  ["Neha Gupta", 4, "Meerut", "Field Officer", "Industry Inspector"],
  ["Vikas Tiwari", 4, "Gorakhpur", "Field Officer", "Industry Inspector"],
  ["Anjali Singh", 4, "Prayagraj", "Field Officer", "Assistant Inspector"],
  ["Manoj Pandey", 5, "Jhansi", "Enquiry Officer", "Assistant Inspector"],
  ["Farah Khan", 5, "Moradabad", "Enquiry Officer", "Assistant Inspector"],
  ["Deepak Joshi", 6, "Lucknow", "Content Editor", "CMS Team"],
  ["Kavita Rao", 6, "Lucknow", "Content Editor", "CMS Team"],
  ["Sanjay Mishra", 3, "Bareilly", "Deputy Commissioner", "General Manager"],
  ["Pooja Saxena", 4, "Aligarh", "Field Officer", "Industry Inspector"],
  ["Arjun Chauhan", 4, "Ghaziabad", "Field Officer", "Industry Inspector"],
  ["Rekha Dubey", 5, "Varanasi", "Enquiry Officer", "Assistant Inspector"],
  ["Nitin Agarwal", 3, "Meerut", "Deputy Commissioner", "General Manager"],
  ["Shweta Kapoor", 6, "Lucknow", "Content Editor", "CMS Team"],
];

export const users = userSeed.map(([userName, roleId, district, designation, post], i) => ({
  id: i + 1,
  userName,
  email: `${userName.toLowerCase().replace(/[^a-z]+/g, ".")}@example.gov.in`,
  mobileNumber: `9${String(810000000 + i * 7919).padStart(9, "0")}`.slice(0, 10),
  role: roleById(roleId),
  district,
  designation,
  post,
  status: i === 13 ? "INACTIVE" : "ACTIVE",
  address: `${12 + i}, Civil Lines, ${district}`,
}));

export const heroBanners = [
  {
    id: 1,
    headline: "Raising and Accelerating MSME Performance",
    subtitle: "Financial assistance and handholding support for growing enterprises",
    ctaButtonText: "Explore Schemes",
    ctaLink: "/schemes",
    backgroundAccent: "#0f172a",
    status: "LIVE",
    imageUrl: asset("banner-1.svg"),
  },
  {
    id: 2,
    headline: "One District One Product",
    subtitle: "Promoting local craftsmanship and strengthening district brands",
    ctaButtonText: "Know More",
    ctaLink: "/odop",
    backgroundAccent: "#1d4ed8",
    status: "LIVE",
    imageUrl: asset("banner-2.svg"),
  },
  {
    id: 3,
    headline: "Industrial Parks Open for Investment",
    subtitle: "Plug-and-play plots with power, water and road connectivity",
    ctaButtonText: "View Parks",
    ctaLink: "/industrial-parks",
    backgroundAccent: "#0e7490",
    status: "DRAFT",
    imageUrl: asset("banner-3.svg"),
  },
];

export const news = [
  ["Revised guidelines for capital subsidy released", "Circular", "2026-04-02", "2026-12-31", "LIVE"],
  ["MSME Samadhan camp announced for Q3", "Event", "2026-05-14", "2026-08-30", "LIVE"],
  ["Training programme on export readiness", "Training", "2026-05-20", "2026-07-15", "LIVE"],
  ["Last date extended for ODOP margin money", "Notice", "2026-06-01", "2026-09-30", "LIVE"],
  ["Industrial park allotment results published", "Result", "2026-06-12", "2026-10-31", "DRAFT"],
  ["Vendor development meet — registration open", "Event", "2026-06-25", "2026-08-10", "LIVE"],
  ["Udyam registration drive in all districts", "Campaign", "2026-07-03", "2026-12-15", "LIVE"],
  ["Notice regarding scheduled maintenance", "Notice", "2026-07-18", "2026-07-25", "ARCHIVED"],
].map(([title, tag, publishDate, date, status], i) => ({
  id: i + 1,
  title,
  tag,
  description: `${title}. Please refer to the attached document for complete details and eligibility.`,
  publishDate,
  date,
  status,
  documentUrl: DOC(),
}));

export const policies = [
  ["MSME Development Policy 2026", "State Policy", "LIVE"],
  ["Industrial Investment Promotion Policy", "State Policy", "LIVE"],
  ["Export Promotion Policy", "Export", "LIVE"],
  ["Startup & Innovation Policy", "Startup", "DRAFT"],
  ["Credit Linked Capital Subsidy Guidelines", "Guidelines", "LIVE"],
  ["Single Window Clearance Rules", "Rules", "ARCHIVED"],
].map(([title, category, status], i) => ({
  id: i + 1,
  title,
  category,
  publishDate: `2026-0${(i % 7) + 1}-10`,
  date: `2027-0${(i % 7) + 1}-10`,
  status,
  documentUrl: DOC(),
}));

export const tenders = [
  ["Supply of IT equipment for DIC offices", "Procurement", "LIVE"],
  ["Development of common facility centre — Moradabad", "Civil Works", "LIVE"],
  ["Empanelment of training partners", "Empanelment", "LIVE"],
  ["Website maintenance and hosting services", "IT Services", "DRAFT"],
  ["Event management for MSME conclave", "Services", "LIVE"],
  ["Road works — Industrial Park Phase II", "Civil Works", "ARCHIVED"],
].map(([title, category, status], i) => ({
  id: i + 1,
  title,
  category,
  description: `${title}. Sealed bids are invited from eligible and registered agencies.`,
  publishDate: `2026-0${(i % 6) + 2}-05`,
  date: `2026-1${i % 3}-20`,
  status,
  documentUrl: DOC(),
}));

export const contacts = [
  ["Commissioner, Industries", "Udyog Bhawan, Hazratganj, Lucknow", "0522-2230001", "commissioner.industries@example.gov.in"],
  ["Director, MSME", "Udyog Bhawan, Hazratganj, Lucknow", "0522-2230002", "director.msme@example.gov.in"],
  ["Nodal Officer, CMS", "Block B, Industrial Area, Lucknow", "0522-2230003", "nodal.cms@example.gov.in"],
  ["Joint Director, Export Promotion", "Udyog Bhawan, Hazratganj, Lucknow", "0522-2230004", "jd.export@example.gov.in"],
  ["Grievance Cell", "Udyog Bhawan, Hazratganj, Lucknow", "0522-2230005", "grievance@example.gov.in"],
  ["Helpdesk, Udyam Registration", "Block B, Industrial Area, Lucknow", "0522-2230006", "helpdesk@example.gov.in"],
].map(([designationName, address, phone, email], i) => ({
  id: i + 1,
  designationName,
  address,
  phone,
  email,
  website: "https://example.gov.in",
  googleMapLink: "https://maps.google.com/?q=Lucknow",
  status: i === 5 ? "DRAFT" : "LIVE",
}));

const person = (i, list) => list[i % list.length];
const first = ["Rajesh", "Sunil", "Meena", "Anita", "Harish", "Lalit", "Seema", "Ramesh", "Geeta", "Mohit"];
const last = ["Kumar", "Srivastava", "Mishra", "Pathak", "Bajpai", "Tripathi", "Agrawal", "Dixit"];
const fullName = (i) => `${person(i, first)} ${person(i * 3 + 1, last)}`;
const phone = (i) => `${7 + (i % 3)}${String(100000000 + i * 104729).slice(0, 9)}`;

export const dic = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  type: "DIC",
  district: districts[i % districts.length].districtName,
  department: person(i, ["Industries", "Khadi and Village Industries", "Handloom", "Sericulture"]),
  name: fullName(i),
  designation: person(i, ["General Manager", "Joint Commissioner", "Deputy Commissioner"]),
  phone: phone(i),
  mobile: phone(i + 5),
  email: `dic.${districts[i % districts.length].districtName.toLowerCase().replace(/\s+/g, "")}@example.gov.in`,
  status: i % 5 === 4 ? "DRAFT" : "LIVE",
}));

export const whos = Array.from({ length: 9 }, (_, i) => ({
  id: i + 1,
  type: "WHO",
  department: person(i, ["Industries", "MSME", "Export Promotion", "Infrastructure", "Finance"]),
  name: fullName(i + 4),
  designation: person(i, ["Principal Secretary", "Commissioner", "Director", "Joint Director", "Secretary"]),
  phone: phone(i + 2),
  mobile: phone(i + 9),
  email: `officer${i + 1}@example.gov.in`,
  status: i % 4 === 3 ? "DRAFT" : "LIVE",
}));

export const menus = [
  { id: 1, menuName: "Home", parentId: null, url: "/", icon: "home", displayOrder: 1, externalLink: false, status: "ACTIVE" },
  { id: 2, menuName: "About Us", parentId: null, url: "/about", icon: "info", displayOrder: 2, externalLink: false, status: "ACTIVE" },
  { id: 3, menuName: "Leadership", parentId: 2, url: "/about/leadership", icon: "users", displayOrder: 1, externalLink: false, status: "ACTIVE" },
  { id: 4, menuName: "Who's Who", parentId: 2, url: "/about/whos-who", icon: "users", displayOrder: 2, externalLink: false, status: "ACTIVE" },
  { id: 5, menuName: "Schemes", parentId: null, url: "/schemes", icon: "layers", displayOrder: 3, externalLink: false, status: "ACTIVE" },
  { id: 6, menuName: "Capital Subsidy", parentId: 5, url: "/schemes/capital-subsidy", icon: "", displayOrder: 1, externalLink: false, status: "ACTIVE" },
  { id: 7, menuName: "Interest Subvention", parentId: 5, url: "/schemes/interest-subvention", icon: "", displayOrder: 2, externalLink: false, status: "INACTIVE" },
  { id: 8, menuName: "Tenders", parentId: null, url: "/tenders", icon: "file", displayOrder: 4, externalLink: false, status: "ACTIVE" },
  { id: 9, menuName: "Udyam Portal", parentId: null, url: "https://udyamregistration.gov.in", icon: "globe", displayOrder: 5, externalLink: true, status: "ACTIVE" },
];

export const galleryItems = [
  ["CMS Programme", "Workshops", "Entrepreneur orientation workshop", "gallery-1.svg"],
  ["CMS Programme", "Workshops", "Export readiness training", "gallery-2.svg"],
  ["CMS Programme", "Awards", "MSME excellence awards", "gallery-3.svg"],
  ["ODOP", "Exhibitions", "ODOP stall at trade fair", "gallery-4.svg"],
  ["ODOP", "Exhibitions", "District product showcase", "gallery-1.svg"],
  ["Industrial Parks", "Site Visits", "Inspection of Phase II plots", "gallery-2.svg"],
].map(([scheme, subSection, title, file], i) => ({
  id: i + 1,
  title,
  description: `${title} — photo from the field.`,
  scheme,
  subSection,
  type: "IMAGE",
  status: i === 5 ? "DRAFT" : "LIVE",
  fileUrl: asset(file),
}));

export const industrialParks = [
  ["Sarojini Nagar Industrial Area", "Lucknow"],
  ["Panki Industrial Estate", "Kanpur Nagar"],
  ["Ramnagar Industrial Park", "Varanasi"],
  ["Sikandra Industrial Area", "Agra"],
  ["Sahibabad Industrial Estate", "Ghaziabad"],
].map(([name, district], i) => ({
  id: i + 1,
  name,
  district,
  districtName: district,
  description: `${name} offers developed plots with power, water, drainage and road connectivity for small and medium units.`,
  status: i === 4 ? "DRAFT" : "LIVE",
  images: [
    { id: i * 10 + 1, imageUrl: asset("park-1.svg") },
    { id: i * 10 + 2, imageUrl: asset("park-2.svg") },
  ],
}));

export const odop = [
  ["Agra", "Leather Footwear", "1200 Kg", 85, 640, "₹18 Cr", "₹850/pair", "₹2.1 Cr", "Retail, E-commerce"],
  ["Aligarh", "Locks & Hardware", "3400 Kg", 120, 910, "₹32 Cr", "₹420/Kg", "₹2.7 Cr", "Wholesale, Export"],
  ["Moradabad", "Brass Handicrafts", "2100 Kg", 150, 1100, "₹45 Cr", "₹1,100/Kg", "₹3.0 Cr", "Export, Exhibitions"],
  ["Varanasi", "Silk Sarees", "900 Units", 210, 1800, "₹52 Cr", "₹6,500/Unit", "₹2.5 Cr", "Retail, Export"],
  ["Meerut", "Sports Goods", "5000 Units", 95, 720, "₹27 Cr", "₹950/Unit", "₹2.8 Cr", "Wholesale"],
  ["Kanpur Nagar", "Leather Saddlery", "800 Units", 60, 410, "₹14 Cr", "₹3,200/Unit", "₹2.3 Cr", "Export"],
  ["Gorakhpur", "Terracotta", "6200 Units", 140, 980, "₹9 Cr", "₹260/Unit", "₹0.6 Cr", "Local markets, Fairs"],
  ["Bareilly", "Zari-Zardozi", "700 Units", 130, 1250, "₹21 Cr", "₹2,800/Unit", "₹1.6 Cr", "Retail, Export"],
].map(([district, odopName, production, units, people, sales, price, turnover, channel], i) => ({
  id: i + 1,
  district,
  odop: odopName,
  productImage: asset(`product-${(i % 3) + 1}.svg`),
  approxTotalProduction: production,
  noOfUnitsEngaged: units,
  approxPeopleEngaged: people,
  approxYearlySales: sales,
  sellingPricePerKgUnit: price,
  averageTurnover: turnover,
  salesChannelUsed: channel,
  financialYear: i % 2 ? "2024-25" : "2025-26",
}));

export const leadership = [
  ["Shri Rakesh Malhotra", "Hon'ble Minister, MSME & Export Promotion", "Guiding the state's MSME ecosystem with a focus on growth, employment and exports."],
  ["Smt. Veena Choudhary", "Principal Secretary, MSME", "Leads policy design and implementation of the CMS programme across all districts."],
  ["Shri Harsh Vardhan Rai", "Commissioner, Industries", "Oversees district industries centres and industrial infrastructure development."],
  ["Dr. Ritu Bhargava", "Director, MSME", "Responsible for scheme delivery, handholding support and entrepreneur outreach."],
].map(([title, subtitle, description], i) => ({
  id: i + 1,
  name: "leadership",
  title,
  subtitle,
  description,
  status: i === 3 ? "DRAFT" : "LIVE",
  displayOrder: i + 1,
  imageUrl: asset(`leader-${(i % 3) + 1}.svg`),
}));

const sectors = ["Food Processing", "Textile", "Leather", "Engineering", "Handicraft", "Chemicals"];
const activities = ["Manufacturing", "Processing", "Assembly", "Services"];
const products = ["Packaged snacks", "Cotton fabric", "Leather bags", "Machine parts", "Brass items", "Detergents"];

export const msmeUnits = Array.from({ length: 27 }, (_, i) => ({
  id: i + 1,
  unitName: `${person(i, ["Shree", "Annapurna", "Bharat", "Ganga", "Sai", "Om"])} ${person(i, ["Enterprises", "Industries", "Traders", "Works", "Udyog"])}`,
  district: districts[i % districts.length].districtName,
  activityType: person(i, activities),
  productType: person(i, products),
  udyamRegistrationNo: `UDYAM-UP-${String(10 + (i % 80)).padStart(2, "0")}-${String(1000000 + i * 3571).slice(0, 7)}`,
  proprietorName: fullName(i + 2),
  gender: i % 3 === 0 ? "FEMALE" : "MALE",
  location: `Plot ${i + 11}, Industrial Area`,
  email: `unit${i + 1}@example.com`,
  phone: phone(i + 3),
  quantityProduced: `${(i + 2) * 120} Kg`,
  investment: `${(i + 3) * 4} Lakh`,
  annualTurnover: `${(i + 2) * 9} Lakh`,
  industryType: i % 2 ? "Small" : "Micro",
  maleEmployees: 5 + (i % 9),
  femaleEmployees: 2 + (i % 5),
  sector: person(i, sectors),
  licenseNo: `LIC/${2020 + (i % 6)}/${1000 + i}`,
  gstNo: `09ABCDE${1000 + i}F1Z${i % 9}`,
  status: i % 6 === 5 ? "INACTIVE" : "ACTIVE",
  remarks: i % 4 === 0 ? "Verified during field visit" : "",
}));

const at = (daysAgo, hour, minute) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
};

export const auditApplications = [
  {
    applicationId: "APP-2026-00124",
    unitName: "Shree Enterprises",
    logs: [
      { action: "SUBMITTED", time: at(9, 10, 5), performedBy: "Shree Enterprises", role: "ENTREPRENEUR", remarks: "Application submitted online." },
      { action: "FORWARDED_TO_FIELD_OFFICER", time: at(8, 11, 30), performedBy: "Rohit Verma", role: "DIC", remarks: "Forwarded for site inspection." },
      { action: "RETURNED_FOR_CLARIFICATION", time: at(6, 15, 10), performedBy: "Neha Gupta", role: "FIELD OFFICER", remarks: "Udyam certificate copy is unclear." },
      { action: "SUBMITTED", time: at(5, 9, 45), performedBy: "Shree Enterprises", role: "ENTREPRENEUR", remarks: "Re-submitted with clear documents." },
      { action: "APPROVED", time: at(2, 17, 20), performedBy: "Rohit Verma", role: "DIC", remarks: "All documents verified. Approved." },
    ],
  },
  {
    applicationId: "APP-2026-00131",
    unitName: "Annapurna Industries",
    logs: [
      { action: "SUBMITTED", time: at(7, 12, 0), performedBy: "Annapurna Industries", role: "ENTREPRENEUR", remarks: "Application submitted online." },
      { action: "FORWARDED_TO_DIC", time: at(6, 10, 15), performedBy: "Manoj Pandey", role: "ENQUIRY OFFICER", remarks: "Preliminary scrutiny complete." },
      { action: "REJECTED", time: at(3, 14, 40), performedBy: "Sunita Yadav", role: "DIC", remarks: "Unit outside eligible category." },
    ],
  },
  {
    applicationId: "APP-2026-00138",
    unitName: "Bharat Works",
    logs: [
      { action: "SUBMITTED", time: at(4, 9, 10), performedBy: "Bharat Works", role: "ENTREPRENEUR", remarks: "Application submitted online." },
      { action: "FORWARDED_TO_FIELD_OFFICER", time: at(3, 16, 0), performedBy: "Imran Qureshi", role: "DIC", remarks: "Site inspection requested." },
    ],
  },
  {
    applicationId: "APP-2026-00142",
    unitName: "Ganga Udyog",
    logs: [
      { action: "SUBMITTED", time: at(3, 11, 25), performedBy: "Ganga Udyog", role: "ENTREPRENEUR", remarks: "Application submitted online." },
      { action: "APPROVED", time: at(1, 13, 5), performedBy: "Nitin Agarwal", role: "DIC", remarks: "Approved as per scheme norms." },
    ],
  },
  {
    applicationId: "APP-2026-00150",
    unitName: "Sai Traders",
    logs: [{ action: "SUBMITTED", time: at(1, 10, 40), performedBy: "Sai Traders", role: "ENTREPRENEUR", remarks: "Application submitted online." }],
  },
];

export const overviewStats = {
  livePages: 14,
  pendingDrafts: 5,
  activeSchemes: 6,
  mediaFiles: 62,
  recentActivities: [
    { section: "Hero Banner", change: "Updated banner headline for 'One District One Product'", by: "Deepak Joshi", when: "2 hours ago" },
    { section: "Announcements", change: "Published 'Udyam registration drive in all districts'", by: "Kavita Rao", when: "5 hours ago" },
    { section: "Tender", change: "Added tender 'Supply of IT equipment for DIC offices'", by: "Deepak Joshi", when: "Yesterday" },
    { section: "Gallery", change: "Uploaded 4 images to 'CMS Programme'", by: "Shweta Kapoor", when: "Yesterday" },
    { section: "Policy", change: "Moved 'Startup & Innovation Policy' to Draft", by: "Priya Sharma", when: "2 days ago" },
    { section: "Industrial Park", change: "Updated description for Panki Industrial Estate", by: "Kavita Rao", when: "3 days ago" },
    { section: "Contact Us", change: "Edited phone number for Nodal Officer, CMS", by: "Deepak Joshi", when: "4 days ago" },
    { section: "Leadership", change: "Added profile for Director, MSME", by: "Aarav Mehta", when: "5 days ago" },
  ],
};
