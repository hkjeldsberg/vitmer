import type { Config } from 'tailwindcss';

/**
 * VitMer — «Ekspedisjon & Naturjournal» design tokens.
 * Se design/DESIGN_PLAN.md §3, Phase 1. Fargene gjenspeiler et skrivebord
 * av kraftpapir, arkivpisider og eksponatkort, med dempede naturfarger
 * som blekkakkenter.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        /* Flater — CSS-variabler (RGB-trippel) så «kveldsmodus»
           (data-theme="dark" i globals.css) kan svinge paletten uten
           dark:-varianter overalt. <alpha-value> gir støtte for
           opacity-modifier som bg-accent-moss/10. */
        canvas: 'rgb(var(--c-canvas) / <alpha-value>)', // kraftpapir-skrivebord
        page: 'rgb(var(--c-page) / <alpha-value>)', // arkoppslag
        card: 'rgb(var(--c-card) / <alpha-value>)', // eksponatkort / laboratoriepapir

        /* Blekk */
        ink: {
          primary: 'rgb(var(--c-ink) / <alpha-value>)',
          muted: 'rgb(var(--c-ink-muted) / <alpha-value>)',
        },

        /* Naturfargede blekkakkenter */
        accent: {
          moss: 'rgb(var(--c-moss) / <alpha-value>)',
          terracotta: 'rgb(var(--c-terracotta) / <alpha-value>)',
          ochre: 'rgb(var(--c-ochre) / <alpha-value>)',
          slate: 'rgb(var(--c-slate) / <alpha-value>)',
          olive: 'rgb(var(--c-olive) / <alpha-value>)',
        },

        /* Tre til linjal og hyller */
        wood: {
          light: '#B68D5D',
          dark: '#8C6239',
        },
      },
      fontFamily: {
        /* CSS-variablene settes av next/font/google i app/layout.tsx */
        serif: ['var(--font-serif)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'Segoe UI', 'sans-serif'],
        hand: ['var(--font-hand)', 'Segoe Script', 'cursive'],
      },
      boxShadow: {
        /* Løftet ark: myk, vid diffus skygge som et kort som letter fra siden */
        paper:
          '0 1px 0 rgba(43, 35, 29, 0.06), 0 10px 24px -14px rgba(43, 35, 29, 0.35)',
        /* Stram, kort skygge som en binderskive eller bindklemme som fester seg til papiret */
        clip:
          '0 2px 3px -1px rgba(43, 35, 29, 0.35), 0 6px 10px -6px rgba(43, 35, 29, 0.25)',
        /* Tungt tre som henger over nedre kant: hyller og trelinjaler */
        shelf:
          '0 10px 16px -8px rgba(92, 62, 34, 0.55), 0 3px 5px -2px rgba(43, 35, 29, 0.3)',
      },
    },
  },
  plugins: [],
};

export default config;