/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFAF5',
          100: '#FAF6F0',
          200: '#F5EDE0',
          300: '#EDE0CA',
          400: '#E0CCA8',
        },
        green: {
          50: '#EEF5E8',
          100: '#D4E8C4',
          200: '#A8CF87',
          300: '#6FAF3C',
          400: '#4A8A1C',
          500: '#2D5016',
          600: '#243F11',
          700: '#1A2F0C',
          800: '#112008',
          900: '#091004',
        },
        gold: {
          50: '#FDF8E7',
          100: '#FAEFC4',
          200: '#F4DA84',
          300: '#EBC544',
          400: '#C8960C',
          500: '#A67A08',
          600: '#845F06',
          700: '#634604',
          800: '#422F02',
          900: '#211701',
        },
        brown: {
          50: '#F5F0ED',
          100: '#E8DDD7',
          200: '#D1BCB0',
          300: '#BA9A88',
          400: '#7A5C4A',
          500: '#4A3728',
          600: '#3A2B1E',
          700: '#2B2016',
          800: '#1C140E',
          900: '#0E0907',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        display: ['var(--font-playfair)', 'Playfair Display', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-pattern': "url('/images/grain-texture.png')",
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.4s ease-out',
        'float': 'float 3s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      boxShadow: {
        'glow-green': '0 0 30px rgba(45, 80, 22, 0.15)',
        'glow-gold': '0 0 30px rgba(200, 150, 12, 0.2)',
        'card': '0 4px 24px rgba(74, 55, 40, 0.08)',
        'card-hover': '0 8px 40px rgba(74, 55, 40, 0.15)',
        'inner-cream': 'inset 0 2px 8px rgba(74, 55, 40, 0.06)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
    },
  },
  plugins: [],
};
