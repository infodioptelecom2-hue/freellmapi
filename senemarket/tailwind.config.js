/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Palette premium inspirée du drapeau du Sénégal : vert, or, rouge.
        'sn-green': {
          50: '#EDF7F0',
          100: '#D6EEE0',
          200: '#AFDDC2',
          300: '#7CC69D',
          400: '#3EA973',
          500: '#0E8C4F',
          600: '#00853F', // vert officiel du drapeau
          700: '#0A6B34',
          800: '#0B522A',
          900: '#093B20',
          950: '#052414',
        },
        'sn-gold': {
          50: '#FFFBEB',
          100: '#FEF6C7',
          200: '#FDEB8F',
          300: '#FBDD5C',
          400: '#F9D423',
          500: '#F3C515', // or chaud, lisible sur fond vert
          600: '#D9A80D',
          700: '#B4880B',
          800: '#8F6C0D',
          900: '#755810',
        },
        'sn-red': {
          50: '#FEF2F2',
          100: '#FDE3E4',
          200: '#FBC6C8',
          300: '#F5989B',
          400: '#EE666B',
          500: '#E31B23', // rouge officiel du drapeau
          600: '#C4151D',
          700: '#A11219',
          800: '#841118',
          900: '#6E1318',
        },
        'sn-sand': {
          50: '#FBF8F3',
          100: '#F6EFE3',
          200: '#EDDFC6',
          300: '#DFC79F',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      boxShadow: {
        'sn-card': '0 1px 2px rgba(9,59,32,0.06), 0 8px 24px -12px rgba(9,59,32,0.18)',
        'sn-lift': '0 4px 8px rgba(9,59,32,0.08), 0 16px 40px -16px rgba(9,59,32,0.28)',
      },
    },
  },
  plugins: [],
};
