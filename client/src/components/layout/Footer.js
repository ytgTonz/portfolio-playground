import React from 'react';
import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { Github, Youtube, Mail } from 'lucide-react';

const FooterWrapper = styled.footer`
  background: #0f172a;
  color: #cbd5e1;
  padding: var(--space-16) 0 var(--space-8);
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-6);
`;

const FooterContent = styled.div`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-12);
  margin-bottom: var(--space-8);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--space-8);
  }
`;

const FooterBrand = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-4);
`;

const BrandIcon = styled.div`
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: 700;
  font-size: 1.125rem;
`;

const BrandInfo = styled.div``;

const BrandTitle = styled.h3`
  font-size: 1.25rem;
  font-weight: 700;
  color: white;
  margin-bottom: var(--space-1);
`;

const BrandDescription = styled.p`
  color: #94a3b8;
  margin: 0;
`;

const FooterLinks = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-8);
`;

const FooterSection = styled.div``;

const FooterSectionTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: white;
  margin-bottom: var(--space-4);
`;

const FooterLink = styled(Link)`
  display: block;
  color: #94a3b8;
  text-decoration: none;
  margin-bottom: var(--space-2);
  transition: color 0.2s ease;

  &:hover {
    color: white;
  }
`;

const ExternalLink = styled.a`
  display: block;
  color: #94a3b8;
  text-decoration: none;
  margin-bottom: var(--space-2);
  transition: color 0.2s ease;

  &:hover {
    color: white;
  }
`;

const FooterBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space-8);
  border-top: 1px solid #334155;
  color: #64748b;
  font-size: 0.875rem;

  @media (max-width: 640px) {
    flex-direction: column;
    gap: var(--space-4);
    text-align: center;
  }
`;

const FooterStatus = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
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

const Footer = () => {
  return (
    <FooterWrapper>
      <Container>
        <FooterContent>
          <FooterBrand>
            <BrandIcon>YT</BrandIcon>
            <BrandInfo>
              <BrandTitle>ytgTonz</BrandTitle>
              <BrandDescription>Building digital experiences that matter</BrandDescription>
            </BrandInfo>
          </FooterBrand>
          
          <FooterLinks>
            <FooterSection>
              <FooterSectionTitle>Connect</FooterSectionTitle>
              <ExternalLink href="https://github.com/ytgTonz" target="_blank" rel="noopener noreferrer">GitHub</ExternalLink>
              <ExternalLink href="https://www.youtube.com/@_firstframe" target="_blank" rel="noopener noreferrer">YouTube</ExternalLink>
              <ExternalLink href="mailto:contact@ytgtonz.dev">Email</ExternalLink>
            </FooterSection>
            
            <FooterSection>
              <FooterSectionTitle>Projects</FooterSectionTitle>
              <FooterLink to="/projects">Portfolio</FooterLink>
              <FooterLink to="/playground">Playground</FooterLink>
              <FooterLink to="/about">About</FooterLink>
            </FooterSection>
          </FooterLinks>
        </FooterContent>
        
        <FooterBottom>
          <p>&copy; 2025 ytgTonz. Built with passion and modern web technologies.</p>
          <FooterStatus>
            <StatusDot />
            <span>All systems operational</span>
          </FooterStatus>
        </FooterBottom>
      </Container>
    </FooterWrapper>
  );
};

export default Footer;