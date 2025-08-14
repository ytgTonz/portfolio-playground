import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Github, ExternalLink, Play } from 'lucide-react';

const ProjectsSection = styled.section`
  padding: var(--space-20) 0;
  background: var(--bg-primary);
  min-height: 80vh;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-6);
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: var(--space-16);
`;

const SectionTitle = styled(motion.h1)`
  font-size: 2.25rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--space-4);
  letter-spacing: -0.025em;
  color: var(--text-primary);
`;

const SectionSubtitle = styled(motion.p)`
  font-size: 1.125rem;
  color: var(--text-secondary);
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const ProjectsFilter = styled(motion.div)`
  display: flex;
  justify-content: center;
  gap: var(--space-2);
  margin-bottom: var(--space-12);
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: var(--space-2) var(--space-4);
  background: ${props => props.active ? 'var(--primary)' : 'var(--bg-secondary)'};
  border: 1px solid ${props => props.active ? 'var(--primary)' : 'var(--border)'};
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 500;
  color: ${props => props.active ? 'white' : 'var(--text-secondary)'};
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: ${props => props.active ? 'var(--primary)' : 'var(--primary)'};
    color: white;
    border-color: var(--primary);
  }
`;

const ProjectsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: var(--space-8);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const ProjectCard = styled(motion.div)`
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  transition: all 0.3s ease;
  box-shadow: var(--shadow-sm);

  &:hover {
    transform: translateY(-8px);
    box-shadow: var(--shadow-xl);
    border-color: var(--border-strong);
  }
`;

const ProjectImage = styled.div`
  position: relative;
  aspect-ratio: 16/9;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  ${ProjectCard}:hover & img {
    transform: scale(1.05);
  }
`;

const ProjectOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;

  ${ProjectCard}:hover & {
    opacity: 1;
  }
`;

const ProjectLinks = styled.div`
  display: flex;
  gap: var(--space-3);
`;

const ProjectLinkButton = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: var(--bg-primary);
  border-radius: var(--radius);
  color: var(--text-primary);
  text-decoration: none;
  transition: all 0.2s ease;
  box-shadow: var(--shadow-md);

  &:hover {
    background: var(--primary);
    color: white;
    transform: translateY(-2px);
  }
`;

const ProjectContent = styled.div`
  padding: var(--space-6);
`;

const ProjectMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-4);
`;

const ProjectStatus = styled.span`
  padding: var(--space-1) var(--space-3);
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: var(--radius-full);
  
  &.live {
    background: rgba(16, 185, 129, 0.1);
    color: var(--success);
    border: 1px solid rgba(16, 185, 129, 0.2);
  }
  
  &.beta {
    background: rgba(245, 158, 11, 0.1);
    color: var(--warning);
    border: 1px solid rgba(245, 158, 11, 0.2);
  }
  
  &.soon {
    background: var(--bg-tertiary);
    color: var(--text-muted);
    border: 1px solid var(--border-strong);
  }
`;

const ProjectType = styled.span`
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

const ProjectTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: var(--space-3);
  color: var(--text-primary);
`;

const ProjectDescription = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-4);
`;

const ProjectTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
`;

const TechTag = styled.span`
  padding: var(--space-1) var(--space-2);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--text-secondary);
`;

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const staggerChildren = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Portfolio & Code Playground',
      description: 'Modern portfolio website with integrated development tools including code editor, API tester, and design utilities.',
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=500&h=300&fit=crop',
      category: 'web',
      status: 'live',
      type: 'Full-Stack',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB'],
      links: {
        github: 'https://github.com/ytgTonz',
        live: '#'
      }
    },
    {
      id: 2,
      title: 'Developer Utilities',
      description: 'Collection of web-based development tools including API testing, JSON formatting, and color palette generators.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop',
      category: 'tools',
      status: 'live',
      type: 'Development Tools',
      technologies: ['Vanilla JS', 'Web APIs', 'CSS3'],
      links: {
        github: 'https://github.com/ytgTonz',
        demo: '/playground'
      }
    },
    {
      id: 3,
      title: 'Next Project',
      description: 'Exciting new project in development. Stay tuned for updates on this innovative web application.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      category: 'web',
      status: 'soon',
      type: 'Web App',
      technologies: ['React', 'Next.js', 'TypeScript'],
      links: {
        github: 'https://github.com/ytgTonz'
      }
    }
  ];

  const filters = [
    { label: 'All Projects', value: 'all' },
    { label: 'Web Apps', value: 'web' },
    { label: 'Mobile', value: 'mobile' },
    { label: 'Tools', value: 'tools' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <ProjectsSection>
      <Container>
        <SectionHeader>
          <SectionTitle
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.1 }}
          >
            Featured Projects
          </SectionTitle>
          <SectionSubtitle
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            A showcase of my recent work and contributions
          </SectionSubtitle>
        </SectionHeader>
        
        <ProjectsFilter
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.3 }}
        >
          {filters.map(filter => (
            <FilterButton
              key={filter.value}
              active={activeFilter === filter.value}
              onClick={() => setActiveFilter(filter.value)}
            >
              {filter.label}
            </FilterButton>
          ))}
        </ProjectsFilter>
        
        <motion.div
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <ProjectsGrid>
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                variants={fadeInUp}
                transition={{ delay: 0.4 + index * 0.1 }}
                layout
              >
                <ProjectImage>
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <ProjectOverlay>
                    <ProjectLinks>
                      {project.links.github && (
                        <ProjectLinkButton href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Github size={20} />
                        </ProjectLinkButton>
                      )}
                      {project.links.live && (
                        <ProjectLinkButton href={project.links.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={20} />
                        </ProjectLinkButton>
                      )}
                      {project.links.demo && (
                        <ProjectLinkButton href={project.links.demo}>
                          <Play size={20} />
                        </ProjectLinkButton>
                      )}
                    </ProjectLinks>
                  </ProjectOverlay>
                </ProjectImage>
                
                <ProjectContent>
                  <ProjectMeta>
                    <ProjectStatus className={project.status}>
                      {project.status}
                    </ProjectStatus>
                    <ProjectType>{project.type}</ProjectType>
                  </ProjectMeta>
                  
                  <ProjectTitle>{project.title}</ProjectTitle>
                  <ProjectDescription>{project.description}</ProjectDescription>
                  
                  <ProjectTech>
                    {project.technologies.map((tech, techIndex) => (
                      <TechTag key={techIndex}>{tech}</TechTag>
                    ))}
                  </ProjectTech>
                </ProjectContent>
              </ProjectCard>
            ))}
          </ProjectsGrid>
        </motion.div>
      </Container>
    </ProjectsSection>
  );
};

export default Projects;