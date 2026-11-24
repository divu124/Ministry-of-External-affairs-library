/** @type {import('tailwindcss').Config} */

// The original pages use the `orange-*` utilities as their accent colour.
// Re-pointing that palette to blue re-themes every page without touching its markup.
const blue = {
  50: "#eff6ff",
  100: "#dbeafe",
  200: "#bfdbfe",
  300: "#93c5fd",
  400: "#60a5fa",
  500: "#2563eb",
  600: "#1d4ed8",
  700: "#1e40af",
  800: "#1e3a8a",
  900: "#172554",
  950: "#0b1b4d",
};

export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        orange: blue,
        brand: blue,
        sidebar: {
          DEFAULT: "#0b1220",
          light: "#111a2e",
          border: "#1c2740",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
