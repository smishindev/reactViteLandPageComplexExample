import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Avatar,
  Chip,
  useTheme,
} from '@mui/material';
import {
  Download,
  Email,
  GitHub,
  LinkedIn,
  Code,
  DataObject,
  Speed,
} from '@mui/icons-material';
import { motion, useAnimation } from 'framer-motion';
import Typewriter from 'typewriter-effect';

const HeroSection: React.FC = () => {
  const theme = useTheme();
  const controls = useAnimation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const technologies = [
    'React', 'TypeScript', 'Redux', 'C#', '.NET', 
    'ASP.NET', 'SQL', 'Node.js', 'Azure', 'MongoDB'
  ];

  useEffect(() => {
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 1, delay: 0.5 }
    });

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [controls]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="hero"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        pt: 8,
      }}
    >
      {/* Animated Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(220, 38, 38, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(220, 38, 38, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 20% 80%, rgba(220, 38, 38, 0.03) 0%, transparent 50%)
          `,
          transition: 'background 0.3s ease',
        }}
      />

      {/* Floating Code Elements */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.3, 0],
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8,
            delay: i * 1.5,
            repeat: Infinity,
            repeatDelay: 5,
          }}
          style={{
            position: 'absolute',
            top: `${20 + (i * 15)}%`,
            left: `${10 + (i * 15)}%`,
            fontSize: '24px',
            color: 'rgba(220, 38, 38, 0.3)',
          }}
        >
          {['</', '{', '}', '[]', '()', '=>'][i]}
        </motion.div>
      ))}

      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: 'center', gap: 4 }}>
          <Box sx={{ flex: { xs: '1 1 auto', md: '0 0 58%' } }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              {/* Greeting */}
              <Typography
                variant="h6"
                sx={{
                  color: theme.palette.primary.main,
                  fontWeight: 600,
                  mb: 2,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <motion.div
                  animate={{ rotate: [0, 20, -20, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  👋
                </motion.div>
                Hello, I'm
              </Typography>

              {/* Name */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', md: '4rem' },
                  fontWeight: 800,
                  mb: 2,
                  background: 'linear-gradient(45deg, #FFFFFF 30%, #DC2626 70%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Mishin
              </Typography>

              {/* Animated Role */}
              <Box sx={{ mb: 3, height: 60 }}>
                <Typography
                  variant="h4"
                  sx={{
                    fontSize: { xs: '1.5rem', md: '2rem' },
                    fontWeight: 600,
                    color: theme.palette.text.secondary,
                  }}
                >
                  I'm a{' '}
                  <Box
                    component="span"
                    sx={{
                      color: theme.palette.primary.main,
                      fontWeight: 700,
                    }}
                  >
                    <Typewriter
                      options={{
                        strings: [
                          'Full-Stack Developer',
                          'React Expert',
                          'TypeScript Specialist',
                          '.NET Developer',
                          'Frontend Architect',
                          'Problem Solver',
                        ],
                        autoStart: true,
                        loop: true,
                        delay: 75,
                        deleteSpeed: 50,
                      }}
                    />
                  </Box>
                </Typography>
              </Box>

              {/* Description */}
              <Typography
                variant="body1"
                sx={{
                  fontSize: '1.2rem',
                  mb: 4,
                  color: theme.palette.text.secondary,
                  maxWidth: 600,
                  lineHeight: 1.8,
                }}
              >
                Passionate about creating exceptional digital experiences with modern technologies.
                Specializing in React, TypeScript, .NET, and building scalable full-stack applications
                that drive business success.
              </Typography>

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap' }}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Email />}
                    onClick={() => scrollToSection('contact')}
                    sx={{ minWidth: 160 }}
                  >
                    Hire Me
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outlined"
                    size="large"
                    startIcon={<Download />}
                    onClick={() => scrollToSection('portfolio')}
                    sx={{ minWidth: 160 }}
                  >
                    View Work
                  </Button>
                </motion.div>
              </Box>

              {/* Tech Stack Chips */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {technologies.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1 + index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <Chip
                      label={tech}
                      sx={{
                        background: 'rgba(220, 38, 38, 0.1)',
                        border: '1px solid rgba(220, 38, 38, 0.3)',
                        color: theme.palette.primary.main,
                        fontWeight: 600,
                        '&:hover': {
                          background: 'rgba(220, 38, 38, 0.2)',
                          transform: 'translateY(-2px)',
                        },
                        transition: 'all 0.3s ease',
                      }}
                    />
                  </motion.div>
                ))}
              </Box>
            </motion.div>
          </Box>

          <Box sx={{ flex: { xs: '1 1 auto', md: '0 0 42%' } }}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  position: 'relative',
                }}
              >
                {/* Profile Image Container */}
                <Box
                  sx={{
                    position: 'relative',
                    width: { xs: 280, md: 350 },
                    height: { xs: 280, md: 350 },
                  }}
                >
                  {/* Animated Ring */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{
                      position: 'absolute',
                      top: -20,
                      left: -20,
                      right: -20,
                      bottom: -20,
                      border: '3px solid transparent',
                      borderTopColor: theme.palette.primary.main,
                      borderRadius: '50%',
                    }}
                  />

                  {/* Profile Avatar */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Avatar
                      src="/api/placeholder/350/350"
                      alt="Mishin - Full Stack Developer"
                      sx={{
                        width: '100%',
                        height: '100%',
                        border: `4px solid ${theme.palette.primary.main}`,
                        background: 'linear-gradient(135deg, #1A1A1A 0%, #2A2A2A 100%)',
                        fontSize: '4rem',
                        fontWeight: 700,
                      }}
                    >
                      M
                    </Avatar>
                  </motion.div>

                  {/* Floating Icons */}
                  {[
                    { icon: <Code />, position: { top: '10%', right: '5%' } },
                    { icon: <DataObject />, position: { bottom: '20%', left: '5%' } },
                    { icon: <Speed />, position: { top: '50%', right: '-10%' } },
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 2 + index * 0.3 }}
                      style={{
                        position: 'absolute',
                        ...item.position,
                        background: 'rgba(220, 38, 38, 0.1)',
                        backdropFilter: 'blur(10px)',
                        borderRadius: '50%',
                        width: 50,
                        height: 50,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(220, 38, 38, 0.3)',
                        color: theme.palette.primary.main,
                      }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 15, -15, 0] }}
                        transition={{ duration: 3, repeat: Infinity, delay: index }}
                      >
                        {item.icon}
                      </motion.div>
                    </motion.div>
                  ))}
                </Box>
              </Box>
            </motion.div>
          </Box>
        </Box>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              gap: 3,
              mt: 8,
            }}
          >
            {[
              { icon: <GitHub />, label: 'GitHub' },
              { icon: <LinkedIn />, label: 'LinkedIn' },
              { icon: <Email />, label: 'Email' },
            ].map((social) => (
              <motion.div
                key={social.label}
                whileHover={{ scale: 1.2, y: -5 }}
                whileTap={{ scale: 0.9 }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    borderRadius: '50%',
                    background: 'rgba(220, 38, 38, 0.1)',
                    border: '1px solid rgba(220, 38, 38, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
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
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{
            position: 'absolute',
            bottom: 30,
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <Box
              sx={{
                width: 30,
                height: 50,
                border: `2px solid ${theme.palette.primary.main}`,
                borderRadius: 15,
                position: 'relative',
                cursor: 'pointer',
              }}
              onClick={() => scrollToSection('about')}
            >
              <Box
                sx={{
                  width: 4,
                  height: 8,
                  background: theme.palette.primary.main,
                  borderRadius: 2,
                  position: 'absolute',
                  top: 8,
                  left: '50%',
                  transform: 'translateX(-50%)',
                }}
              />
            </Box>
          </motion.div>
        </motion.div>
      </Container>
    </Box>
  );
};

export default HeroSection;