/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        brand: {
          pink: '#F9A8D4',
          violet: '#C4B5FD',
          blue: '#93C5FD',
          cyan: '#67E8F9',
          accent: '#F5B942',
        },
      },
      boxShadow: {
        glass: '0 8px 32px rgba(10, 5, 20, 0.08)',
        'glass-lg': '0 24px 70px rgba(10, 5, 20, 0.14)',
        'glow-pink': '0 0 60px -10px rgba(249, 168, 212, 0.6)',
        'glow-violet': '0 0 60px -10px rgba(196, 181, 253, 0.6)',
        'glow-cyan': '0 0 60px -10px rgba(103, 232, 249, 0.5)',
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        'float-slow': 'float 12s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
      },
    },
  },
  plugins: [],
}