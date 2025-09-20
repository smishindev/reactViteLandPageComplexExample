import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  useTheme,
} from '@mui/material';
import {
  TrendingUp,
  People,
  Code,
  Timer,
  Star,
  CheckCircle,
  Language,
  Security,
} from '@mui/icons-material';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Doughnut, Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  BarElement,
} from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  BarElement
);

interface StatCard {
  title: string;
  value: number;
  suffix: string;
  icon: React.ReactNode;
  color: string;
  description: string;
}

const StatsSection: React.FC = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const controls = useAnimation();

  const [animatedStats, setAnimatedStats] = useState({
    clients: 0,
    projects: 0,
    satisfaction: 0,
    experience: 0,
  });

  const stats: StatCard[] = [
    {
      title: 'Happy Clients',
      value: 50,
      suffix: '+',
      icon: <People />,
      color: '#DC2626',
      description: 'Satisfied clients worldwide',
    },
    {
      title: 'Projects Completed',
      value: 120,
      suffix: '+',
      icon: <CheckCircle />,
      color: '#EF4444',
      description: 'Successful deliveries',
    },
    {
      title: 'Client Satisfaction',
      value: 98,
      suffix: '%',
      icon: <Star />,
      color: '#F87171',
      description: 'Average client rating',
    },
    {
      title: 'Years Experience',
      value: 8,
      suffix: '+',
      icon: <Timer />,
      color: '#FCA5A5',
      description: 'Professional development',
    },
  ];

  // Chart configurations
  const skillsChartData = {
    labels: ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile'],
    datasets: [
      {
        data: [95, 90, 85, 80, 75],
        backgroundColor: [
          'rgba(220, 38, 38, 0.8)',
          'rgba(239, 68, 68, 0.8)',
          'rgba(248, 113, 113, 0.8)',
          'rgba(252, 165, 165, 0.8)',
          'rgba(254, 202, 202, 0.8)',
        ],
        borderColor: [
          '#DC2626',
          '#EF4444',
          '#F87171',
          '#FCA5A5',
          '#FECACA',
        ],
        borderWidth: 2,
      },
    ],
  };

  const projectsOverTimeData = {
    labels: ['2019', '2020', '2021', '2022', '2023', '2024'],
    datasets: [
      {
        label: 'Projects Completed',
        data: [5, 12, 18, 25, 35, 45],
        borderColor: '#DC2626',
        backgroundColor: 'rgba(220, 38, 38, 0.1)',
        tension: 0.4,
        fill: true,
        pointBackgroundColor: '#DC2626',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 6,
      },
    ],
  };

  const technologiesData = {
    labels: ['React', 'TypeScript', '.NET', 'Node.js', 'SQL', 'Azure'],
    datasets: [
      {
        label: 'Proficiency Level',
        data: [95, 92, 90, 85, 88, 82],
        backgroundColor: 'rgba(220, 38, 38, 0.8)',
        borderColor: '#DC2626',
        borderWidth: 2,
        borderRadius: 8,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: theme.palette.text.primary,
          font: {
            family: 'Inter, sans-serif',
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 26, 0.95)',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        borderColor: '#DC2626',
        borderWidth: 1,
      },
    },
    scales: {
      x: {
        ticks: {
          color: theme.palette.text.secondary,
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
      y: {
        ticks: {
          color: theme.palette.text.secondary,
        },
        grid: {
          color: 'rgba(255, 255, 255, 0.1)',
        },
      },
    },
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: theme.palette.text.primary,
          padding: 20,
          font: {
            family: 'Inter, sans-serif',
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(26, 26, 26, 0.95)',
        titleColor: '#FFFFFF',
        bodyColor: '#FFFFFF',
        borderColor: '#DC2626',
        borderWidth: 1,
      },
    },
  };

  useEffect(() => {
    if (inView) {
      // Animate numbers
      const duration = 2000;
      const steps = 60;
      const stepDuration = duration / steps;

      let currentStep = 0;
      const timer = setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        
        setAnimatedStats({
          clients: Math.floor(50 * progress),
          projects: Math.floor(120 * progress),
          satisfaction: Math.floor(98 * progress),
          experience: Math.floor(8 * progress),
        });

        if (currentStep >= steps) {
          clearInterval(timer);
        }
      }, stepDuration);

      controls.start('visible');

      return () => clearInterval(timer);
    }
  }, [inView, controls]);

  return (
    <Box
      id="stats"
      sx={{
        py: 10,
        position: 'relative',
        background: 'linear-gradient(180deg, rgba(10, 10, 10, 0.5) 0%, rgba(26, 26, 26, 0.8) 100%)',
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
              Performance Metrics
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
              Results That Matter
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
              Data-driven development with proven results. Here's what clients can expect
              when working with me.
            </Typography>
          </Box>
        </motion.div>

        {/* Stats Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            },
            gap: 3,
            mb: 8,
          }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card
                sx={{
                  background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(26, 26, 26, 0.8) 100%)',
                  border: '1px solid rgba(220, 38, 38, 0.2)',
                  backdropFilter: 'blur(10px)',
                  height: '100%',
                }}
              >
                <CardContent sx={{ p: 3, textAlign: 'center' }}>
                  <Box
                    sx={{
                      width: 80,
                      height: 80,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}40)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 3,
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  
                  <Typography
                    variant="h3"
                    sx={{
                      fontWeight: 800,
                      mb: 1,
                      color: stat.color,
                      fontSize: '2.5rem',
                    }}
                  >
                    {stat.title === 'Happy Clients' && animatedStats.clients}
                    {stat.title === 'Projects Completed' && animatedStats.projects}
                    {stat.title === 'Client Satisfaction' && animatedStats.satisfaction}
                    {stat.title === 'Years Experience' && animatedStats.experience}
                    {stat.suffix}
                  </Typography>
                  
                  <Typography variant="h6" fontWeight={600} mb={1}>
                    {stat.title}
                  </Typography>
                  
                  <Typography variant="body2" color="text.secondary">
                    {stat.description}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </Box>

        {/* Charts Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                lg: 'repeat(3, 1fr)',
              },
              gap: 4,
            }}
          >
            {/* Skills Distribution Chart */}
            <Card
              sx={{
                background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.8) 0%, rgba(42, 42, 42, 0.6) 100%)',
                border: '1px solid rgba(220, 38, 38, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} mb={3} textAlign="center">
                  Skills Distribution
                </Typography>
                <Box sx={{ height: 300, position: 'relative' }}>
                  <Doughnut data={skillsChartData} options={doughnutOptions} />
                </Box>
              </CardContent>
            </Card>

            {/* Projects Over Time */}
            <Card
              sx={{
                background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.8) 0%, rgba(42, 42, 42, 0.6) 100%)',
                border: '1px solid rgba(220, 38, 38, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} mb={3} textAlign="center">
                  Growth Over Time
                </Typography>
                <Box sx={{ height: 300, position: 'relative' }}>
                  <Line data={projectsOverTimeData} options={chartOptions} />
                </Box>
              </CardContent>
            </Card>

            {/* Technology Proficiency */}
            <Card
              sx={{
                background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.8) 0%, rgba(42, 42, 42, 0.6) 100%)',
                border: '1px solid rgba(220, 38, 38, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
            >
              <CardContent sx={{ p: 3 }}>
                <Typography variant="h6" fontWeight={700} mb={3} textAlign="center">
                  Core Technologies
                </Typography>
                <Box sx={{ height: 300, position: 'relative' }}>
                  <Bar data={technologiesData} options={chartOptions} />
                </Box>
              </CardContent>
            </Card>
          </Box>
        </motion.div>

        {/* Additional Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Box
            sx={{
              mt: 8,
              p: 4,
              borderRadius: 3,
              background: 'linear-gradient(135deg, rgba(220, 38, 38, 0.1) 0%, rgba(26, 26, 26, 0.8) 100%)',
              border: '1px solid rgba(220, 38, 38, 0.2)',
            }}
          >
            <Typography variant="h4" fontWeight={700} mb={4} textAlign="center">
              Additional Metrics
            </Typography>
            
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: {
                  xs: '1fr',
                  md: 'repeat(4, 1fr)',
                },
                gap: 4,
                textAlign: 'center',
              }}
            >
              {[
                { icon: <Code />, value: '15+', label: 'Languages & Frameworks' },
                { icon: <Language />, value: '25+', label: 'Countries Served' },
                { icon: <Security />, value: '100%', label: 'Secure Code Practice' },
                { icon: <TrendingUp />, value: '40%', label: 'Performance Improvements' },
              ].map((metric) => (
                <Box key={metric.label}>
                  <Box
                    sx={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      background: 'rgba(220, 38, 38, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                      color: theme.palette.primary.main,
                    }}
                  >
                    {metric.icon}
                  </Box>
                  <Typography variant="h4" fontWeight={700} color="primary" mb={1}>
                    {metric.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {metric.label}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default StatsSection;