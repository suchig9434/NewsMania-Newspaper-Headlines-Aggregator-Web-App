import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "on-error-container": "#93000a",
        "surface-dim": "#d8dadc",
        "on-secondary-fixed-variant": "#3a485b",
        "on-secondary-fixed": "#0d1c2e",
        "inverse-on-surface": "#eff1f3",
        "surface-container-high": "#e6e8ea",
        "surface": "#f7f9fb",
        "inverse-surface": "#2d3133",
        "secondary-container": "#d5e3fc",
        "on-surface": "#191c1e",
        "on-tertiary": "#ffffff",
        "outline": "#76777d",
        "tertiary-container": "#40000c",
        "surface-container-highest": "#e0e3e5",
        "on-secondary-container": "#57657a",
        "primary-fixed-dim": "#bec6e0",
        "on-secondary": "#ffffff",
        "on-primary-fixed-variant": "#3f465c",
        "on-primary-fixed": "#131b2e",
        "secondary": "#515f74",
        "on-tertiary-fixed": "#40000c",
        "on-tertiary-container": "#f83256",
        "secondary-fixed": "#d5e3fc",
        "inverse-primary": "#bec6e0",
        "surface-bright": "#f7f9fb",
        "primary": "#000000",
        "on-primary": "#ffffff",
        "on-tertiary-fixed-variant": "#920028",
        "primary-fixed": "#dae2fd",
        "surface-container": "#eceef0",
        "secondary-fixed-dim": "#b9c7df",
        "on-error": "#ffffff",
        "on-primary-container": "#7c839b",
        "surface-tint": "#565e74",
        "outline-variant": "#c6c6cd",
        "on-surface-variant": "#45464d",
        "tertiary-fixed-dim": "#ffb3b6",
        "error-container": "#ffdad6",
        "surface-container-lowest": "#ffffff",
        "on-background": "#191c1e",
        "tertiary-fixed": "#ffdada",
        "surface-container-low": "#f2f4f6",
        "tertiary": "#000000",
        "error": "#ba1a1a",
        "surface-variant": "#e0e3e5",
        "primary-container": "#131b2e",
        "background": "#f7f9fb"
      },
      spacing: {
        "section-gap": "64px",
        "stack-tight": "4px",
        "gutter": "24px",
        "container-max": "1280px",
        "stack-base": "16px",
        "margin-mobile": "16px"
      },
      fontFamily: {
        "display-lg": ["var(--font-playfair)", "serif"],
        "display-lg-mobile": ["var(--font-playfair)", "serif"],
        "label-caps": ["var(--font-inter)", "sans-serif"],
        "headline-md": ["var(--font-playfair)", "serif"],
        "article-body": ["var(--font-inter)", "sans-serif"],
        "body-sm": ["var(--font-inter)", "sans-serif"]
      },
      fontSize: {
        "display-lg": ["48px", { "lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
        "display-lg-mobile": ["32px", { "lineHeight": "40px", "letterSpacing": "-0.01em", "fontWeight": "700" }],
        "label-caps": ["12px", { "lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "700" }],
        "headline-md": ["24px", { "lineHeight": "32px", "fontWeight": "600" }],
        "article-body": ["18px", { "lineHeight": "30px", "fontWeight": "400" }],
        "body-sm": ["14px", { "lineHeight": "20px", "fontWeight": "400" }]
      }
    }
  },
  plugins: [],
};
export default config;
