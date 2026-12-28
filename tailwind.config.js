// @ts-check
const { fontFamily } = require('tailwindcss/defaultTheme')
const colors = require('tailwindcss/colors')
const { activeTheme } = require('./theme-colors')

/** @type {import("tailwindcss/types").Config } */
module.exports = {
  content: [
    './node_modules/pliny/**/*.js',
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,tsx}',
    './components/**/*.{js,ts,tsx}',
    './layouts/**/*.{js,ts,tsx}',
    './data/**/*.mdx',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      lineHeight: {
        11: '2rem',
        12: '2.25rem',
        13: '2.5rem',
        14: '2.75rem',
      },
      fontFamily: {
        sans: ['var(--font-google-sans)', ...fontFamily.sans],
        mono: ['var(--font-google-sans-code)', ...fontFamily.mono],
      },
      colors: {
        // Color palette driven by theme-colors.js — change ACTIVE_THEME there to switch
        primary: activeTheme.primary,
        secondary: activeTheme.secondary,
        gray: colors.gray,
      },
      // Used by components/self-portrait.tsx.
      keyframes: {
        simmer: {
          '0%, 100%': { transform: 'rotate(0)' },
          '25%': { transform: 'rotate(-0.9deg)' },
          '75%': { transform: 'rotate(0.9deg)' },
        },
        bubble: {
          '0%': { transform: 'translateY(0)', opacity: '0' },
          '15%, 80%': { opacity: '1' },
          '100%': { transform: 'translateY(-54px)', opacity: '0' },
        },
        steam: {
          '0%': { transform: 'translate(0, 10px)', opacity: '0' },
          '35%': { transform: 'translate(2px, 1px)', opacity: '0.8' },
          '70%': { transform: 'translate(-2px, -9px)', opacity: '0.5' },
          '100%': { transform: 'translate(1px, -18px)', opacity: '0' },
        },
      },
      animation: {
        simmer: 'simmer 0.35s ease-in-out infinite',
        bubble: 'bubble 1.5s linear infinite',
        steam: 'steam 2.4s linear infinite',
      },
      typography: ({ theme }) => ({
        DEFAULT: {
          css: {
            // Long bare URLs would otherwise widen the page on phones.
            overflowWrap: 'break-word',
            a: {
              color: theme('colors.primary.500'),
              '&:hover': {
                color: `${theme('colors.primary.600')}`,
              },
              code: { color: theme('colors.primary.400') },
            },
            'h1,h2,h3': {
              fontWeight: '500',
              letterSpacing: '-0.015em',
              scrollMarginTop: '2rem',
            },
            // The post title is the page's h1, but several posts also use h1 for sections.
            h1: {
              fontSize: '1.6em',
              lineHeight: '1.25',
              marginTop: '2em',
              marginBottom: '0.7em',
            },
            img: {
              borderRadius: theme('borderRadius.lg'),
            },
            code: {
              color: theme('colors.secondary.500'),
            },
          },
        },
        invert: {
          css: {
            a: {
              color: theme('colors.primary.400'),
              '&:hover': {
                color: `${theme('colors.primary.300')}`,
              },
              code: { color: theme('colors.primary.400') },
            },
            'h1,h2,h3,h4,h5,h6': {
              color: theme('colors.gray.100'),
            },
          },
        },
      }),
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
