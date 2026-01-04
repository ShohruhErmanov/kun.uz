/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        text: {
          primary: "#000000",      // Asosiy yozuv
          secondary: "#6B6B6B",    // Qo‘shimcha yozuv
        },

        /* BACKGROUNDS */
        bg: {
          DEFAULT: "#FFFFFF",      // Orqa fon
          secondary: "#F5F5F5",    // Qo‘shimcha orqa fon
          dark: "#121212",         // Dark orqa fon
          darkSecondary: "#1E2228" // Dark qo‘shimcha orqa fon
        },

        /* BRAND COLORS */
        brand: {
          DEFAULT: "#010E38",      // Asosiy brand rang
          accent: "#FF4D4F",       // Qo‘shimcha brand rang (qizil)
          secondary: "#7596FF",    // Qo‘shimcha brand rang (ko‘k)
        },

        /* DARK MODE TEXT */
        darkText: {
          secondary: "#D1D1D1",    // Dark yozuv uchun qo‘shimcha rang
        },
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        bluu: ["Bluu Next", "serif"],
      },
    },
  },
  plugins: [],
}

