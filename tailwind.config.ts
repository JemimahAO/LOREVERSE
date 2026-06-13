import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary brand colors from visual bible
        'gold-primary': '#D6A84F',
        'violet-primary': '#8120F7',
        'violet-light': '#A855F7',
        'blue-accent': '#1A5B82',
        'rose-accent': '#E84F5C',
        // Neutrals
        'abyss': '#0A0E1A',
        'abyss-light': '#1A1F2E',
        'deep-slate': '#2D3142',
        'charcoal': '#3D4557',
        'smoke': '#6B7280',
        'ivory': '#F5F3ED',
        // Glass effects
        'glass-dark': 'rgba(26, 31, 46, 0.4)',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'body': ['Inter', 'sans-serif'],
      },
      fontSize: {
        'xs': ['12px', '1.4'],
        'sm': ['14px', '1.5'],
        'base': ['16px', '1.5'],
        'lg': ['18px', '1.6'],
        'xl': ['20px', '1.6'],
        '2xl': ['24px', '1.4'],
        '3xl': ['32px', '1.3'],
        '4xl': ['40px', '1.2'],
        '5xl': ['48px', '1.1'],
      },
      spacing: {
        'gutter': '24px',
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      boxShadow: {
        'gold-glow': '0 0 20px rgba(214, 168, 79, 0.3)',
        'violet-glow': '0 0 24px rgba(129, 32, 247, 0.4)',
        'glass': '0 8px 32px rgba(0, 0, 0, 0.3)',
        'card': '0 4px 16px rgba(0, 0, 0, 0.4)',
      },
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #D6A84F, #B8904F)',
        'gradient-violet': 'linear-gradient(135deg, #8120F7, #6B1FD4)',
      },
    },
  },
  plugins: [],
}
export default config
