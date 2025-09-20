import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  useTheme,
} from '@mui/material';
import {
  Launch,
  GitHub,
  Close,
  FilterList,
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  category: string;
  image: string;
  demoUrl: string;
  githubUrl: string;
  features: string[];
}

const PortfolioSection: React.FC = () => {
  const theme = useTheme();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-stack e-commerce solution with React, .NET Core, and SQL Server',
      longDescription: 'A comprehensive e-commerce platform built with modern technologies, featuring user authentication, product management, shopping cart, payment processing, and admin dashboard.',
      technologies: ['React', 'TypeScript', '.NET Core', 'SQL Server', 'Redux', 'Material-UI'],
      category: 'Full-Stack',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      features: ['User Authentication', 'Product Catalog', 'Shopping Cart', 'Payment Gateway', 'Admin Dashboard', 'Order Management'],
    },
    {
      id: 2,
      title: 'Real-Time Chat App',
      description: 'WebSocket-based chat application with SignalR and React',
      longDescription: 'A real-time messaging application supporting multiple chat rooms, private messaging, file sharing, and online status indicators.',
      technologies: ['React', 'SignalR', 'ASP.NET Core', 'MongoDB', 'WebSockets'],
      category: 'Full-Stack',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      features: ['Real-time Messaging', 'File Sharing', 'Private Rooms', 'Online Status', 'Message History'],
    },
    {
      id: 3,
      title: 'Dashboard Analytics',
      description: 'Business intelligence dashboard with interactive charts and reports',
      longDescription: 'A powerful analytics dashboard providing insights through interactive charts, real-time data visualization, and comprehensive reporting tools.',
      technologies: ['React', 'D3.js', 'Chart.js', 'Node.js', 'PostgreSQL'],
      category: 'Frontend',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      features: ['Interactive Charts', 'Real-time Data', 'Custom Reports', 'Data Export', 'Responsive Design'],
    },
    {
      id: 4,
      title: 'Task Management System',
      description: 'Project management tool with Kanban boards and team collaboration',
      longDescription: 'A comprehensive task management system featuring Kanban boards, team collaboration tools, time tracking, and project analytics.',
      technologies: ['React', 'TypeScript', '.NET Core', 'Entity Framework', 'Azure'],
      category: 'Full-Stack',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      features: ['Kanban Boards', 'Team Collaboration', 'Time Tracking', 'Project Analytics', 'File Attachments'],
    },
    {
      id: 5,
      title: 'REST API Service',
      description: 'Scalable microservices architecture with .NET Core and Docker',
      longDescription: 'A robust API service built with microservices architecture, featuring authentication, rate limiting, logging, and comprehensive documentation.',
      technologies: ['.NET Core', 'Docker', 'Kubernetes', 'Redis', 'Swagger'],
      category: 'Backend',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      features: ['Microservices', 'Rate Limiting', 'API Documentation', 'Caching', 'Load Balancing'],
    },
    {
      id: 6,
      title: 'Mobile-First Landing Page',
      description: 'Responsive landing page with modern animations and SEO optimization',
      longDescription: 'A high-converting landing page with mobile-first design, smooth animations, and comprehensive SEO optimization.',
      technologies: ['React', 'TypeScript', 'Framer Motion', 'Next.js', 'Tailwind CSS'],
      category: 'Frontend',
      image: '/api/placeholder/600/400',
      demoUrl: '#',
      githubUrl: '#',
      features: ['Mobile-First', 'SEO Optimized', 'Smooth Animations', 'Performance Optimized', 'Accessible Design'],
    },
  ];

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <Box
      id="portfolio"
      sx={{
        py: 10,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="lg" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <Box sx={{ textAlign: 'center', mb: 6 }}>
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
              Featured Work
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
              Portfolio Showcase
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
              Explore my latest projects showcasing modern web development practices
              and innovative solutions.
            </Typography>
          </Box>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'center', mb: 6, gap: 1, flexWrap: 'wrap' }}>
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeFilter === category ? 'contained' : 'outlined'}
                onClick={() => setActiveFilter(category)}
                startIcon={<FilterList />}
                sx={{
                  borderRadius: 25,
                  px: 3,
                  py: 1,
                  minWidth: 120,
                  mb: 1,
                }}
              >
                {category}
              </Button>
            ))}
          </Box>
        </motion.div>

        {/* Projects Grid */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            },
            gap: 4,
          }}
        >
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    overflow: 'hidden',
                  }}
                  onClick={() => setSelectedProject(project)}
                >
                  <CardMedia
                    component="div"
                    sx={{
                      height: 200,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}10)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '4rem',
                      fontWeight: 700,
                      color: theme.palette.primary.main,
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    {project.title.split(' ').map(word => word[0]).join('')}
                    
                    {/* Hover Overlay */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'rgba(0, 0, 0, 0.8)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        '&:hover': {
                          opacity: 1,
                        },
                      }}
                    >
                      <Typography variant="h6" color="white" fontWeight={600}>
                        View Details
                      </Typography>
                    </Box>
                  </CardMedia>
                  
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Typography variant="h6" fontWeight={700} mb={2}>
                      {project.title}
                    </Typography>
                    
                    <Typography variant="body2" color="text.secondary" mb={3} sx={{ lineHeight: 1.6 }}>
                      {project.description}
                    </Typography>
                    
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Chip
                          key={tech}
                          label={tech}
                          size="small"
                          sx={{
                            background: 'rgba(220, 38, 38, 0.1)',
                            border: '1px solid rgba(220, 38, 38, 0.3)',
                            color: theme.palette.primary.main,
                            fontSize: '0.75rem',
                          }}
                        />
                      ))}
                      {project.technologies.length > 3 && (
                        <Chip
                          label={`+${project.technologies.length - 3}`}
                          size="small"
                          sx={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            color: theme.palette.text.secondary,
                            fontSize: '0.75rem',
                          }}
                        />
                      )}
                    </Box>
                    
                    <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
                      <Button
                        size="small"
                        startIcon={<Launch />}
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.demoUrl, '_blank');
                        }}
                        sx={{ flex: 1 }}
                      >
                        Demo
                      </Button>
                      <Button
                        size="small"
                        variant="outlined"
                        startIcon={<GitHub />}
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(project.githubUrl, '_blank');
                        }}
                        sx={{ flex: 1 }}
                      >
                        Code
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </Box>

        {/* Project Detail Modal */}
        <Dialog
          open={!!selectedProject}
          onClose={() => setSelectedProject(null)}
          maxWidth="md"
          fullWidth
          PaperProps={{
            sx: {
              background: 'linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(42, 42, 42, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(220, 38, 38, 0.2)',
            },
          }}
        >
          {selectedProject && (
            <>
              <DialogTitle>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h4" fontWeight={700}>
                    {selectedProject.title}
                  </Typography>
                  <IconButton onClick={() => setSelectedProject(null)} color="primary">
                    <Close />
                  </IconButton>
                </Box>
              </DialogTitle>
              
              <DialogContent>
                <Box sx={{ mb: 4 }}>
                  <Box
                    sx={{
                      height: 250,
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}20, ${theme.palette.secondary.main}10)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '6rem',
                      fontWeight: 700,
                      color: theme.palette.primary.main,
                      borderRadius: 2,
                      mb: 3,
                    }}
                  >
                    {selectedProject.title.split(' ').map(word => word[0]).join('')}
                  </Box>
                  
                  <Typography variant="h6" fontWeight={600} mb={2}>
                    About This Project
                  </Typography>
                  
                  <Typography variant="body1" sx={{ lineHeight: 1.8, mb: 3 }}>
                    {selectedProject.longDescription}
                  </Typography>
                  
                  <Typography variant="h6" fontWeight={600} mb={2}>
                    Key Features
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                    {selectedProject.features.map((feature) => (
                      <Chip
                        key={feature}
                        label={feature}
                        sx={{
                          background: 'rgba(220, 38, 38, 0.1)',
                          border: '1px solid rgba(220, 38, 38, 0.3)',
                          color: theme.palette.primary.main,
                        }}
                      />
                    ))}
                  </Box>
                  
                  <Typography variant="h6" fontWeight={600} mb={2}>
                    Technologies Used
                  </Typography>
                  
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                    {selectedProject.technologies.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        variant="outlined"
                        sx={{
                          borderColor: theme.palette.primary.main,
                          color: theme.palette.primary.main,
                        }}
                      />
                    ))}
                  </Box>
                  
                  <Box sx={{ display: 'flex', gap: 2 }}>
                    <Button
                      variant="contained"
                      startIcon={<Launch />}
                      onClick={() => window.open(selectedProject.demoUrl, '_blank')}
                      sx={{ flex: 1 }}
                    >
                      View Live Demo
                    </Button>
                    <Button
                      variant="outlined"
                      startIcon={<GitHub />}
                      onClick={() => window.open(selectedProject.githubUrl, '_blank')}
                      sx={{ flex: 1 }}
                    >
                      View Source Code
                    </Button>
                  </Box>
                </Box>
              </DialogContent>
            </>
          )}
        </Dialog>
      </Container>
    </Box>
  );
};

export default PortfolioSection;