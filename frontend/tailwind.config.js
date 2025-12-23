/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)', // cyan-400
          foreground: 'var(--color-primary-foreground)' // gray-950
        },
        secondary: {
          DEFAULT: 'var(--color-secondary)', // blue-950
          foreground: 'var(--color-secondary-foreground)' // gray-200
        },
        accent: {
          DEFAULT: 'var(--color-accent)', // pink-600
          foreground: 'var(--color-accent-foreground)' // white
        },
        background: 'var(--color-background)', // gray-950
        foreground: 'var(--color-foreground)', // gray-200
        card: {
          DEFAULT: 'var(--color-card)', // blue-900
          foreground: 'var(--color-card-foreground)' // gray-200
        },
        popover: {
          DEFAULT: 'var(--color-popover)', // blue-900
          foreground: 'var(--color-popover-foreground)' // gray-200
        },
        muted: {
          DEFAULT: 'var(--color-muted)', // blue-900
          foreground: 'var(--color-muted-foreground)' // gray-400
        },
        border: 'var(--color-border)', // cyan-400
        input: 'var(--color-input)', // blue-900
        ring: 'var(--color-ring)', // cyan-400
        destructive: {
          DEFAULT: 'var(--color-destructive)', // red-500
          foreground: 'var(--color-destructive-foreground)' // white
        },
        success: {
          DEFAULT: 'var(--color-success)', // green-400
          foreground: 'var(--color-success-foreground)' // gray-950
        },
        warning: {
          DEFAULT: 'var(--color-warning)', // amber-500
          foreground: 'var(--color-warning-foreground)' // gray-950
        },
        error: {
          DEFAULT: 'var(--color-error)', // red-500
          foreground: 'var(--color-error-foreground)' // white
        }
      },
      fontFamily: {
        headline: ['JetBrains Mono', 'monospace'],
        body: ['Inter', 'sans-serif'],
        cta: ['Rajdhani', 'sans-serif'],
        accent: ['Orbitron', 'sans-serif']
      },
      fontSize: {
        'xs': '0.75rem',
        'sm': '0.875rem',
        'base': '1rem',
        'lg': '1.125rem',
        'xl': '1.25rem',
        '2xl': '1.5rem',
        '3xl': '1.875rem',
        '4xl': '2.25rem',
        '5xl': '3rem',
        '6xl': '3.75rem'
      },
      spacing: {
        '0': '0',
        '1': '0.25rem',
        '2': '0.5rem',
        '3': '0.75rem',
        '4': '1rem',
        '5': '1.25rem',
        '6': '1.5rem',
        '8': '2rem',
        '10': '2.5rem',
        '12': '3rem',
        '16': '4rem',
        '20': '5rem',
        '24': '6rem',
        '32': '8rem'
      },
      borderRadius: {
        'none': '0',
        'sm': '0.125rem',
        'DEFAULT': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        'full': '9999px'
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(0, 217, 255, 0.1)',
        'glow': '0 0 20px rgba(0, 217, 255, 0.1)',
        'glow-md': '0 0 30px rgba(0, 217, 255, 0.2)',
        'glow-lg': '0 0 40px rgba(0, 217, 255, 0.3)',
        'glow-xl': '0 0 60px rgba(0, 217, 255, 0.4)',
        'accent-glow': '0 0 20px rgba(255, 0, 128, 0.3)',
        'success-glow': '0 0 20px rgba(0, 255, 136, 0.3)'
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'breathe': 'breathe 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'slide-in': 'slideIn 300ms ease-out'
      },
      keyframes: {
        pulse: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' }
        },
        breathe: {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' }
        },
        glow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0, 217, 255, 0.1)' },
          '50%': { boxShadow: '0 0 40px rgba(0, 217, 255, 0.3)' }
        },
        slideIn: {
          'from': { opacity: '0', transform: 'translateY(-10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' }
        }
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'DEFAULT': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '40px'
      },
      transitionDuration: {
        '200': '200ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms'
      },
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)'
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('@tailwindcss/forms'),
    require('tailwindcss-animate')
  ]
}