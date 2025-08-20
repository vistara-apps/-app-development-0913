/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(240 80% 50%)',
          50: 'hsl(240 80% 95%)',
          100: 'hsl(240 80% 90%)',
          500: 'hsl(240 80% 50%)',
          600: 'hsl(240 80% 45%)',
          700: 'hsl(240 80% 40%)',
        },
        accent: {
          DEFAULT: 'hsl(190 80% 50%)',
          50: 'hsl(190 80% 95%)',
          100: 'hsl(190 80% 90%)',
          500: 'hsl(190 80% 50%)',
          600: 'hsl(190 80% 45%)',
        },
        bg: 'hsl(220 20% 98%)',
        surface: 'hsl(0 0% 100%)',
        muted: 'hsl(220 20% 85%)',
        border: 'hsl(220 20% 85%)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'display': ['3rem', { lineHeight: '1.1', fontWeight: '700' }],
        'heading': ['1.875rem', { lineHeight: '1.2', fontWeight: '600' }],
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(220, 20%, 12%, 0.12)',
        'modal': '0 12px 32px hsla(220, 20%, 12%, 0.24)',
      },
      animation: {
        'fade-in': 'fadeIn 250ms cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 250ms cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}