import preset from "@torq/tokens/preset";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
};
