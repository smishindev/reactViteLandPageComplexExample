import React from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  useTheme,
} from '@mui/material';
import {
  GitHub,
  LinkedIn,
  Email,
  ArrowUpward,
} from '@mui/icons-material';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const theme = useTheme();
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: <GitHub />,
      name: 'GitHub',
      url: 'https://github.com',
    },
    {
      icon: <LinkedIn />,
      name: 'LinkedIn',
      url: 'https://linkedin.com',
    },
    {
      icon: <Email />,
      name: 'Email',
      url: 'mailto:mishin@example.com',
    },
  ];

  return (
    <Box
      sx={{
        background: 'linear-gradient(180deg, rgba(26, 26, 26, 0.9) 0%, rgba(10, 10, 10, 1) 100%)',
        borderTop: '1px solid rgba(220, 38, 38, 0.2)',
        py: 6,
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 4,
          }}
        >
          {/* Logo and Description */}
          <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 700,
                background: 'linear-gradient(45deg, #DC2626, #EF4444)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                mb: 2,
              }}
            >
              Mishin
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 300 }}>
              Full-Stack Developer crafting exceptional digital experiences with modern technologies
            </Typography>
          </Box>

          {/* Social Links */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            {socialLinks.map((social, index) => (
              <motion.div
                key={social.name}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Box
                  component="a"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '50%',
                    background: 'rgba(220, 38, 38, 0.1)',
                    border: '1px solid rgba(220, 38, 38, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: theme.palette.primary.main,
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      background: 'rgba(220, 38, 38, 0.2)',
                      borderColor: theme.palette.primary.main,
                    },
                  }}
                >
                  {social.icon}
                </Box>
              </motion.div>
            ))}
          </Box>

          {/* Scroll to Top Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={scrollToTop}
              variant="outlined"
              startIcon={<ArrowUpward />}
              sx={{
                borderRadius: 25,
                px: 3,
                py: 1,
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
                '&:hover': {
                  borderColor: theme.palette.secondary.main,
                  backgroundColor: 'rgba(220, 38, 38, 0.1)',
                },
              }}
            >
              Back to Top
            </Button>
          </motion.div>
        </Box>

        {/* Copyright */}
        <Box
          sx={{
            textAlign: 'center',
            mt: 6,
            pt: 4,
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © {currentYear} Mishin. All rights reserved. Built with React, TypeScript, and Material-UI.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;