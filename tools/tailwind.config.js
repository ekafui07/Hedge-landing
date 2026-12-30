// Shared Tailwind settings for every page. Run `node tools/update-assets.mjs` after changing this file.
module.exports = {
  "content": [
    "./*.html",
    "./assets/js/*.js"
  ],
  "darkMode": "class",
  "theme": {
    "extend": {
      "colors": {
        "text-primary": "#0F172A",
        "surface-container-low": "#f6f3f5",
        "on-error-container": "#93000a",
        "primary-fixed": "#dae2fd",
        "brand-navy-midnight": "#090D16",
        "text-muted": "#94A3B8",
        "secondary-fixed": "#ffdcc3",
        "tertiary-fixed-dim": "#bcc7de",
        "border-subtle": "#E2E8F0",
        "tertiary-container": "#111c2d",
        "brand-gold-bright": "#F59E0B",
        "outline": "#76777d",
        "primary": "#000000",
        "surface": "#fcf8fa",
        "on-tertiary": "#ffffff",
        "secondary-fixed-dim": "#ffb77d",
        "surface-bright": "#fcf8fa",
        "primary-fixed-dim": "#bec6e0",
        "danger": "#DC2626",
        "on-tertiary-container": "#79849a",
        "on-secondary-container": "#663500",
        "inverse-on-surface": "#f3f0f2",
        "background": "#fcf8fa",
        "error-container": "#ffdad6",
        "inverse-surface": "#303032",
        "on-primary-fixed-variant": "#3f465c",
        "surface-dim": "#dcd9db",
        "on-surface-variant": "#45464d",
        "secondary": "#904d00",
        "outline-variant": "#c6c6cd",
        "tertiary-fixed": "#d8e3fb",
        "surface-variant": "#e4e2e4",
        "surface-card": "#FFFFFF",
        "secondary-container": "#fe932c",
        "on-primary-fixed": "#131b2e",
        "surface-tint": "#565e74",
        "on-background": "#1b1b1d",
        "on-primary": "#ffffff",
        "surface-glass": "rgba(255, 255, 255, 0.82)",
        "surface-container-lowest": "#ffffff",
        "border-gold": "#FDE68A",
        "inverse-primary": "#bec6e0",
        "on-surface": "#1b1b1d",
        "on-secondary": "#ffffff",
        "surface-container": "#f0edef",
        "on-primary-container": "#7c839b",
        "on-tertiary-fixed": "#111c2d",
        "text-secondary": "#475569",
        "on-error": "#ffffff",
        "surface-container-high": "#eae7e9",
        "error": "#ba1a1a",
        "primary-container": "#131b2e",
        "success": "#059669",
        "on-tertiary-fixed-variant": "#3c475a",
        "surface-container-highest": "#e4e2e4",
        "brand-gold-light": "#FEF3C7",
        "brand-gold-deep": "#B45309",
        "on-secondary-fixed": "#2f1500",
        "surface-canvas": "#F8FAFC",
        "on-secondary-fixed-variant": "#6e3900",
        "tertiary": "#000000"
      },
      "borderRadius": {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
      "spacing": {
        "margin": "2rem",
        "gutter": "1.5rem",
        "space-md": "1rem",
        "space-sm": "0.5rem",
        "space-xs": "0.25rem",
        "space-xl": "2.5rem",
        "space-lg": "1.5rem"
      },
      "fontFamily": {
        "headline-sm": [
          "Plus Jakarta Sans"
        ],
        "body-xl": [
          "Plus Jakarta Sans"
        ],
        "display-hero": [
          "Plus Jakarta Sans"
        ],
        "label-lg": [
          "Plus Jakarta Sans"
        ],
        "headline-lg": [
          "Plus Jakarta Sans"
        ],
        "headline-md": [
          "Plus Jakarta Sans"
        ],
        "stat-numeric": [
          "Plus Jakarta Sans"
        ],
        "label-caps": [
          "Plus Jakarta Sans"
        ],
        "headline-xl-mobile": [
          "Plus Jakarta Sans"
        ],
        "body-md": [
          "Plus Jakarta Sans"
        ],
        "label-md": [
          "Plus Jakarta Sans"
        ],
        "body-lg": [
          "Plus Jakarta Sans"
        ],
        "body-sm": [
          "Plus Jakarta Sans"
        ],
        "display-hero-mobile": [
          "Plus Jakarta Sans"
        ],
        "headline-xl": [
          "Plus Jakarta Sans"
        ]
      },
      "fontSize": {
        "headline-sm": [
          "20px",
          {
            "lineHeight": "28px",
            "fontWeight": "600"
          }
        ],
        "body-xl": [
          "18px",
          {
            "lineHeight": "28px",
            "fontWeight": "400"
          }
        ],
        "display-hero": [
          "56px",
          {
            "lineHeight": "64px",
            "letterSpacing": "-0.03em",
            "fontWeight": "800"
          }
        ],
        "label-lg": [
          "14px",
          {
            "lineHeight": "20px",
            "letterSpacing": "0.01em",
            "fontWeight": "600"
          }
        ],
        "headline-lg": [
          "30px",
          {
            "lineHeight": "38px",
            "letterSpacing": "-0.015em",
            "fontWeight": "700"
          }
        ],
        "headline-md": [
          "24px",
          {
            "lineHeight": "32px",
            "letterSpacing": "-0.01em",
            "fontWeight": "600"
          }
        ],
        "stat-numeric": [
          "38px",
          {
            "lineHeight": "44px",
            "letterSpacing": "-0.025em",
            "fontWeight": "800"
          }
        ],
        "label-caps": [
          "11px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.06em",
            "fontWeight": "700"
          }
        ],
        "headline-xl-mobile": [
          "28px",
          {
            "lineHeight": "36px",
            "letterSpacing": "-0.015em",
            "fontWeight": "700"
          }
        ],
        "body-md": [
          "14px",
          {
            "lineHeight": "20px",
            "fontWeight": "400"
          }
        ],
        "label-md": [
          "12px",
          {
            "lineHeight": "16px",
            "letterSpacing": "0.02em",
            "fontWeight": "600"
          }
        ],
        "body-lg": [
          "16px",
          {
            "lineHeight": "24px",
            "fontWeight": "400"
          }
        ],
        "body-sm": [
          "12px",
          {
            "lineHeight": "18px",
            "fontWeight": "400"
          }
        ],
        "display-hero-mobile": [
          "36px",
          {
            "lineHeight": "44px",
            "letterSpacing": "-0.02em",
            "fontWeight": "800"
          }
        ],
        "headline-xl": [
          "40px",
          {
            "lineHeight": "48px",
            "letterSpacing": "-0.02em",
            "fontWeight": "700"
          }
        ]
      }
    }
  }
};
