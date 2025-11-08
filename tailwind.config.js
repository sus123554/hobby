/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  mode: 'jit',
  safelist: [
    'animate-pulse',
    'group-hover:scale-x-100',
  ],
  theme: {
    extend: {
      colors: {
        // Earthy wood tones palette
        wood: {
          50: '#faf8f5',   // Lightest cream
          100: '#f5f1ea',  // Light beige
          200: '#ede4d3',  // Warm beige
          300: '#e0d0b7',  // Medium beige
          400: '#d1b894',  // Light brown
          500: '#b8956f',  // Medium brown
          600: '#9d7c56',  // Dark brown
          700: '#7d5e3f',  // Darker brown
          800: '#5c4230',  // Deep brown
          900: '#3d2b1f',  // Darkest brown
        },
        // Neutral grays with warm undertones
        warm: {
          50: '#fafaf9',
          100: '#f5f5f4',
          200: '#e7e5e4',
          300: '#d6d3d1',
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
          700: '#44403c',
          800: '#292524',
          900: '#1c1917',
        }
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        'display': ['Playfair Display', 'Georgia', 'serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.875rem', { lineHeight: '1.6' }],
        'base': ['1rem', { lineHeight: '1.6' }],
        'lg': ['1.125rem', { lineHeight: '1.6' }],
        'xl': ['1.25rem', { lineHeight: '1.5' }],
        '2xl': ['1.5rem', { lineHeight: '1.4' }],
        '3xl': ['1.875rem', { lineHeight: '1.3' }],
        '4xl': ['2.25rem', { lineHeight: '1.2' }],
        '5xl': ['3rem', { lineHeight: '1.1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      }
    },
  },
  plugins: [],
};