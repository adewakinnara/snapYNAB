import type { Config } from 'tailwindcss';

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'primary-fixed': '#86fb94',
        'secondary-container': '#242fc1',
        'secondary-fixed-dim': '#bec2ff',
        'surface-container-low': '#181931',
        primary: '#6ade7b',
        'primary-container': '#36ad51',
        'surface-dim': '#101128',
        'outline-variant': '#3e4a3d',
        'tertiary-container': '#c19000',
        'on-tertiary-container': '#3f2d00',
        outline: '#889485',
        'surface-container-lowest': '#0b0c23',
        'on-surface': '#e1e0ff',
        tertiary: '#f7be30',
        secondary: '#bec2ff',
        'surface-container-highest': '#32334b',
        'surface-container-high': '#272840',
        surface: '#101128',
        'surface-variant': '#32334b',
        background: '#101128',
        error: '#ffb4ab',
        'on-primary-container': '#003911',
        'surface-container': '#1c1d35',
        'on-background': '#e1e0ff',
        'on-surface-variant': '#bdcab9'
      },
      fontFamily: {
        sans: ['Hanken Grotesk', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'headline-lg': ['Hanken Grotesk', 'sans-serif'],
        'headline-md': ['Hanken Grotesk', 'sans-serif'],
        'body-lg': ['Hanken Grotesk', 'sans-serif'],
        'body-md': ['Hanken Grotesk', 'sans-serif'],
        'label-md': ['Hanken Grotesk', 'sans-serif'],
        'data-mono': ['Hanken Grotesk', 'sans-serif']
      },
      fontSize: {
        'headline-lg': ['28px', { lineHeight: '36px', fontWeight: '700' }],
        'headline-md': ['20px', { lineHeight: '28px', fontWeight: '600' }],
        'body-lg': ['16px', { lineHeight: '24px', fontWeight: '400' }],
        'body-md': ['14px', { lineHeight: '20px', fontWeight: '400' }],
        'label-md': ['12px', { lineHeight: '16px', fontWeight: '600' }],
        'data-mono': ['14px', { lineHeight: '20px', fontWeight: '500' }]
      },
      borderRadius: {
        DEFAULT: '0.125rem',
        lg: '0.25rem',
        xl: '0.5rem',
        full: '0.75rem'
      },
      spacing: {
        'space-xs': '0.25rem',
        'space-sm': '0.5rem',
        'space-md': '1rem',
        'space-lg': '1.5rem',
        'sidebar-width': '260px',
        'row-height': '40px'
      }
    }
  },
  plugins: []
} satisfies Config;
