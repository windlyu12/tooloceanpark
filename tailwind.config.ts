/**
 * ============================================================================
 * NEWHOMES OCEAN PARK DASHBOARD - TAILWIND CONFIGURATION
 * ============================================================================
 * 
 * @version 2.0
 * @updated 2026-01-17
 */

import type { Config } from 'tailwindcss';

const config: Config = {
  // ---------------------------------------------------------------------------
  // Content paths
  // ---------------------------------------------------------------------------
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],

  // ---------------------------------------------------------------------------
  // Dark mode
  // ---------------------------------------------------------------------------
  darkMode: 'class',

  // ---------------------------------------------------------------------------
  // Theme
  // ---------------------------------------------------------------------------
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1400px',
      },
    },

    extend: {
      // -----------------------------------------------------------------------
      // COLORS
      // -----------------------------------------------------------------------
      colors: {
        // === BRAND ===
        brand: {
          primary: {
            DEFAULT: '#2D5A27',
            light: '#3D7A37',
            dark: '#1D4A17',
          },
          accent: {
            DEFAULT: '#D4A84B',
            light: '#E4B85B',
            dark: '#C4983B',
          },
        },

        // === SECTIONS ===
        section: {
          marketing: {
            DEFAULT: '#3B82F6',
            bg: '#EFF6FF',
          },
          sales: {
            DEFAULT: '#22C55E',
            bg: '#F0FDF4',
          },
          operations: {
            DEFAULT: '#F97316',
            bg: '#FFF7ED',
          },
          management: {
            DEFAULT: '#A855F7',
            bg: '#FAF5FF',
          },
          resources: {
            DEFAULT: '#06B6D4',
            bg: '#ECFEFF',
          },
          tracking: {
            DEFAULT: '#EC4899',
            bg: '#FDF2F8',
          },
        },

        // === STATUS ===
        status: {
          success: '#10B981',
          'success-bg': '#D1FAE5',
          warning: '#F59E0B',
          'warning-bg': '#FEF3C7',
          danger: '#EF4444',
          'danger-bg': '#FEE2E2',
          info: '#3B82F6',
          'info-bg': '#DBEAFE',
        },

        // === PRIORITY ===
        priority: {
          high: '#EF4444',
          'high-bg': '#FEE2E2',
          'high-text': '#DC2626',
          medium: '#F59E0B',
          'medium-bg': '#FEF3C7',
          'medium-text': '#D97706',
          low: '#6B7280',
          'low-bg': '#F3F4F6',
          'low-text': '#4B5563',
        },

        // === SHADCN/UI COMPATIBLE ===
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',

        // === SIDEBAR ===
        sidebar: {
          DEFAULT: 'hsl(var(--sidebar))',
          foreground: 'hsl(var(--sidebar-foreground))',
          hover: 'hsl(var(--sidebar-hover))',
          active: 'hsl(var(--sidebar-active))',
          'active-foreground': 'hsl(var(--sidebar-active-foreground))',
          border: 'hsl(var(--sidebar-border))',
        },

        // === SURFACE ===
        surface: {
          DEFAULT: '#FFFFFF',
          hover: '#F5F5F4',
          active: '#E5E7EB',
          muted: '#FAFAF8',
        },
      },

      // -----------------------------------------------------------------------
      // TYPOGRAPHY
      // -----------------------------------------------------------------------
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },

      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],  // 10px
        xs: ['0.75rem', { lineHeight: '1rem' }],          // 12px
        sm: ['0.875rem', { lineHeight: '1.25rem' }],      // 14px
        base: ['1rem', { lineHeight: '1.5rem' }],         // 16px
        lg: ['1.125rem', { lineHeight: '1.75rem' }],      // 18px
        xl: ['1.25rem', { lineHeight: '1.75rem' }],       // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }],        // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],   // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],     // 36px
      },

      // -----------------------------------------------------------------------
      // SPACING
      // -----------------------------------------------------------------------
      spacing: {
        '4.5': '1.125rem',
        '5.5': '1.375rem',
        '13': '3.25rem',
        '15': '3.75rem',
        '18': '4.5rem',
        '22': '5.5rem',
        'sidebar': '240px',
        'sidebar-collapsed': '64px',
        'header': '56px',
      },

      // -----------------------------------------------------------------------
      // SIZE
      // -----------------------------------------------------------------------
      width: {
        'sidebar': '240px',
        'sidebar-collapsed': '64px',
      },
      maxWidth: {
        'content': '1200px',
      },
      height: {
        'header': '56px',
        'screen-header': 'calc(100vh - 56px)',
      },
      minHeight: {
        'screen-header': 'calc(100vh - 56px)',
      },

      // -----------------------------------------------------------------------
      // BORDER RADIUS
      // -----------------------------------------------------------------------
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        xl: 'calc(var(--radius) + 4px)',
        '2xl': 'calc(var(--radius) + 8px)',
      },

      // -----------------------------------------------------------------------
      // BOX SHADOW
      // -----------------------------------------------------------------------
      boxShadow: {
        'card': '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 1px 2px -1px rgb(0 0 0 / 0.04)',
        'card-hover': '0 4px 6px -1px rgb(0 0 0 / 0.08), 0 2px 4px -2px rgb(0 0 0 / 0.06)',
        'sidebar': '2px 0 8px -2px rgb(0 0 0 / 0.1)',
        'dropdown': '0 10px 40px -10px rgb(0 0 0 / 0.15)',
      },

      // -----------------------------------------------------------------------
      // Z-INDEX
      // -----------------------------------------------------------------------
      zIndex: {
        'sidebar': '40',
        'header': '50',
        'dropdown': '60',
        'modal': '70',
        'toast': '80',
        'tooltip': '90',
      },

      // -----------------------------------------------------------------------
      // ANIMATIONS
      // -----------------------------------------------------------------------
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'fade-in': {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        'fade-in-up': {
          from: { opacity: '0', transform: 'translateY(10px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        'slide-in-right': {
          from: { transform: 'translateX(100%)' },
          to: { transform: 'translateX(0)' },
        },
        'slide-in-left': {
          from: { transform: 'translateX(-100%)' },
          to: { transform: 'translateX(0)' },
        },
        'scale-in': {
          from: { opacity: '0', transform: 'scale(0.95)' },
          to: { opacity: '1', transform: 'scale(1)' },
        },
        'progress-fill': {
          from: { width: '0%' },
          to: { width: 'var(--progress-width)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'check': {
          '0%': { transform: 'scale(0)' },
          '50%': { transform: 'scale(1.2)' },
          '100%': { transform: 'scale(1)' },
        },
        'pulse-soft': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },

      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in': 'fade-in 0.2s ease-out',
        'fade-in-up': 'fade-in-up 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'slide-in-left': 'slide-in-left 0.3s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
        'progress-fill': 'progress-fill 0.5s ease-out forwards',
        'shimmer': 'shimmer 2s linear infinite',
        'check': 'check 0.2s ease-out',
        'pulse-soft': 'pulse-soft 2s ease-in-out infinite',
      },

      // -----------------------------------------------------------------------
      // GRID
      // -----------------------------------------------------------------------
      gridTemplateColumns: {
        'sidebar': '240px 1fr',
        'sidebar-collapsed': '64px 1fr',
        'stats': 'repeat(auto-fit, minmax(200px, 1fr))',
      },
    },
  },

  // ---------------------------------------------------------------------------
  // PLUGINS
  // ---------------------------------------------------------------------------
  plugins: [
    require('tailwindcss-animate'),
  ],
};

export default config;
