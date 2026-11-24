# CMS Admin Dashboard (static)

React + Vite + Tailwind admin dashboard. It is fully static: there is no backend, and every API call
is answered from an in-memory mock store.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Structure

```
src/
  App.jsx                    routes (/admin-dashboard/...)
  layouts/                   sidebar, header, footer, layout, nav config
  pages/admin-dashboard/     the original page components (unchanged fields and forms)
  api/
    AdminAPI.js              mock of the original REST client (same method names / return shapes)
    KpiMasterAPI.js, MsmeUnitAPI.js
    mockData.js              seed data (fictional)
    mockStore.js             in-memory collections + FormData helpers
  components/common/         Card, LogoutButton
  constants.js, utils/, store/
public/mock/                 placeholder images and a sample PDF
```

## Notes

- Add / edit / delete / status toggles work during a session; data resets on reload.
- Seed data is in `src/api/mockData.js`.
- Theme: the Tailwind `orange` palette is re-pointed to blue in `tailwind.config.js`, so every page
  picks up the blue accent without markup changes. The sidebar colour is the `sidebar` token there.
- To connect a real backend later, replace the three files in `src/api/` with real clients that
  return the same shapes.
