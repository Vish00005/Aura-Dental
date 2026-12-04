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
          50: '#F2F6F4',
          100: '#E1ECE6',
          200: '#C5D9CF',
          300: '#9EBFB1',
          400: '#729F8E',
          500: '#518271',
          600: '#3C6759',
          700: '#2F5247',
          800: '#1E3D34',
          900: '#1B382B',
          950: '#0D1F18',
        },
        ivory: {
          50: '#FDFDFD',
          100: '#FBFBFA',
          200: '#F8F9FA',
          300: '#F4F4F2',
          400: '#EBEBE6',
        },
        champagne: {
          50: '#FAF8F5',
          100: '#F3EFEA',
          200: '#E8E1D7',
          300: '#D9CEBF',
          400: '#C5B5A0',
        },
        accent: {
          DEFAULT: '#B45309',
          light: '#FEF3C7',
          soft: '#D97706',
          dark: '#92400E',
        },
        charcoal: {
          DEFAULT: '#1A202C',
          muted: '#374151',
          subtle: '#4B5563',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'soft-sm': '0 1px 2px 0 rgba(27, 56, 43, 0.05)',
        'soft': '0 4px 16px -2px rgba(27, 56, 43, 0.07), 0 2px 6px -1px rgba(27, 56, 43, 0.04)',
        'editorial': '0 20px 40px -15px rgba(27, 56, 43, 0.12)',
      },
    },
  },
  plugins: [],
};
