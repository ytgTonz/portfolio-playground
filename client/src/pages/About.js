import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const AboutSection = styled.section`
  padding: var(--space-20) 0;
  background: var(--bg-secondary);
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

const AboutContent = styled.div`
  max-width: 1000px;
  margin: 0 auto;
`;

const AboutIntro = styled(motion.p)`
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: var(--space-12);
  text-align: center;
`;

const SkillsGrid = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-8);
`;

const SkillCategory = styled(motion.div)`
  background: var(--bg-primary);
  padding: var(--space-6);
  border-radius: var(--radius-xl);
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
`;

const SkillTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  margin-bottom: var(--space-4);
  color: var(--text-primary);
`;

const SkillsList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
`;

const SkillTag = styled.span`
  padding: var(--space-2) var(--space-3);
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
  transition: all 0.2s ease;

  &:hover {
    background: var(--primary);
    color: white;
    border-color: var(--primary);
    transform: translateY(-1px);
  }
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

const About = () => {
  const skills = {
    frontend: ['JavaScript', 'React', 'Vue.js', 'TypeScript', 'CSS3', 'HTML5', 'Tailwind CSS', 'Styled Components'],
    backend: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB', 'REST APIs', 'GraphQL'],
    tools: ['Docker', 'AWS', 'Git', 'Linux', 'Figma', 'Webpack', 'Jest', 'Nginx']
  };

  return (
    <AboutSection>
      <Container>
        <SectionHeader>
          <SectionTitle
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.1 }}
          >
            About Me
          </SectionTitle>
          <SectionSubtitle
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            Passionate about technology and creating meaningful digital experiences
          </SectionSubtitle>
        </SectionHeader>
        
        <AboutContent>
          <AboutIntro
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.3 }}
          >
            I'm a full-stack developer and content creator who believes in the power of clean code 
            and thoughtful design. My journey in tech started with curiosity and has evolved into 
            a passion for building solutions that make a difference.
          </AboutIntro>
          
          <motion.div
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            <SkillsGrid>
              <SkillCategory
                variants={fadeInUp}
                transition={{ delay: 0.4 }}
              >
                <SkillTitle>Frontend</SkillTitle>
                <SkillsList>
                  {skills.frontend.map((skill, index) => (
                    <SkillTag key={index}>{skill}</SkillTag>
                  ))}
                </SkillsList>
              </SkillCategory>
              
              <SkillCategory
                variants={fadeInUp}
                transition={{ delay: 0.5 }}
              >
                <SkillTitle>Backend</SkillTitle>
                <SkillsList>
                  {skills.backend.map((skill, index) => (
                    <SkillTag key={index}>{skill}</SkillTag>
                  ))}
                </SkillsList>
              </SkillCategory>
              
              <SkillCategory
                variants={fadeInUp}
                transition={{ delay: 0.6 }}
              >
                <SkillTitle>Tools & Cloud</SkillTitle>
                <SkillsList>
                  {skills.tools.map((skill, index) => (
                    <SkillTag key={index}>{skill}</SkillTag>
                  ))}
                </SkillsList>
              </SkillCategory>
            </SkillsGrid>
          </motion.div>
        </AboutContent>
      </Container>
    </AboutSection>
  );
};

export default About;