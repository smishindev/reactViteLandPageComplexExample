import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Avatar,
  Rating,
  IconButton,
  useTheme,
} from '@mui/material';
import {
  ArrowBackIos,
  ArrowForwardIos,
  FormatQuote,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

const TestimonialsSection: React.FC = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO',
      company: 'TechStart Solutions',
      content: 'Working with Mishin was an exceptional experience. He delivered a complex e-commerce platform that exceeded our expectations. His attention to detail and technical expertise are outstanding.',
      rating: 5,
      avatar: '/api/placeholder/150/150',
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Product Manager',
      company: 'Digital Innovations',
      content: 'Mishin transformed our outdated system into a modern, scalable application. His full-stack expertise and problem-solving skills are remarkable. Highly recommended!',
      rating: 5,
      avatar: '/api/placeholder/150/150',
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'CTO',
      company: 'CloudSync Inc.',
      content: 'Professional, reliable, and incredibly skilled. Mishin delivered our project on time and within budget. The quality of his code and attention to performance optimization is impressive.',
      rating: 5,
      avatar: '/api/placeholder/150/150',
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Startup Founder',
      company: 'InnovateLab',
      content: 'From concept to deployment, Mishin guided us through the entire development process. His expertise in React and .NET helped us build a robust platform that scales beautifully.',
      rating: 5,
      avatar: '/api/placeholder/150/150',
    },
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <Box
      id="testimonials"
      sx={{
        py: 10,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Elements */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: `
            radial-gradient(circle at 70% 30%, rgba(220, 38, 38, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 30% 70%, rgba(220, 38, 38, 0.03) 0%, transparent 50%)
          `,
        }}
      />

      <Container maxWidth="lg" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Box sx={{ textAlign: 'center', mb: 8 }}>
            <Typography
              variant="h6"
              sx={{
                color: theme.palette.primary.main,
                fontWeight: 600,
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: 2,
              }}
            >
              Client Testimonials
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 700,
                mb: 3,
                background: 'linear-gradient(45deg, #FFFFFF 30%, #DC2626 70%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              What Clients Say
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontSize: '1.2rem',
                color: theme.palette.text.secondary,
                maxWidth: 600,
                mx: 'auto',
                lineHeight: 1.8,
              }}
            >
              Don't just take my word for it. Here's what clients say about working with me.
            </Typography>
          </Box>
        </motion.div>

        {/* Testimonials Carousel */}
        <Box sx={{ maxWidth: 800, mx: 'auto', position: 'relative' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTestimonial}
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -300 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              <Card
                sx={{
                  background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(26, 26, 26, 0.8) 100%)',
                  border: '1px solid rgba(220, 38, 38, 0.2)',
                  backdropFilter: 'blur(10px)',
                  p: 4,
                  position: 'relative',
                  overflow: 'visible',
                }}
              >
                {/* Quote Icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -20,
                    left: 40,
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    background: theme.palette.primary.main,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                  }}
                >
                  <FormatQuote />
                </Box>

                <CardContent sx={{ pt: 4 }}>
                  <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Avatar
                      src={testimonials[currentTestimonial].avatar}
                      alt={testimonials[currentTestimonial].name}
                      sx={{
                        width: 100,
                        height: 100,
                        mx: 'auto',
                        mb: 3,
                        border: `4px solid ${theme.palette.primary.main}`,
                        fontSize: '2rem',
                        fontWeight: 700,
                      }}
                    >
                      {testimonials[currentTestimonial].name.split(' ').map(n => n[0]).join('')}
                    </Avatar>
                    
                    <Rating
                      value={testimonials[currentTestimonial].rating}
                      readOnly
                      sx={{
                        color: theme.palette.primary.main,
                        mb: 3,
                        '& .MuiRating-iconFilled': {
                          color: theme.palette.primary.main,
                        },
                      }}
                    />
                  </Box>

                  <Typography
                    variant="h6"
                    sx={{
                      fontStyle: 'italic',
                      textAlign: 'center',
                      mb: 4,
                      fontSize: '1.3rem',
                      lineHeight: 1.8,
                      color: theme.palette.text.primary,
                      position: 'relative',
                      '&::before, &::after': {
                        content: '""',
                        position: 'absolute',
                        width: 30,
                        height: 2,
                        background: theme.palette.primary.main,
                        top: '50%',
                        transform: 'translateY(-50%)',
                      },
                      '&::before': {
                        left: -50,
                      },
                      '&::after': {
                        right: -50,
                      },
                    }}
                  >
                    "{testimonials[currentTestimonial].content}"
                  </Typography>

                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="h6" fontWeight={700} mb={1}>
                      {testimonials[currentTestimonial].name}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {testimonials[currentTestimonial].role} at {testimonials[currentTestimonial].company}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'absolute',
              top: '50%',
              left: -80,
              right: -80,
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
            }}
          >
            <IconButton
              onClick={prevTestimonial}
              sx={{
                width: 60,
                height: 60,
                background: 'rgba(220, 38, 38, 0.1)',
                border: '1px solid rgba(220, 38, 38, 0.3)',
                backdropFilter: 'blur(10px)',
                color: theme.palette.primary.main,
                pointerEvents: 'auto',
                '&:hover': {
                  background: 'rgba(220, 38, 38, 0.2)',
                  transform: 'scale(1.1)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <ArrowBackIos />
            </IconButton>

            <IconButton
              onClick={nextTestimonial}
              sx={{
                width: 60,
                height: 60,
                background: 'rgba(220, 38, 38, 0.1)',
                border: '1px solid rgba(220, 38, 38, 0.3)',
                backdropFilter: 'blur(10px)',
                color: theme.palette.primary.main,
                pointerEvents: 'auto',
                '&:hover': {
                  background: 'rgba(220, 38, 38, 0.2)',
                  transform: 'scale(1.1)',
                },
                transition: 'all 0.3s ease',
              }}
            >
              <ArrowForwardIos />
            </IconButton>
          </Box>
        </Box>

        {/* Dots Indicator */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6, gap: 1 }}>
          {testimonials.map((_, index) => (
            <Box
              key={index}
              onClick={() => setCurrentTestimonial(index)}
              sx={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: index === currentTestimonial 
                  ? theme.palette.primary.main 
                  : 'rgba(255, 255, 255, 0.3)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                '&:hover': {
                  background: index === currentTestimonial 
                    ? theme.palette.primary.main 
                    : 'rgba(255, 255, 255, 0.5)',
                  transform: 'scale(1.2)',
                },
              }}
            />
          ))}
        </Box>

        {/* Auto-rotate Effect */}
        <Box
          sx={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            right: 0,
            height: 4,
            background: 'rgba(220, 38, 38, 0.1)',
          }}
        >
          <motion.div
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 5, repeat: Infinity }}
            style={{
              height: '100%',
              background: theme.palette.primary.main,
            }}
            onAnimationComplete={() => {
              nextTestimonial();
            }}
          />
        </Box>
      </Container>
    </Box>
  );
};

export default TestimonialsSection;