import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  corePlugins: {
    // preflight off: once-ui ships its own reset; Tailwind's would clobber it
    preflight: false,
  },
  theme: {
    extend: {
      backgroundImage: {
        "gradient-conic": "conic-gradient(var(--conic-position), var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
