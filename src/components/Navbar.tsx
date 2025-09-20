import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Fade,
} from '@mui/material';
import {
  Menu as MenuIcon,
  KeyboardArrowDown,
  Code,
  Work,
  Person,
  Email,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Navbar: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState<null | HTMLElement>(null);
  const [servicesMenuAnchor, setServicesMenuAnchor] = useState<null | HTMLElement>(null);

  const services = [
    'Frontend Development',
    'Backend Development',
    'Full-Stack Solutions',
    'Database Design',
    'API Development',
    'Performance Optimization',
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuAnchor(null);
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        background: 'rgba(10, 10, 10, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(220, 38, 38, 0.1)',
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              background: 'linear-gradient(45deg, #DC2626, #EF4444)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              cursor: 'pointer',
            }}
            onClick={() => scrollToSection('hero')}
          >
            Mishin
          </Typography>
        </motion.div>

        {/* Desktop Navigation */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Button
                color="inherit"
                startIcon={<Person />}
                onClick={() => scrollToSection('about')}
                sx={{ mx: 1 }}
              >
                About
              </Button>
              
              <Button
                color="inherit"
                endIcon={<KeyboardArrowDown />}
                onMouseEnter={(e) => setServicesMenuAnchor(e.currentTarget)}
                sx={{ mx: 1 }}
              >
                Services
              </Button>
              
              <Button
                color="inherit"
                startIcon={<Work />}
                onClick={() => scrollToSection('portfolio')}
                sx={{ mx: 1 }}
              >
                Portfolio
              </Button>
              
              <Button
                color="inherit"
                startIcon={<Code />}
                onClick={() => scrollToSection('experience')}
                sx={{ mx: 1 }}
              >
                Experience
              </Button>
              
              <Button
                variant="contained"
                startIcon={<Email />}
                onClick={() => scrollToSection('contact')}
                sx={{ ml: 2 }}
              >
                Contact
              </Button>
            </Box>
          </motion.div>
        )}

        {/* Mobile Menu Button */}
        {isMobile && (
          <IconButton
            color="inherit"
            onClick={(e) => setMobileMenuAnchor(e.currentTarget)}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Services Dropdown Menu */}
        <Menu
          anchorEl={servicesMenuAnchor}
          open={Boolean(servicesMenuAnchor)}
          onClose={() => setServicesMenuAnchor(null)}
          onMouseLeave={() => setServicesMenuAnchor(null)}
          TransitionComponent={Fade}
          sx={{
            '& .MuiPaper-root': {
              background: 'rgba(26, 26, 26, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(220, 38, 38, 0.2)',
              mt: 1,
            },
          }}
        >
          {services.map((service, index) => (
            <MenuItem 
              key={service}
              onClick={() => {
                setServicesMenuAnchor(null);
                scrollToSection('services');
              }}
              sx={{
                '&:hover': {
                  backgroundColor: 'rgba(220, 38, 38, 0.1)',
                },
              }}
            >
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                {service}
              </motion.div>
            </MenuItem>
          ))}
        </Menu>

        {/* Mobile Menu */}
        <Menu
          anchorEl={mobileMenuAnchor}
          open={Boolean(mobileMenuAnchor)}
          onClose={() => setMobileMenuAnchor(null)}
          sx={{
            '& .MuiPaper-root': {
              background: 'rgba(26, 26, 26, 0.95)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(220, 38, 38, 0.2)',
              mt: 1,
              minWidth: 200,
            },
          }}
        >
          {['About', 'Services', 'Portfolio', 'Experience', 'Contact'].map((item) => (
            <MenuItem
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              sx={{
                '&:hover': {
                  backgroundColor: 'rgba(220, 38, 38, 0.1)',
                },
              }}
            >
              {item}
            </MenuItem>
          ))}
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;