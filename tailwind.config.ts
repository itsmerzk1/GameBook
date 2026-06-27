import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}', './lib/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        redglow: '0 0 35px rgba(239, 20, 45, .35)'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseRed: 'pulseRed 2.4s ease-in-out infinite'
      },
      keyframes: {
        float: {'0%,100%': {transform: 'translateY(0)'}, '50%': {transform: 'translateY(-14px)'}},
        pulseRed: {'0%,100%': {boxShadow:'0 0 12px rgba(239,20,45,.25)'}, '50%': {boxShadow:'0 0 38px rgba(239,20,45,.65)'}}
      }
    },
  },
  plugins: [],
};
export default config;
