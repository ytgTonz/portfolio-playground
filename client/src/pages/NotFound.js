import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFoundSection = styled.section`
  padding: var(--space-20) 0;
  background: var(--bg-primary);
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Container = styled.div`
  max-width: 600px;
  margin: 0 auto;
  padding: 0 var(--space-6);
  text-align: center;
`;

const NotFoundContent = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-6);
`;

const NotFoundNumber = styled(motion.h1)`
  font-size: 8rem;
  font-weight: 900;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  margin: 0;

  @media (max-width: 640px) {
    font-size: 6rem;
  }
`;

const NotFoundTitle = styled(motion.h2)`
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;

  @media (max-width: 640px) {
    font-size: 1.5rem;
  }
`;

const NotFoundDescription = styled(motion.p)`
  font-size: 1.125rem;
  color: var(--text-secondary);
  line-height: 1.6;
  margin: 0;
  max-width: 400px;
`;

const NotFoundActions = styled(motion.div)`
  display: flex;
  gap: var(--space-4);
  flex-wrap: wrap;
  justify-content: center;

  @media (max-width: 640px) {
    flex-direction: column;
    width: 100%;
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
    background: var(--bg-secondary);
    color: var(--text-primary);
    border: 1px solid var(--border);

    &:hover {
      background: var(--bg-tertiary);
      transform: translateY(-1px);
    }
  }
`;

const FloatingElements = styled.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
  z-index: -1;
`;

const FloatingElement = styled(motion.div)`
  position: absolute;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--radius-full);
  opacity: 0.1;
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

const NotFound = () => {
  const floatingElements = Array.from({ length: 5 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    delay: Math.random() * 2,
  }));

  return (
    <NotFoundSection>
      <FloatingElements>
        {floatingElements.map(element => (
          <FloatingElement
            key={element.id}
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: element.delay,
            }}
          />
        ))}
      </FloatingElements>
      
      <Container>
        <motion.div
          variants={staggerChildren}
          initial="initial"
          animate="animate"
        >
          <NotFoundContent>
            <NotFoundNumber
              variants={fadeInUp}
              transition={{ delay: 0.1 }}
            >
              404
            </NotFoundNumber>
            
            <NotFoundTitle
              variants={fadeInUp}
              transition={{ delay: 0.2 }}
            >
              Page Not Found
            </NotFoundTitle>
            
            <NotFoundDescription
              variants={fadeInUp}
              transition={{ delay: 0.3 }}
            >
              Oops! The page you're looking for doesn't exist. It might have been moved, deleted, or you entered the wrong URL.
            </NotFoundDescription>
            
            <NotFoundActions
              variants={fadeInUp}
              transition={{ delay: 0.4 }}
            >
              <Button to="/" className="primary">
                <Home size={20} />
                <span>Go Home</span>
              </Button>
              <Button to="#" onClick={() => window.history.back()} className="secondary">
                <ArrowLeft size={20} />
                <span>Go Back</span>
              </Button>
            </NotFoundActions>
          </NotFoundContent>
        </motion.div>
      </Container>
    </NotFoundSection>
  );
};

export default NotFound;