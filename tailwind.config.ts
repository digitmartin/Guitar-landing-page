import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"], theme: { extend: { colors: { ink: "#1e1814", cedar: "#7c3f20", cream: "#fbf7f0", gold: "#d79747" } } }, plugins: [] };
export default config;
