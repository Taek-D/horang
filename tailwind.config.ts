import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#26262C",
          soft: "#474653",
          muted: "#6B6A7B",
          disabled: "#ADACB9"
        },
        line: "#E4E4E8",
        surface: {
          DEFAULT: "#FFFFFF",
          section: "#EFEFF1",
          card: "#FAF9FA"
        },
        brand: {
          green: "#3AA55D"
        },
        danger: {
          red: "#FF6767"
        },
        link: "#678AFF",
        accent: "#F97316"
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "Pretendard Variable",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "Roboto",
          "Helvetica Neue",
          "Noto Sans KR",
          "Segoe UI",
          "Apple SD Gothic Neo",
          "sans-serif"
        ]
      },
      borderRadius: {
        card: "12px",
        chip: "9999px"
      },
      boxShadow: {
        cta: "0 6px 12px rgba(58, 165, 93, 0.25)"
      },
      maxWidth: {
        app: "480px"
      }
    }
  },
  plugins: []
};

export default config;
