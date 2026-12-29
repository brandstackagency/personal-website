import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      screens: {
        xs: '480px',
      },
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        display: ['Playfair Display', 'serif'],
      },
      colors: {
        /* Monochrome canvas + ink scale */
        background: '#0A0A0A',
        foreground: '#FAFAFA',
        cream: '#0A0A0A',
        ink: {
          50: '#FAFAFA',
          100: '#F2F2F2',
          200: '#E0E0E0',
          300: '#C7C7C7',
          400: '#A8A8A8',
          500: '#8C8C8C',
          600: '#6E6E6E',
          700: '#4F4F4F',
          800: '#333333',
          900: '#1C1C1C',
          950: '#0A0A0A',
        },
        /* Silver - the metallic mid-tone that balances black & white */
        silver: {
          50: '#F8F9FB',
          100: '#EFF1F5',
          200: '#DFE3E9',
          300: '#C7CDD6',
          400: '#AEB6C1',
          500: '#949DA9',
          600: '#78818E',
          700: '#5C6470',
          800: '#40454D',
          900: '#292C32',
          950: '#15171B',
        },
        /* Legacy aliases remapped onto the monochrome theme for older sections */
        brown: {
          50: '#FAFAFA',
          100: '#F2F2F2',
          200: '#E0E0E0',
          300: '#C7C7C7',
          400: '#A8A8A8',
          500: '#8C8C8C',
          600: '#8C8C8C',
          700: '#C0C0C0',
          800: '#E6E6E6',
          900: '#F5F5F5',
        },
      },
    },
  },
  plugins: [],
} satisfies Config;