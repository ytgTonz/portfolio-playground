import React, { useState, useCallback } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { 
  CheckCircle, 
  XCircle, 
  Copy, 
  Download, 
  Upload, 
  Minimize2, 
  Maximize2,
  RefreshCw 
} from 'lucide-react';

const JSONFormatterContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 600px;
`;

const FormatterHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--border);
  background: var(--bg-secondary);
`;

const FormatterTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
`;

const FormatterActions = styled.div`
  display: flex;
  gap: var(--space-2);
`;

const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-secondary);
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: var(--bg-tertiary);
    color: var(--text-primary);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &.success {
    background: var(--success);
    color: white;
    border-color: var(--success);
  }

  &.error {
    background: var(--error);
    color: white;
    border-color: var(--error);
  }
`;

const FormatterMain = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
`;

const InputSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  border-right: 1px solid var(--border);
`;

const OutputSection = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-3) var(--space-4);
  background: var(--bg-tertiary);
  border-bottom: 1px solid var(--border);
  font-size: 0.875rem;
  font-weight: 500;
`;

const SectionTitle = styled.div`
  color: var(--text-primary);
`;

const StatusIndicator = styled.div`
  display: flex;
  align-items: center;
  gap: var(--space-2);
  color: ${props => props.valid ? 'var(--success)' : 'var(--error)'};
  font-size: 0.75rem;
`;

const TextArea = styled.textarea`
  flex: 1;
  padding: var(--space-4);
  border: none;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
  font-size: 0.875rem;
  line-height: 1.5;
  resize: none;
  outline: none;

  &::placeholder {
    color: var(--text-secondary);
  }

  &:focus {
    background: var(--bg-secondary);
  }
`;

const OutputArea = styled.pre`
  flex: 1;
  padding: var(--space-4);
  margin: 0;
  background: var(--bg-primary);
  color: var(--text-primary);
  font-family: 'Fira Code', 'Monaco', 'Cascadia Code', monospace;
  font-size: 0.875rem;
  line-height: 1.5;
  overflow: auto;
  white-space: pre-wrap;
  word-break: break-word;

  &.error {
    color: var(--error);
    background: rgba(239, 68, 68, 0.1);
  }
`;

const StatsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--space-2) var(--space-4);
  background: var(--bg-tertiary);
  border-top: 1px solid var(--border);
  font-size: 0.75rem;
  color: var(--text-secondary);
`;

const JSONFormatter = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isValid, setIsValid] = useState(null);
  const [error, setError] = useState('');
  const [copyStatus, setCopyStatus] = useState(null);
  const [stats, setStats] = useState({ size: 0, lines: 0, chars: 0 });

  const sampleJSON = {
    name: "John Doe",
    age: 30,
    email: "john@example.com",
    address: {
      street: "123 Main St",
      city: "New York",
      country: "USA"
    },
    hobbies: ["reading", "coding", "traveling"],
    active: true
  };

  const formatJSON = useCallback((jsonString, indent = 2) => {
    try {
      const parsed = JSON.parse(jsonString);
      const formatted = JSON.stringify(parsed, null, indent);
      
      setOutput(formatted);
      setIsValid(true);
      setError('');
      
      // Update stats
      setStats({
        size: new Blob([formatted]).size,
        lines: formatted.split('\n').length,
        chars: formatted.length
      });
      
      return formatted;
    } catch (err) {
      setOutput('');
      setIsValid(false);
      setError(err.message);
      setStats({ size: 0, lines: 0, chars: 0 });
      return null;
    }
  }, []);

  const minifyJSON = useCallback(() => {
    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      
      setOutput(minified);
      setIsValid(true);
      setError('');
      
      setStats({
        size: new Blob([minified]).size,
        lines: 1,
        chars: minified.length
      });
    } catch (err) {
      setOutput('');
      setIsValid(false);
      setError(err.message);
    }
  }, [input]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInput(value);
    
    if (value.trim()) {
      formatJSON(value);
    } else {
      setOutput('');
      setIsValid(null);
      setError('');
      setStats({ size: 0, lines: 0, chars: 0 });
    }
  };

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus('success');
      setTimeout(() => setCopyStatus(null), 2000);
    } catch (err) {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus(null), 2000);
    }
  };

  const downloadJSON = () => {
    if (!output) return;
    
    const blob = new Blob([output], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'formatted.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const loadSample = () => {
    const sampleString = JSON.stringify(sampleJSON, null, 2);
    setInput(sampleString);
    formatJSON(sampleString);
  };

  const clearAll = () => {
    setInput('');
    setOutput('');
    setIsValid(null);
    setError('');
    setStats({ size: 0, lines: 0, chars: 0 });
  };

  return (
    <JSONFormatterContainer>
      <FormatterHeader>
        <FormatterTitle>JSON Tools</FormatterTitle>
        <FormatterActions>
          <ActionButton onClick={() => formatJSON(input, 2)}>
            <Maximize2 size={16} />
            Format
          </ActionButton>
          <ActionButton onClick={minifyJSON}>
            <Minimize2 size={16} />
            Minify
          </ActionButton>
          <ActionButton onClick={loadSample}>
            <Upload size={16} />
            Sample
          </ActionButton>
          <ActionButton onClick={() => copyToClipboard(output)} disabled={!output}>
            <Copy size={16} />
            {copyStatus === 'success' ? 'Copied!' : 'Copy'}
          </ActionButton>
          <ActionButton onClick={downloadJSON} disabled={!output}>
            <Download size={16} />
            Download
          </ActionButton>
          <ActionButton onClick={clearAll}>
            <RefreshCw size={16} />
            Clear
          </ActionButton>
        </FormatterActions>
      </FormatterHeader>

      <FormatterMain>
        <InputSection>
          <SectionHeader>
            <SectionTitle>Input JSON</SectionTitle>
            <StatusIndicator valid={isValid}>
              {isValid === true && (
                <>
                  <CheckCircle size={14} />
                  Valid JSON
                </>
              )}
              {isValid === false && (
                <>
                  <XCircle size={14} />
                  Invalid JSON
                </>
              )}
            </StatusIndicator>
          </SectionHeader>
          <TextArea
            value={input}
            onChange={handleInputChange}
            placeholder="Paste your JSON here or click 'Sample' to load example data..."
          />
        </InputSection>

        <OutputSection>
          <SectionHeader>
            <SectionTitle>Formatted Output</SectionTitle>
            {stats.chars > 0 && (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                {stats.chars} chars, {stats.lines} lines, {stats.size} bytes
              </div>
            )}
          </SectionHeader>
          <OutputArea className={isValid === false ? 'error' : ''}>
            {error || output || 'Formatted JSON will appear here...'}
          </OutputArea>
        </OutputSection>
      </FormatterMain>

      <StatsBar>
        <div>
          {input.length > 0 && (
            <>Input: {input.length} characters</>
          )}
        </div>
        <div>
          {output.length > 0 && (
            <>Output: {output.length} characters</>
          )}
        </div>
      </StatsBar>
    </JSONFormatterContainer>
  );
};

export default JSONFormatter;