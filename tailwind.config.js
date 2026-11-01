/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sage: {
          50: '#f2f6f4',
          100: '#e1ece6',
          200: '#c5d9cf',
          300: '#9ebfb1',
          400: '#729f8e',
          500: '#518271',
          600: '#3c6759',
          700: '#2f5247',
          800: '#1E3D34', // Deep surgical sage / forest green
          900: '#1B382B', // Deep primary accent
          950: '#0d1f18',
        },
        ivory: {
          50: '#FDFDFD',
          100: '#FBFBFA', // Ivory background
          200: '#F8F9FA',
          300: '#F4F4F2',
          400: '#EBEBE6',
        },
        champagne: {
          50: '#FAF8F5',
          100: '#F3EFEA', // Champagne / warm beige card surface
          200: '#E8E1D7',
          300: '#D9CEBF',
          400: '#C5B5A0',
        },
        charcoal: {
          DEFAULT: '#1A202C',
          muted: '#4A5568',
          light: '#718096',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft-sm': '0 1px 2px 0 rgba(27, 56, 43, 0.04)',
        'soft': '0 4px 20px -2px rgba(27, 56, 43, 0.06), 0 2px 6px -1px rgba(27, 56, 43, 0.03)',
        'soft-lg': '0 12px 32px -4px rgba(27, 56, 43, 0.08), 0 4px 12px -2px rgba(27, 56, 43, 0.04)',
        'editorial': '0 20px 40px -15px rgba(27, 56, 43, 0.12)',
      }
    },
  },
  plugins: [],
}
