/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#f9f9f9',
        surface: '#ffffff',
        primary: '#5e5e5d',
        secondary: '#735c00',
        'secondary-dim': '#e9c349',
        accent: '#c7c6c5',
        muted: '#e8e8e8',
        'on-surface': '#1a1c1c',
        'on-surface-variant': '#444845',
      },
      fontFamily: {
        'decorative': ['"Great Vibes"', 'cursive'],
        'display': ['"Playfair Display"', 'serif'],
        'body': ['"EB Garamond"', 'serif'],
        'label': ['"Montserrat"', 'sans-serif'],
      },
      animation: {
        'float-slow': 'float 20s ease-in-out infinite',
        'float-delayed': 'float 25s ease-in-out infinite 5s',
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: 0.3 },
          '50%': { transform: 'translateY(-30px) scale(1.05)', opacity: 0.6 },
        }
      }
    },
  },
  plugins: [],
}
