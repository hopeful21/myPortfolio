import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class', // enable dark mode via class
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6', // blue-500
        "primary-hover": '#2563eb', // blue-600
        background: 'hsl(210, 10%, 12%)',
        foreground: 'hsl(210, 10%, 96%)',
        "gradient": 'linear-gradient(90deg, #3b82f6, #6366f1)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        mono: ['"Fira Code"', 'ui-monospace', 'SFMono-Regular'],
      },
    },
  },
  plugins: [],
};

export default config;
