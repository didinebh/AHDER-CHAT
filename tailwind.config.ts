import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Razer-inspired color palette
        'razer': {
          black: '#000000',
          'dark-gray': '#0a0a0a',
          'slate-gray': '#121212',
          'charcoal': '#1a1a1a',
          'border': '#2a2a2a',
          green: '#39FF14',
          'green-dark': '#2ecc12',
          'green-glow': 'rgba(57, 255, 20, 0.5)',
        },
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        blogh: ['Blogh', 'Orbitron', 'Rajdhani', 'sans-serif'],
      },
      boxShadow: {
        'neon': '0 0 5px #39FF14, 0 0 10px #39FF14, 0 0 20px #39FF14',
        'neon-sm': '0 0 2px #39FF14, 0 0 5px #39FF14',
        'neon-lg': '0 0 10px #39FF14, 0 0 20px #39FF14, 0 0 40px #39FF14',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'glass': 'linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(18, 18, 18, 0.9) 100%)',
      },
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'fade-in': 'fade-in 0.3s ease-out',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px #39FF14, 0 0 10px #39FF14' },
          '50%': { boxShadow: '0 0 10px #39FF14, 0 0 20px #39FF14, 0 0 30px #39FF14' },
        },
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
