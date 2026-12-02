import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: {
    colors: { ink: "#10121A", muted: "#777B8B", violet: "#7357F6", mint: "#B7F7D8", panel: "#F5F5F8" },
    boxShadow: { soft: "0 18px 60px rgba(22, 20, 45, .08)" },
    fontFamily: { sans: ["var(--font-inter)", "Arial", "sans-serif"] }
  }},
  plugins: []
};
export default config;
