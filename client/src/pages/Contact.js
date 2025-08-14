import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { Mail, Github, Youtube, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import portfolioAPI from '../services/api';

const ContactSection = styled.section`
  padding: var(--space-20) 0;
  background: var(--bg-primary);
  min-height: 80vh;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-6);
`;

const ContactLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-16);
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: var(--space-12);
  }
`;

const ContactInfo = styled(motion.div)``;

const ContactTitle = styled.h1`
  font-size: 1.875rem;
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--space-6);
  color: var(--text-primary);
`;

const ContactDescription = styled.p`
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--text-secondary);
  margin-bottom: var(--space-8);
`;

const ContactMethods = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
`;

const ContactMethod = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-4);
`;

const ContactIcon = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--primary);
`;

const ContactMethodInfo = styled.div``;

const ContactMethodTitle = styled.h4`
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--space-1);
`;

const ContactMethodValue = styled.p`
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin: 0;
`;

const ContactFormContainer = styled(motion.div)`
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: var(--space-8);
  box-shadow: var(--shadow-sm);
`;

const ContactForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-4);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;

const FormLabel = styled.label`
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-primary);
`;

const FormInput = styled.input`
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.2s ease;
  outline: none;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  &::placeholder {
    color: var(--text-muted);
  }
`;

const FormTextarea = styled.textarea`
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 1rem;
  font-family: inherit;
  transition: all 0.2s ease;
  outline: none;
  resize: vertical;
  min-height: 120px;

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }

  &::placeholder {
    color: var(--text-muted);
  }
`;

const SubmitButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-6);
  background: var(--primary);
  color: white;
  border: none;
  border-radius: var(--radius);
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  width: 100%;

  &:hover:not(:disabled) {
    background: var(--primary-hover);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
  }
`;

const ErrorMessage = styled.span`
  font-size: 0.75rem;
  color: var(--error);
  margin-top: var(--space-1);
`;

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    
    try {
      await portfolioAPI.submitContact(data);
      toast.success('Message sent successfully! I\'ll get back to you soon.', {
        icon: <CheckCircle size={20} />,
      });
      reset();
    } catch (error) {
      toast.error(error.message || 'Failed to send message. Please try again.', {
        icon: <AlertCircle size={20} />,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: <Mail size={24} />,
      title: 'Email',
      value: 'contact@ytgtonz.dev'
    },
    {
      icon: <Github size={24} />,
      title: 'GitHub',
      value: 'github.com/ytgTonz'
    },
    {
      icon: <Youtube size={24} />,
      title: 'YouTube',
      value: '@_firstframe'
    }
  ];

  return (
    <ContactSection>
      <Container>
        <ContactLayout>
          <ContactInfo
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.1 }}
          >
            <ContactTitle>Let's Work Together</ContactTitle>
            <ContactDescription>
              I'm always interested in new opportunities and exciting projects. Whether you have a project in mind or just want to chat about technology, feel free to reach out.
            </ContactDescription>
            
            <ContactMethods>
              {contactMethods.map((method, index) => (
                <ContactMethod key={index}>
                  <ContactIcon>
                    {method.icon}
                  </ContactIcon>
                  <ContactMethodInfo>
                    <ContactMethodTitle>{method.title}</ContactMethodTitle>
                    <ContactMethodValue>{method.value}</ContactMethodValue>
                  </ContactMethodInfo>
                </ContactMethod>
              ))}
            </ContactMethods>
          </ContactInfo>
          
          <ContactFormContainer
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
          >
            <ContactForm onSubmit={handleSubmit(onSubmit)}>
              <FormRow>
                <FormGroup>
                  <FormLabel htmlFor="name">Name *</FormLabel>
                  <FormInput
                    type="text"
                    id="name"
                    placeholder="Your name"
                    {...register('name', { 
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' }
                    })}
                  />
                  {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </FormGroup>
                
                <FormGroup>
                  <FormLabel htmlFor="email">Email *</FormLabel>
                  <FormInput
                    type="email"
                    id="email"
                    placeholder="your.email@example.com"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                  />
                  {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </FormGroup>
              </FormRow>
              
              <FormGroup>
                <FormLabel htmlFor="subject">Subject</FormLabel>
                <FormInput
                  type="text"
                  id="subject"
                  placeholder="What's this about?"
                  {...register('subject')}
                />
              </FormGroup>
              
              <FormGroup>
                <FormLabel htmlFor="message">Message *</FormLabel>
                <FormTextarea
                  id="message"
                  placeholder="Tell me about your project or just say hello!"
                  {...register('message', { 
                    required: 'Message is required',
                    minLength: { value: 10, message: 'Message must be at least 10 characters' }
                  })}
                />
                {errors.message && <ErrorMessage>{errors.message.message}</ErrorMessage>}
              </FormGroup>
              
              <SubmitButton type="submit" disabled={isSubmitting}>
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                <Send size={20} />
              </SubmitButton>
            </ContactForm>
          </ContactFormContainer>
        </ContactLayout>
      </Container>
    </ContactSection>
  );
};

export default Contact;