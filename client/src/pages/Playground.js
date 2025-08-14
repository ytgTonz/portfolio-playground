import React, { useState, Suspense } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Code, TestTube, Palette, FileText } from 'lucide-react';

// Lazy load tools
const CodeEditor = React.lazy(() => import('./Playground/tools/CodeEditor'));
const JSONFormatter = React.lazy(() => import('./Playground/tools/JSONFormatter'));

const PlaygroundSection = styled.section`
  padding: var(--space-20) 0;
  background: var(--bg-secondary);
  min-height: 90vh;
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

const PlaygroundContainer = styled(motion.div)`
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  overflow: hidden;
  box-shadow: var(--shadow-lg);
  display: grid;
  grid-template-columns: 280px 1fr;
  min-height: 600px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

const PlaygroundSidebar = styled.div`
  background: var(--bg-tertiary);
  border-right: 1px solid var(--border);
  padding: var(--space-6);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
    padding: var(--space-4);
  }
`;

const PlaygroundTabs = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);

  @media (max-width: 1024px) {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const PlaygroundTab = styled.button`
  display: flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  background: ${props => props.active ? 'var(--primary)' : 'transparent'};
  border: 1px solid ${props => props.active ? 'var(--primary)' : 'transparent'};
  border-radius: var(--radius);
  color: ${props => props.active ? 'white' : 'var(--text-secondary)'};
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;
  text-align: left;

  &:hover {
    background: ${props => props.active ? 'var(--primary)' : 'var(--bg-secondary)'};
    color: ${props => props.active ? 'white' : 'var(--text-primary)'};
  }

  @media (max-width: 1024px) {
    width: auto;
    text-align: center;
    
    span {
      display: none;
    }
  }
`;

const PlaygroundMain = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 600px;
`;

const PlaygroundContent = styled.div`
  display: ${props => props.active ? 'flex' : 'none'};
  flex: 1;
  flex-direction: column;
`;

const LoadingSpinner = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  flex: 1;
  color: var(--text-secondary);
  font-size: 0.875rem;
`;

const ComingSoonMessage = styled.div`
  max-width: 400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  text-align: center;
  padding: var(--space-8);
`;

const ComingSoonIcon = styled.div`
  width: 80px;
  height: 80px;
  margin: 0 auto var(--space-6);
  background: var(--bg-secondary);
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
`;

const ComingSoonTitle = styled.h3`
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-4);
`;

const ComingSoonText = styled.p`
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: var(--space-6);
`;

const FeatureList = styled.ul`
  list-style: none;
  padding: 0;
  text-align: left;
  color: var(--text-secondary);
  
  li {
    padding: var(--space-1) 0;
    position: relative;
    padding-left: var(--space-4);
    
    &::before {
      content: '•';
      color: var(--primary);
      position: absolute;
      left: 0;
      top: var(--space-1);
    }
  }
`;

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const Playground = () => {
  const [activeTab, setActiveTab] = useState('editor');

  const tabs = [
    {
      id: 'editor',
      name: 'Code Editor',
      icon: <Code size={20} />,
      component: CodeEditor,
      implemented: true,
      features: [
        'Multi-language support (HTML, CSS, JS)',
        'Syntax highlighting',
        'Live preview',
        'Error detection',
        'Code templates'
      ]
    },
    {
      id: 'json-formatter',
      name: 'JSON Tools',
      icon: <FileText size={20} />,
      component: JSONFormatter,
      implemented: true,
      features: [
        'JSON formatting',
        'Syntax validation',
        'Minify/beautify',
        'Error highlighting',
        'Schema validation'
      ]
    },
    {
      id: 'api-tester',
      name: 'API Tester',
      icon: <TestTube size={20} />,
      implemented: false,
      features: [
        'REST API testing',
        'Multiple HTTP methods',
        'Request/response viewer',
        'JSON formatting',
        'History tracking'
      ]
    },
    {
      id: 'color-tools',
      name: 'Color Tools',
      icon: <Palette size={20} />,
      implemented: false,
      features: [
        'Color picker',
        'Gradient generator',
        'Palette creation',
        'Color conversion',
        'Accessibility checker'
      ]
    }
  ];

  const activeTabData = tabs.find(tab => tab.id === activeTab);

  return (
    <PlaygroundSection>
      <Container>
        <SectionHeader>
          <SectionTitle
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.1 }}
          >
            Code Playground
          </SectionTitle>
          <SectionSubtitle
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            Interactive development environment for experimentation
          </SectionSubtitle>
        </SectionHeader>
        
        <PlaygroundContainer
          variants={fadeInUp}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.3 }}
        >
          <PlaygroundSidebar>
            <PlaygroundTabs>
              {tabs.map(tab => (
                <PlaygroundTab
                  key={tab.id}
                  active={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </PlaygroundTab>
              ))}
            </PlaygroundTabs>
          </PlaygroundSidebar>
          
          <PlaygroundMain>
            {tabs.map(tab => (
              <PlaygroundContent
                key={tab.id}
                active={activeTab === tab.id}
              >
                {tab.implemented ? (
                  <Suspense fallback={<LoadingSpinner>Loading tool...</LoadingSpinner>}>
                    <tab.component />
                  </Suspense>
                ) : (
                  <ComingSoonMessage>
                    <ComingSoonIcon>
                      {tab.icon}
                    </ComingSoonIcon>
                    <ComingSoonTitle>{tab.name}</ComingSoonTitle>
                    <ComingSoonText>
                      This powerful tool is coming soon! Here's what you can expect:
                    </ComingSoonText>
                    <FeatureList>
                      {tab.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </FeatureList>
                  </ComingSoonMessage>
                )}
              </PlaygroundContent>
            ))}
          </PlaygroundMain>
        </PlaygroundContainer>
      </Container>
    </PlaygroundSection>
  );
};

export default Playground;