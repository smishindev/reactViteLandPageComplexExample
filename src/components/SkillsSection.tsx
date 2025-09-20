import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  LinearProgress,
  useTheme,
} from '@mui/material';
import {
  Code,
  Storage,
  Web,
  Cloud,
  DeviceHub,
  Speed,
  Security,
  Psychology,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Skill {
  name: string;
  level: number;
  icon: React.ReactNode;
  description: string;
  technologies: string[];
}

const SkillsSection: React.FC = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const skills: Skill[] = [
    {
      name: 'Frontend Development',
      level: 95,
      icon: <Web />,
      description: 'Modern React applications with TypeScript, Redux, and responsive design',
      technologies: ['React', 'TypeScript', 'Redux', 'Next.js', 'Material-UI', 'Tailwind'],
    },
    {
      name: 'Backend Development',
      level: 90,
      icon: <Storage />,
      description: '.NET Core APIs, microservices, and scalable server-side solutions',
      technologies: ['.NET Core', 'C#', 'ASP.NET', 'Entity Framework', 'SignalR', 'GraphQL'],
    },
    {
      name: 'Database Design',
      level: 85,
      icon: <DeviceHub />,
      description: 'Relational and NoSQL database architecture and optimization',
      technologies: ['SQL Server', 'PostgreSQL', 'MongoDB', 'Redis', 'Azure Cosmos', 'MySQL'],
    },
    {
      name: 'Cloud & DevOps',
      level: 80,
      icon: <Cloud />,
      description: 'Cloud deployment, containerization, and CI/CD pipelines',
      technologies: ['Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Terraform', 'nginx'],
    },
    {
      name: 'Performance',
      level: 88,
      icon: <Speed />,
      description: 'Application optimization, caching strategies, and monitoring',
      technologies: ['Performance Tuning', 'Caching', 'CDN', 'Monitoring', 'Load Balancing'],
    },
    {
      name: 'Security',
      level: 82,
      icon: <Security />,
      description: 'Authentication, authorization, and secure coding practices',
      technologies: ['JWT', 'OAuth', 'HTTPS', 'CORS', 'Input Validation', 'SQL Injection Prevention'],
    },
    {
      name: 'Architecture',
      level: 87,
      icon: <Psychology />,
      description: 'System design, microservices, and scalable architecture patterns',
      technologies: ['Microservices', 'Event-Driven', 'SOLID', 'Clean Architecture', 'DDD'],
    },
    {
      name: 'Development Tools',
      level: 92,
      icon: <Code />,
      description: 'Modern development workflow and productivity tools',
      technologies: ['VS Code', 'Git', 'Postman', 'Figma', 'Jira', 'Slack'],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 12,
      },
    },
  };

  return (
    <Box
      id="skills"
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
            radial-gradient(circle at 30% 30%, rgba(220, 38, 38, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(220, 38, 38, 0.03) 0%, transparent 50%)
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
              Expertise & Skills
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
              Technical Excellence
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
              Delivering cutting-edge solutions with modern technologies and best practices.
              From conception to deployment, I ensure every project meets the highest standards.
            </Typography>
          </Box>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                lg: 'repeat(4, 1fr)',
              },
              gap: 3,
            }}
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                variants={cardVariants}
                whileHover={{ 
                  y: -8,
                  transition: { type: "spring", stiffness: 300 } 
                }}
              >
                <Card
                  sx={{
                    height: '100%',
                    position: 'relative',
                    overflow: 'hidden',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      right: 0,
                      height: 4,
                      background: `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    },
                  }}
                >
                  <CardContent sx={{ p: 3, height: '100%', display: 'flex', flexDirection: 'column' }}>
                    {/* Icon and Title */}
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                      <Box
                        sx={{
                          width: 60,
                          height: 60,
                          borderRadius: '50%',
                          background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}20)`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          mr: 2,
                          color: theme.palette.primary.main,
                        }}
                      >
                        {skill.icon}
                      </Box>
                      <Typography variant="h6" fontWeight={700}>
                        {skill.name}
                      </Typography>
                    </Box>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: theme.palette.text.secondary,
                        mb: 3,
                        lineHeight: 1.6,
                        flexGrow: 1,
                      }}
                    >
                      {skill.description}
                    </Typography>

                    {/* Progress Bar */}
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                        <Typography variant="body2" fontWeight={600}>
                          Proficiency
                        </Typography>
                        <Typography variant="body2" color="primary">
                          {skill.level}%
                        </Typography>
                      </Box>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: '100%' } : {}}
                        transition={{ delay: 0.5 + index * 0.1, duration: 1 }}
                      >
                        <LinearProgress
                          variant="determinate"
                          value={inView ? skill.level : 0}
                          sx={{
                            height: 8,
                            borderRadius: 4,
                            backgroundColor: 'rgba(255, 255, 255, 0.1)',
                            '& .MuiLinearProgress-bar': {
                              background: `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                              borderRadius: 4,
                            },
                          }}
                        />
                      </motion.div>
                    </Box>

                    {/* Technologies */}
                    <Box>
                      <Typography variant="caption" sx={{ mb: 1, display: 'block', fontWeight: 600 }}>
                        Technologies:
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {skill.technologies.slice(0, 4).map((tech) => (
                          <Box
                            key={tech}
                            sx={{
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              background: 'rgba(220, 38, 38, 0.1)',
                              border: '1px solid rgba(220, 38, 38, 0.2)',
                              fontSize: '0.7rem',
                              fontWeight: 500,
                              color: theme.palette.primary.light,
                            }}
                          >
                            {tech}
                          </Box>
                        ))}
                        {skill.technologies.length > 4 && (
                          <Box
                            sx={{
                              px: 1,
                              py: 0.5,
                              borderRadius: 1,
                              background: 'rgba(255, 255, 255, 0.1)',
                              fontSize: '0.7rem',
                              fontWeight: 500,
                              color: theme.palette.text.secondary,
                            }}
                          >
                            +{skill.technologies.length - 4}
                          </Box>
                        )}
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </Box>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Box
            sx={{
              textAlign: 'center',
              mt: 8,
              p: 4,
              borderRadius: 3,
              background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(239, 68, 68, 0.05) 100%)',
              border: '1px solid rgba(220, 38, 38, 0.2)',
            }}
          >
            <Typography variant="h4" fontWeight={700} mb={2}>
              Ready to Build Something Amazing?
            </Typography>
            <Typography variant="body1" color="text.secondary" mb={3}>
              Let's discuss how these skills can bring your vision to life
            </Typography>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Box
                component="button"
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                sx={{
                  px: 4,
                  py: 2,
                  border: 'none',
                  borderRadius: 2,
                  background: `linear-gradient(45deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
                  color: 'white',
                  fontSize: '1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  boxShadow: `0 4px 20px rgba(220, 38, 38, 0.3)`,
                  '&:hover': {
                    boxShadow: `0 8px 25px rgba(220, 38, 38, 0.4)`,
                  },
                  transition: 'box-shadow 0.3s ease',
                }}
              >
                Start Your Project
              </Box>
            </motion.div>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default SkillsSection;