/**
 * HOLE Foundation - Shared Design Tokens
 * Real Truth 1.03 Design System
 *
 * These tokens are used across both theholetruth.org and theholefoundation sites.
 * The sites use inverse themes (dark vs light) but share the same color palette.
 */

export const colors = {
  // Primary Brand Color - Democracy Blue
  democracy: {
    DEFAULT: '#1e3a8a',
    50: '#f9f9ff',
    100: '#d4d6ff',
    200: '#bbbfff',
    300: '#a3a9ff',
    400: '#8c94ee',
    500: '#757fd8',  // Interactive elements
    600: '#5f6bc1',
    700: '#4a58a9',
    800: '#364590',
    900: '#243474',
    950: '#152457',
  },

  // Surface Color - UI Backgrounds
  surface: {
    DEFAULT: '#172144',
    50: '#fbfdff',
    100: '#d8daff',
    200: '#c1c3ed',
    300: '#aaaed9',
    400: '#9498c4',
    500: '#7f83ae',
    600: '#6b6f99',
    700: '#575c83',
    800: '#44496d',
    900: '#323756',
    950: '#22263f',  // Dark theme background (theholetruth.org)
  },

  // Semantic - Transparency Green (Success)
  transparency: {
    DEFAULT: '#6f9200',
    50: '#f6ff9c',
    100: '#d0e869',
    200: '#b7d249',
    300: '#9ebd27',
    400: '#86a700',
    500: '#6f9200',
    600: '#597d00',
    700: '#456900',
    800: '#345500',
    900: '#274100',
    950: '#1f2e00',
  },

  // Semantic - AI Orange (Warning)
  ai: {
    DEFAULT: '#f04d10',
    50: '#ffdca8',
    100: '#ffb27a',
    200: '#ff985d',
    300: '#ff7e43',
    400: '#ff652a',
    500: '#f04d10',
    600: '#d63500',
    700: '#ba1d00',
    800: '#9d0000',
    900: '#7f0000',
    950: '#600000',
  },

  // Neutrals - Black
  black: {
    DEFAULT: '#191a1c',
    50: '#feffff',
    100: '#dcdddf',
    200: '#c5c6c9',
    300: '#afb1b3',
    400: '#9a9b9e',
    500: '#858689',
    600: '#717274',
    700: '#5d5e61',
    800: '#4a4b4d',
    900: '#38393b',
    950: '#272829',
  },

  // Neutrals - Off-White
  white: {
    DEFAULT: '#fdfdf6',
    50: '#fffffa',
    100: '#ddddd7',
    200: '#c7c7c1',
    300: '#b1b1ab',
    400: '#9b9b95',
    500: '#878780',
    600: '#72726c',
    700: '#5f5f59',
    800: '#4c4c47',
    900: '#393935',
    950: '#282824',
  },

  // Neutrals - Warm Grey
  gray: {
    DEFAULT: '#726e6e',
    50: '#fffefe',
    100: '#e0dcdc',
    200: '#c9c5c5',
    300: '#b4b0b0',
    400: '#9e9a9a',
    500: '#898585',
    600: '#757171',
    700: '#615d5d',
    800: '#4e4b4b',
    900: '#3b3838',
    950: '#2a2727',
  },
} as const;

export const typography = {
  fontFamily: {
    heading: ['AgencyFB', 'Arial', 'sans-serif'],
    body: ['Muller Next', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
    mono: ['Martian Mono Variable', 'Courier New', 'monospace'],
  },
  fontSize: {
    display: ['96px', { lineHeight: '120px', letterSpacing: '-2%' }],
    h1: ['60px', { lineHeight: '72px', letterSpacing: '-2%' }],
    h2: ['48px', { lineHeight: '60px', letterSpacing: '-2%' }],  // UPPERCASE
    h3: ['36px', { lineHeight: '44px', letterSpacing: '-2%' }],
    h4: ['30px', { lineHeight: '38px' }],
    h5: ['24px', { lineHeight: '32px' }],
    h6: ['20px', { lineHeight: '28px' }],
    lg: ['18px', { lineHeight: '28px' }],
    base: ['16px', { lineHeight: '24px' }],
    sm: ['14px', { lineHeight: '22px' }],
    xs: ['12px', { lineHeight: '20px' }],
  },
} as const;

export const spacing = {
  xs: '0.25rem',   // 4px
  sm: '0.5rem',    // 8px
  md: '1rem',      // 16px
  lg: '1.5rem',    // 24px
  xl: '2rem',      // 32px
  '2xl': '3rem',   // 48px
  '3xl': '4rem',   // 64px
  '4xl': '6rem',   // 96px
} as const;

export const borderRadius = {
  sm: '0.125rem',   // 2px
  base: '0.25rem',  // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  xl: '0.75rem',    // 12px
  '2xl': '1rem',    // 16px
  '3xl': '1.5rem',  // 24px
  full: '9999px',
} as const;

export const shadows = {
  xs: '0px 1px 2px 0px rgba(16, 24, 40, 0.05)',
  sm: '0px 1px 3px 0px rgba(16, 24, 40, 0.1), 0px 1px 2px 0px rgba(16, 24, 40, 0.06)',
  md: '0px 4px 8px -2px rgba(16, 24, 40, 0.1), 0px 2px 4px -2px rgba(16, 24, 40, 0.06)',
  lg: '0px 4px 6px -2px rgba(16, 24, 40, 0.03), 0px 12px 16px -4px rgba(16, 24, 40, 0.08)',
  xl: '0px 8px 8px -4px rgba(16, 24, 40, 0.03), 0px 20px 24px -4px rgba(16, 24, 40, 0.08)',
  '2xl': '0px 24px 48px -12px rgba(16, 24, 40, 0.18)',
  '3xl': '0px 32px 64px -12px rgba(16, 24, 40, 0.14)',
} as const;

/**
 * Usage Guidelines:
 *
 * theholetruth.org (Dark Theme - Publication):
 * - Background: surface[950] (#22263f)
 * - Text: white.DEFAULT (#fdfdf6)
 * - Primary actions: democracy[500] (#757fd8)
 * - Success: transparency[500] (#6f9200)
 * - Warning/AI: ai[500] (#f04d10)
 *
 * theholefoundation (Light Theme - Organization):
 * - Background: surface[50] (#fbfdff) or white.DEFAULT (#fdfdf6)
 * - Text: black.DEFAULT (#191a1c)
 * - Primary actions: democracy[500] (#757fd8)
 * - Success: transparency[500] (#6f9200)
 * - Warning/AI: ai[500] (#f04d10)
 */
