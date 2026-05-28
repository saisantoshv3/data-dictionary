/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./index.html", "./page/**/*.html"],
  theme: {
    extend: {
      colors: {
        "surface-container-high": "#e6e8ea",
        "on-surface": "#191c1e",
        "surface-container-lowest": "#ffffff",
        "on-tertiary": "#ffffff",
        "surface-container": "#eceef0",
        "tertiary-fixed-dim": "#b7c8e1",
        "tertiary-container": "#516177",
        "surface-container-highest": "#e0e3e5",
        "on-primary-container": "#dad7ff",
        "surface-container-low": "#f2f4f6",
        error: "#ba1a1a",
        "on-background": "#191c1e",
        "on-tertiary-fixed-variant": "#38485d",
        "primary-fixed-dim": "#c3c0ff",
        "on-primary": "#ffffff",
        "primary-container": "#4f46e5",
        background: "#f7f9fb",
        "inverse-surface": "#2d3133",
        "secondary-fixed-dim": "#bec6e0",
        "on-secondary": "#ffffff",
        "on-error": "#ffffff",
        "surface-dim": "#d8dadc",
        "primary-fixed": "#e2dfff",
        "on-surface-variant": "#464555",
        "inverse-primary": "#c3c0ff",
        "on-secondary-fixed": "#131b2e",
        "error-container": "#ffdad6",
        "surface-bright": "#f7f9fb",
        "secondary-fixed": "#dae2fd",
        secondary: "#565e74",
        "on-error-container": "#93000a",
        "surface-variant": "#e0e3e5",
        "on-secondary-fixed-variant": "#3f465c",
        outline: "#777587",
        "secondary-container": "#dae2fd",
        "on-tertiary-fixed": "#0b1c30",
        "on-secondary-container": "#5c647a",
        "surface-tint": "#4d44e3",
        primary: "#3525cd",
        "on-tertiary-container": "#ccdcf7",
        "outline-variant": "#c7c4d8",
        surface: "#f7f9fb",
        "inverse-on-surface": "#eff1f3",
        "on-primary-fixed": "#0f0069",
        "tertiary-fixed": "#d3e4fe",
        tertiary: "#3a495f",
        "on-primary-fixed-variant": "#3323cc"
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        lg: "0.25rem",
        xl: "0.5rem",
        full: "0.75rem"
      },
      spacing: {
        lg: "1.5rem",
        base: "4px",
        md: "1rem",
        sm: "0.5rem",
        "container-max": "1280px",
        xs: "0.25rem",
        xl: "2.5rem",
        gutter: "1rem"
      },
      fontFamily: {
        "display-lg": ["Geist"],
        "headline-md": ["Geist"],
        "headline-md-mobile": ["Geist"],
        "headline-sm": ["Geist"],
        "label-md": ["JetBrains Mono"],
        "body-md": ["Geist"],
        "label-sm": ["JetBrains Mono"],
        "body-lg": ["Geist"],
        "title-lg": ["Geist"]
      },
      fontSize: {
        "display-lg": [
          "48px",
          { lineHeight: "56px", letterSpacing: "-0.02em", fontWeight: "700" }
        ],
        "headline-md": [
          "32px",
          { lineHeight: "40px", letterSpacing: "-0.01em", fontWeight: "600" }
        ],
        "headline-md-mobile": ["28px", { lineHeight: "36px", fontWeight: "600" }],
        "headline-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "label-md": ["13px", { lineHeight: "18px", fontWeight: "500" }],
        "body-md": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "400" }],
        "body-lg": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "title-lg": ["20px", { lineHeight: "28px", fontWeight: "600" }]
      }
    }
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/container-queries"),
    require("@tailwindcss/line-clamp")
  ]
};
