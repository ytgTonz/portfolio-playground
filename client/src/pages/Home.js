import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Github, Youtube, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  overflow: hidden;
  background: #fafafa;
  
  .dark & {
    background: #0f172a;
  }
`;

const HeroBackground = styled.div`
  position: absolute;
  inset: 0;
  z-index: -1;
`;

const HeroGradient = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
`;

const HeroContainer = styled.div`
  position: relative;
  z-index: 1;
  color: var(--text-primary);
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-6);
  width: 100%;
`;

const HeroContent = styled.div`
  max-width: 800px;
`;

const HeroBadge = styled(motion.div)`
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-4);
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius-full);
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: var(--space-8);
`;

const StatusDot = styled.div`
  width: 8px;
  height: 8px;
  background: var(--success);
  border-radius: var(--radius-full);
  animation: pulse 2s infinite;

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }
`;

const HeroTitle = styled(motion.h1)`
  font-size: 3rem;
  font-weight: 800;
  line-height: 1.2;
  margin-bottom: var(--space-6);
  letter-spacing: -0.025em;

  @media (min-width: 768px) {
    font-size: 4rem;
  }

  @media (max-width: 640px) {
    font-size: 2.25rem;
  }
`;

const TitleLine = styled(motion.span)`
  display: block;

  &.highlight {
    background: linear-gradient(135deg, #fbbf24, #f59e0b);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const HeroDescription = styled(motion.p)`
  font-size: 1.25rem;
  line-height: 1.6;
  opacity: 0.9;
  margin-bottom: var(--space-12);

  @media (max-width: 640px) {
    font-size: 1.125rem;
  }
`;

const HeroStats = styled(motion.div)`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-8);
  margin-bottom: var(--space-12);

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-6);
  }
`;

const StatItem = styled.div`
  text-align: center;
`;

const StatNumber = styled.div`
  display: block;
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--space-2);
`;

const StatLabel = styled.div`
  font-size: 0.875rem;
  opacity: 0.8;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 500;
`;

const HeroActions = styled(motion.div)`
  display: flex;
  gap: var(--space-4);
  margin-bottom: var(--space-12);
  flex-wrap: wrap;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const Button = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  font-size: 1rem;
  font-weight: 500;
  text-decoration: none;
  border: none;
  border-radius: var(--radius);
  cursor: pointer;
  transition: all 0.2s ease;

  &.primary {
    background: var(--primary);
    color: white;
    box-shadow: var(--shadow-sm);

    &:hover {
      background: var(--primary-hover);
      transform: translateY(-1px);
      box-shadow: var(--shadow-md);
    }
  }

  &.secondary {
    background: rgba(255, 255, 255, 0.15);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: white;

    &:hover {
      background: rgba(255, 255, 255, 0.25);
      transform: translateY(-1px);
    }
  }
`;

const HeroSocial = styled(motion.div)`
  display: flex;
  gap: var(--space-4);
`;

const SocialLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: var(--radius);
  color: white;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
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

const Home = () => {
  return (
    <HeroSection>
      <HeroBackground>
        <HeroGradient />
      </HeroBackground>
      
      <HeroContainer>
        <HeroContent>
          <HeroBadge
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <StatusDot />
            Available for projects
          </HeroBadge>
          
          <motion.div
            variants={staggerChildren}
            initial="initial"
            animate="animate"
          >
            <HeroTitle>
              <TitleLine
                variants={fadeInUp}
                transition={{ delay: 0.3 }}
              >
                Building Digital
              </TitleLine>
              <TitleLine
                className="highlight"
                variants={fadeInUp}
                transition={{ delay: 0.4 }}
              >
                Experiences
              </TitleLine>
              <TitleLine
                variants={fadeInUp}
                transition={{ delay: 0.5 }}
              >
                That Matter
              </TitleLine>
            </HeroTitle>
          </motion.div>
          
          <HeroDescription
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.6 }}
          >
            Full-stack developer and content creator focused on crafting exceptional web experiences. 
            I combine modern technologies with creative problem-solving to build applications that users love.
          </HeroDescription>
          
          <HeroStats
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.7 }}
          >
            <StatItem>
              <StatNumber>15+</StatNumber>
              <StatLabel>Projects</StatLabel>
            </StatItem>
            <StatItem>
              <StatNumber>3+</StatNumber>
              <StatLabel>Years</StatLabel>
            </StatItem>
            <StatItem>
              <StatNumber>500+</StatNumber>
              <StatLabel>Commits</StatLabel>
            </StatItem>
          </HeroStats>
          
          <HeroActions
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.8 }}
          >
            <Button to="/projects" className="primary">
              <span>View My Work</span>
              <ArrowRight size={20} />
            </Button>
            <Button to="/playground" className="secondary">
              <Play size={20} />
              <span>Try Playground</span>
            </Button>
          </HeroActions>
          
          <HeroSocial
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.9 }}
          >
            <SocialLink href="https://github.com/ytgTonz" target="_blank" title="GitHub">
              <Github size={20} />
            </SocialLink>
            <SocialLink href="https://www.youtube.com/@_firstframe" target="_blank" title="YouTube">
              <Youtube size={20} />
            </SocialLink>
            <SocialLink href="mailto:contact@ytgtonz.dev" title="Email">
              <Mail size={20} />
            </SocialLink>
          </HeroSocial>
        </HeroContent>
      </HeroContainer>
    </HeroSection>
  );
};

export default Home;