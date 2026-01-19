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
        navy: {
          light: '#0B2A5A', // Navy Secundário
          DEFAULT: '#061B3A', // Navy Primário
          dark: '#030E1F',
        },
        white: {
          ice: '#F4F7FB', // Branco Gelo
          DEFAULT: '#FFFFFF',
        },
        green: {
          tech: '#00B45A', // Verde Brasil-Tech
          light: '#00D66B',
        },
        yellow: {
          tech: '#FFC400', // Amarelo Brasil-Tech
          light: '#FFD133',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-gradient': 'linear-gradient(135deg, #061B3A 0%, #0B2A5A 100%)',
      },
      boxShadow: {
        'tech': '0 4px 14px 0 rgba(0, 180, 90, 0.39)',
        'card': '0 10px 30px -10px rgba(6, 27, 58, 0.1)',
      }
    },
  },
  plugins: [],
};
export default config;
