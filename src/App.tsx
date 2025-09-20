import React from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from '@mui/material';
import { darkTheme } from './theme';
import {
  Navbar,
  HeroSection,
  SkillsSection,
  PortfolioSection,
  ExperienceTimeline,
  StatsSection,
  TestimonialsSection,
  ContactSection,
  Footer,
} from './components';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh',
        background: `
          radial-gradient(circle at 20% 20%, rgba(220, 38, 38, 0.1) 0%, transparent 50%),
          radial-gradient(circle at 80% 80%, rgba(220, 38, 38, 0.05) 0%, transparent 50%),
          linear-gradient(180deg, #0A0A0A 0%, #1A1A1A 100%)
        `,
        backgroundAttachment: 'fixed',
      }}>
        <Navbar />
        <HeroSection />
        <SkillsSection />
        <StatsSection />
        <PortfolioSection />
        <ExperienceTimeline />
        <TestimonialsSection />
        <ContactSection />
        <Footer />
      </Box>
    </ThemeProvider>
  );
};

export default App;
