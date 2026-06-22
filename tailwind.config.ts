import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        altitude: {
          dark: "#0a0a0a",
          charcoal: "#171717",
          olive: "#3f4a3c",
          oliveLight: "#5a6b56",
          accent: "#ff5a00", // Tech Safety Orange
          accentHover: "#e04f00"
        }
      },
    },
  },
  plugins: [],
};
export default config;
