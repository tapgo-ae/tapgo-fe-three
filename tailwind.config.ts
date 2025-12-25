import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      
      fontSize: {
        xs: ['0.6875rem', { lineHeight: '1rem' }],      
        sm: ['0.8125rem', { lineHeight: '1.25rem' }],   
        base: ['0.9375rem', { lineHeight: '1.5rem' }],  
        lg: ['1.0625rem', { lineHeight: '1.625rem' }],  
        xl: ['1.1875rem', { lineHeight: '1.75rem' }],   
        '2xl': ['1.4375rem', { lineHeight: '2rem' }],   
        '3xl': ['1.75rem', { lineHeight: '2.25rem' }],  
        '4xl': ['2.125rem', { lineHeight: '2.5rem' }],  
        '5xl': ['2.5rem', { lineHeight: '1' }],         
        '6xl': ['3rem', { lineHeight: '1' }],           
      },
      
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace'],
      },
      
      spacing: {
        '18': '4.5rem',  
        '22': '5.5rem',  
      },
      
      borderRadius: {
        'sm': '0.25rem',   
        'DEFAULT': '0.375rem', 
        'md': '0.375rem',  
        'lg': '0.5rem',    
        'xl': '0.625rem',  
        '2xl': '0.75rem',  
        '3xl': '1rem',     
      },
      
      colors: {
        primary: {
          DEFAULT: 'var(--primary)',
          dark: 'var(--primary-dark)',
          50: '#faf5ff',
          100: '#f3e8ff',
          200: '#e9d5ff',
          300: '#d8b4fe',
          400: '#c084fc',
          500: '#a855f7',
          600: '#9333ea',
          700: '#7e22ce',
          800: '#6b21a8',
          900: '#581c87',
        },
        success: {
          DEFAULT: 'var(--success)',
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      
      boxShadow: {
        'sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        'DEFAULT': '0 1px 3px 0 rgb(0 0 0 / 0.1)',
        'md': '0 2px 4px -1px rgb(0 0 0 / 0.1)',
        'lg': '0 4px 6px -1px rgb(0 0 0 / 0.1)',
        'xl': '0 8px 10px -2px rgb(0 0 0 / 0.1)',
      },
      
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};

export default config;