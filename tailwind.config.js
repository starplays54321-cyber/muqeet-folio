/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: '#101114',
        graphite: '#191B20',
        'graphite-light': '#22252C',
        lime: {
          electric: '#C6FF4D',
          dim: '#A8DC38',
        },
        offwhite: '#F5F5F2',
        muted: '#A1A1AA',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'lime-glow': '0 0 40px -10px rgba(198, 255, 77, 0.35)',
        'lime-glow-lg': '0 0 80px -15px rgba(198, 255, 77, 0.25)',
        card: '0 20px 50px -20px rgba(0, 0, 0, 0.5)',
      },
      backgroundImage: {
        'radial-lime':
          'radial-gradient(circle at 50% 50%, rgba(198, 255, 77, 0.12), transparent 65%)',
        'grid-subtle':
          'linear-gradient(to right, rgba(245, 245, 242, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(245, 245, 242, 0.03) 1px, transparent 1px)',
      },
      animation: {
        marquee: 'marquee 28s linear infinite',
        'spin-slow': 'spin 24s linear infinite',
        'pulse-soft': 'pulseSoft 3s ease-in-out infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.6', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.08)' },
        },
      },
    },
  },
  plugins: [],
};
