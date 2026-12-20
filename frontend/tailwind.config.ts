import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#18201f",
        cream: "#f7f5ef",
        mint: "#c8f5dc",
        coral: "#ff735d",
      },
    },
  },
  plugins: [],
};

export default config;
