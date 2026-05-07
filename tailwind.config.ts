import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#0E0F11',
          surface: '#191A1C',
          elevated: '#1F2023',
          card: '#232427'
        },
        line: {
          DEFAULT: '#2A2B2F',
          strong: '#3A3B40'
        },
        ink: {
          DEFAULT: '#FAFAFA',
          dim: '#A1A1AA',
          mute: '#6B6B70'
        },
        loan: {
          DEFAULT: '#129916',
          dim: '#157418',
          tint: '#A6F3A8',
          bright: '#05DF72'
        },
        macro: {
          protein: '#CA9345',
          carbs: '#47B9D3',
          fat: '#E3E865'
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-body)', 'system-ui', 'sans-serif']
      },
      borderRadius: {
        DEFAULT: '14px',
        xl: '18px',
        '2xl': '22px',
        '3xl': '28px'
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(18, 153, 22, 0.4), 0 12px 40px -8px rgba(18, 153, 22, 0.45)',
        card: '0 1px 0 rgba(255,255,255,0.04) inset, 0 12px 40px -16px rgba(0,0,0,0.6)'
      },
      backgroundImage: {
        'mesh-loan':
          'radial-gradient(at 20% 0%, rgba(18,153,22,0.18) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(5,223,114,0.10) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(166,243,168,0.06) 0px, transparent 60%)'
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' }
        }
      },
      animation: {
        'fade-up': 'fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        shimmer: 'shimmer 2s linear infinite'
      }
    }
  },
  plugins: []
};

export default config;
