export const whiteTheme = {
  colors: {
    background: '#FFFFFF',
    primary: '#D73323',
    text: '#111111',
    textSecondary: '#666666',
    border: '#EAEAEA',
  },
  typography: {
    heading: {
      fontFamily: "'Bebas Neue', sans-serif",
      fontWeight: '400',
      letterSpacing: '0.02em',
      textTransform: 'uppercase',
    },
    body: {
      fontFamily: "'Inter', sans-serif",
      fontWeight: '400',
    },
  },
  spacing: {
    section: '6rem',
    container: '1.5rem',
  },
  breakpoints: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
} as const

export type Theme = typeof whiteTheme