// Static build: there is no backend, so no API base URL is needed.
// Mock records use absolute URLs, which every page's image helper passes through untouched.
export const config = {
  API_BASE_URL: "",
};

export const ROLES = {
  SUPER_ADMIN: "SUPER ADMIN",
  STATE_ADMIN: "STATE ADMIN",
  DIC: "DIC",
  FIELD_OFFICER: "FIELD OFFICER",
  ENQUIRY_OFFICER: "ENQUIRY OFFICER",
  CMS_EDITOR: "CMS EDITOR",
};
