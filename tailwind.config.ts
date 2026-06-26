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
         primary: {
           50: "#eff6ff",
           100: "#dbeafe",
           200: "#bfdbfe",
           300: "#93c5fd",
           400: "#60a5fa",
           500: "#1a73e8",
           600: "#1557b0",
           700: "#0f4590",
           800: "#0b3570",
           900: "#092a5a",
         },
         accent: {
           50: "#f0fdf4",
           100: "#dcfce7",
           200: "#bbf7d0",
           300: "#86efac",
           400: "#4ade80",
           500: "#16a34a",
           600: "#15803d",
         },
         dark: {
           50: "#f8fafc",
           100: "#f1f5f9",
           200: "#e2e8f0",
           300: "#cbd5e1",
           400: "#94a3b8",
           500: "#64748b",
           600: "#475569",
           700: "#334155",
           800: "#1e293b",
           900: "#0f172a",
         },
       },
       fontFamily: {
         sans: ["Inter", "system-ui", "sans-serif"],
         display: ["Playfair Display", "serif"],
       },
       backgroundImage: {
         "hero-gradient": "linear-gradient(135deg, #0f172a 0%, #1a365d 50%, #0f4590 100%)",
       },
     },
   },
   plugins: [],
 };
 export default config;
