import { createTheme } from '@mui/material/styles';

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#DC2626', // Red
      dark: '#B91C1C',
      light: '#F87171',
    },
    secondary: {
      main: '#EF4444',
      dark: '#DC2626',
      light: '#FCA5A5',
    },
    background: {
      default: '#0A0A0A', // Deep black
      paper: '#1A1A1A', // Dark gray
    },
    text: {
      primary: '#FFFFFF',
      secondary: '#B3B3B3',
    },
    error: {
      main: '#FF4444',
    },
    warning: {
      main: '#FFA500',
    },
    success: {
      main: '#00FF88',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '3.5rem',
      fontWeight: 700,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontSize: '2.8rem',
      fontWeight: 600,
      letterSpacing: '-0.02em',
    },
    h3: {
      fontSize: '2.2rem',
      fontWeight: 600,
    },
    h4: {
      fontSize: '1.8rem',
      fontWeight: 500,
    },
    body1: {
      fontSize: '1.1rem',
      lineHeight: 1.6,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontSize: '1rem',
          fontWeight: 600,
          padding: '12px 24px',
        },
        contained: {
          background: 'linear-gradient(45deg, #DC2626 30%, #EF4444 90%)',
          boxShadow: '0 4px 20px 0 rgba(220, 38, 38, 0.3)',
          '&:hover': {
            background: 'linear-gradient(45deg, #B91C1C 30%, #DC2626 90%)',
            boxShadow: '0 8px 25px 0 rgba(220, 38, 38, 0.4)',
          },
        },
        outlined: {
          borderColor: '#DC2626',
          color: '#DC2626',
          '&:hover': {
            borderColor: '#EF4444',
            backgroundColor: 'rgba(220, 38, 38, 0.1)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)',
          border: '1px solid rgba(220, 38, 38, 0.1)',
          borderRadius: 12,
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 20px 40px rgba(220, 38, 38, 0.15)',
            border: '1px solid rgba(220, 38, 38, 0.3)',
          },
        },
      },
    },
  },
});