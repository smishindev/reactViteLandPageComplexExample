import React from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  useTheme,
} from '@mui/material';
import {
  Work,
  School,
  Star,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface TimelineItem {
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
  type: 'work' | 'education';
}

const ExperienceTimeline: React.FC = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const timelineData: TimelineItem[] = [
    {
      year: '2024 - Present',
      title: 'Senior Full-Stack Developer',
      company: 'Freelance',
      description: 'Building modern web applications for clients worldwide using React, TypeScript, and .NET technologies.',
      achievements: [
        'Delivered 15+ successful projects',
        'Achieved 98% client satisfaction rate',
        'Specialized in e-commerce and SaaS platforms'
      ],
      type: 'work',
    },
    {
      year: '2021 - 2024',
      title: 'Lead Frontend Developer',
      company: 'Tech Solutions Inc.',
      description: 'Led a team of 5 developers in creating responsive web applications and implementing modern development practices.',
      achievements: [
        'Reduced load times by 40%',
        'Implemented CI/CD pipelines',
        'Mentored junior developers'
      ],
      type: 'work',
    },
    {
      year: '2019 - 2021',
      title: 'Full-Stack Developer',
      company: 'Digital Innovations LLC',
      description: 'Developed and maintained web applications using React, .NET Core, and SQL Server.',
      achievements: [
        'Built 10+ production applications',
        'Improved system performance by 35%',
        'Integrated third-party APIs'
      ],
      type: 'work',
    },
    {
      year: '2017 - 2019',
      title: 'Software Developer',
      company: 'StartupTech',
      description: 'Entry-level position focused on learning modern web technologies and contributing to various projects.',
      achievements: [
        'Completed React certification',
        'Contributed to open-source projects',
        'Learned Agile methodologies'
      ],
      type: 'work',
    },
  ];

  return (
    <Box
      id="experience"
      sx={{
        py: 10,
        background: 'linear-gradient(180deg, rgba(26, 26, 26, 0.5) 0%, rgba(10, 10, 10, 0.8) 100%)',
      }}
    >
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
              Career Journey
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
              Experience & Growth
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
              A timeline of my professional growth and key achievements in software development.
            </Typography>
          </Box>
        </motion.div>

        {/* Timeline */}
        <Box sx={{ position: 'relative', maxWidth: 800, mx: 'auto' }}>
          {/* Timeline Line */}
          <Box
            sx={{
              position: 'absolute',
              left: { xs: 30, md: '50%' },
              top: 0,
              bottom: 0,
              width: 2,
              background: `linear-gradient(to bottom, ${theme.palette.primary.main}, transparent)`,
              transform: { xs: 'none', md: 'translateX(-50%)' },
              zIndex: 1,
            }}
          />

          {timelineData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  mb: 6,
                  position: 'relative',
                  flexDirection: { xs: 'row', md: index % 2 === 0 ? 'row' : 'row-reverse' },
                }}
              >
                {/* Timeline Node */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: { xs: 22, md: '50%' },
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    background: theme.palette.primary.main,
                    border: `4px solid ${theme.palette.background.default}`,
                    transform: { xs: 'none', md: 'translateX(-50%)' },
                    zIndex: 2,
                  }}
                />

                {/* Content */}
                <Box
                  sx={{
                    width: { xs: 'calc(100% - 60px)', md: '45%' },
                    ml: { xs: '60px', md: index % 2 === 0 ? 0 : '55%' },
                    mr: { xs: 0, md: index % 2 === 0 ? '55%' : 0 },
                  }}
                >
                  <Card
                    sx={{
                      background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(26, 26, 26, 0.8) 100%)',
                      border: '1px solid rgba(220, 38, 38, 0.2)',
                      backdropFilter: 'blur(10px)',
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                        <Box
                          sx={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}20)`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mr: 2,
                            color: theme.palette.primary.main,
                          }}
                        >
                          {item.type === 'work' ? <Work /> : <School />}
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            color: theme.palette.primary.main,
                            fontWeight: 600,
                          }}
                        >
                          {item.year}
                        </Typography>
                      </Box>

                      <Typography variant="h5" fontWeight={700} mb={1}>
                        {item.title}
                      </Typography>

                      <Typography
                        variant="subtitle1"
                        sx={{
                          color: theme.palette.text.secondary,
                          fontWeight: 600,
                          mb: 2,
                        }}
                      >
                        {item.company}
                      </Typography>

                      <Typography variant="body2" sx={{ mb: 3, lineHeight: 1.6 }}>
                        {item.description}
                      </Typography>

                      <Box>
                        <Typography variant="subtitle2" fontWeight={600} mb={1}>
                          Key Achievements:
                        </Typography>
                        {item.achievements.map((achievement, i) => (
                          <Box key={i} sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <Star
                              sx={{
                                fontSize: 16,
                                color: theme.palette.primary.main,
                                mr: 1,
                              }}
                            />
                            <Typography variant="body2" color="text.secondary">
                              {achievement}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              </Box>
            </motion.div>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default ExperienceTimeline;