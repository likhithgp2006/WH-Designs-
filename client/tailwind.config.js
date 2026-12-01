/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E10600',
          darkred: '#990000',
          glow: '#ff2620',
          black: '#000000',
          card: '#0a0a0a',
          cardHover: '#121212',
          border: '#1f1f1f',
          borderRed: 'rgba(225, 6, 0, 0.4)',
        },
      },
      fontFamily: {
        heading: ['"Chakra Petch"', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        'red-glow': '0 0 25px rgba(225, 6, 0, 0.45)',
        'red-glow-lg': '0 0 50px rgba(225, 6, 0, 0.65)',
        'red-border': '0 0 0 1px #E10600, 0 0 15px rgba(225, 6, 0, 0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
