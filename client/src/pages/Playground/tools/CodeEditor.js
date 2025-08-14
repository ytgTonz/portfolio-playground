import React, { useState, useRef } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import Editor from '@monaco-editor/react';
import { Play, Download, Save, RotateCcw, Settings } from 'lucide-react';

const CodeEditorContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 600px;
`;

const EditorHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-4) var(--space-6);
  border-bottom: 1px solid var(--border);
  background: var(--bg-secondary);
`;

const EditorTitle = styled.h3`
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
`;

const EditorActions = styled.div`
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

  &.primary {
    background: var(--primary);
    border-color: var(--primary);
    color: white;

    &:hover {
      background: var(--primary-hover);
    }
  }
`;

const EditorMain = styled.div`
  display: flex;
  flex: 1;
  min-height: 0;
`;

const EditorSidebar = styled.div`
  width: 200px;
  background: var(--bg-tertiary);
  border-right: 1px solid var(--border);
  padding: var(--space-4);

  @media (max-width: 768px) {
    display: none;
  }
`;

const LanguageSelector = styled.select`
  width: 100%;
  padding: var(--space-2);
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-primary);
  font-size: 0.875rem;
  margin-bottom: var(--space-4);
`;

const TemplateList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
`;

const TemplateButton = styled.button`
  padding: var(--space-2);
  background: var(--bg-primary);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  color: var(--text-secondary);
  font-size: 0.75rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-align: left;

  &:hover {
    background: var(--bg-secondary);
    color: var(--text-primary);
  }
`;

const EditorContent = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
`;

const EditorTabs = styled.div`
  display: flex;
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
`;

const EditorTab = styled.button`
  padding: var(--space-2) var(--space-4);
  background: ${props => props.active ? 'var(--bg-primary)' : 'transparent'};
  border: none;
  border-bottom: 2px solid ${props => props.active ? 'var(--primary)' : 'transparent'};
  color: ${props => props.active ? 'var(--text-primary)' : 'var(--text-secondary)'};
  font-size: 0.875rem;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    color: var(--text-primary);
    background: var(--bg-primary);
  }
`;

const EditorPane = styled.div`
  flex: 1;
  display: flex;
  min-height: 0;
`;

const PreviewPane = styled.div`
  flex: 1;
  background: white;
  border-left: 1px solid var(--border);
  position: relative;
  
  iframe {
    width: 100%;
    height: 100%;
    border: none;
  }
`;

const PreviewHeader = styled.div`
  padding: var(--space-2) var(--space-4);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border);
  font-size: 0.875rem;
  color: var(--text-secondary);
`;

const CodeEditor = () => {
  const [language, setLanguage] = useState('html');
  const [activeTab, setActiveTab] = useState('editor');
  const [code, setCode] = useState(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Hello World</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100vh;
            margin: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }
        .container {
            text-align: center;
            padding: 2rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 10px;
            backdrop-filter: blur(10px);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Hello, World! 👋</h1>
        <p>Welcome to the Code Playground</p>
        <button onclick="changeColor()">Change Color</button>
    </div>
    
    <script>
        function changeColor() {
            const colors = ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe', '#00f2fe'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.style.background = \`linear-gradient(135deg, \${randomColor} 0%, #764ba2 100%)\`;
        }
    </script>
</body>
</html>`);

  const editorRef = useRef(null);
  const iframeRef = useRef(null);

  const templates = {
    html: [
      { name: 'Basic HTML', code: '<!DOCTYPE html>\n<html>\n<head>\n    <title>Document</title>\n</head>\n<body>\n    <h1>Hello World</h1>\n</body>\n</html>' },
      { name: 'HTML5 Starter', code: '<!DOCTYPE html>\n<html lang="en">\n<head>\n    <meta charset="UTF-8">\n    <meta name="viewport" content="width=device-width, initial-scale=1.0">\n    <title>Document</title>\n</head>\n<body>\n    \n</body>\n</html>' }
    ],
    css: [
      { name: 'CSS Reset', code: '* {\n    margin: 0;\n    padding: 0;\n    box-sizing: border-box;\n}\n\nbody {\n    font-family: Arial, sans-serif;\n    line-height: 1.6;\n}' },
      { name: 'Flexbox Center', code: '.container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 100vh;\n}' }
    ],
    javascript: [
      { name: 'Function Template', code: 'function myFunction() {\n    // Your code here\n    console.log("Hello World!");\n}\n\nmyFunction();' },
      { name: 'Class Template', code: 'class MyClass {\n    constructor(name) {\n        this.name = name;\n    }\n\n    greet() {\n        return `Hello, ${this.name}!`;\n    }\n}\n\nconst instance = new MyClass("World");\nconsole.log(instance.greet());' }
    ]
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    updatePreview();
  };

  const handleCodeChange = (value) => {
    setCode(value);
    if (language === 'html') {
      updatePreview();
    }
  };

  const updatePreview = () => {
    if (iframeRef.current && language === 'html') {
      const iframe = iframeRef.current;
      const doc = iframe.contentDocument || iframe.contentWindow.document;
      doc.open();
      doc.write(code);
      doc.close();
    }
  };

  const runCode = () => {
    updatePreview();
  };

  const downloadCode = () => {
    const extensions = { html: 'html', css: 'css', javascript: 'js', json: 'json' };
    const extension = extensions[language] || 'txt';
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${extension}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const resetCode = () => {
    const defaultCode = templates[language]?.[0]?.code || '';
    setCode(defaultCode);
  };

  const loadTemplate = (template) => {
    setCode(template.code);
  };

  return (
    <CodeEditorContainer>
      <EditorHeader>
        <EditorTitle>Code Editor</EditorTitle>
        <EditorActions>
          <ActionButton onClick={runCode} className="primary">
            <Play size={16} />
            Run
          </ActionButton>
          <ActionButton onClick={downloadCode}>
            <Download size={16} />
            Download
          </ActionButton>
          <ActionButton onClick={resetCode}>
            <RotateCcw size={16} />
            Reset
          </ActionButton>
        </EditorActions>
      </EditorHeader>

      <EditorMain>
        <EditorSidebar>
          <LanguageSelector
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              const defaultCode = templates[e.target.value]?.[0]?.code || '';
              setCode(defaultCode);
            }}
          >
            <option value="html">HTML</option>
            <option value="css">CSS</option>
            <option value="javascript">JavaScript</option>
            <option value="json">JSON</option>
          </LanguageSelector>

          <h4 style={{ fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: 'var(--space-2)' }}>
            Templates
          </h4>
          <TemplateList>
            {templates[language]?.map((template, index) => (
              <TemplateButton
                key={index}
                onClick={() => loadTemplate(template)}
              >
                {template.name}
              </TemplateButton>
            ))}
          </TemplateList>
        </EditorSidebar>

        <EditorContent>
          <EditorTabs>
            <EditorTab
              active={activeTab === 'editor'}
              onClick={() => setActiveTab('editor')}
            >
              Editor
            </EditorTab>
            {language === 'html' && (
              <EditorTab
                active={activeTab === 'preview'}
                onClick={() => setActiveTab('preview')}
              >
                Preview
              </EditorTab>
            )}
          </EditorTabs>

          <EditorPane>
            {activeTab === 'editor' && (
              <div style={{ flex: 1 }}>
                <Editor
                  height="100%"
                  language={language}
                  value={code}
                  theme="vs-dark"
                  onChange={handleCodeChange}
                  onMount={handleEditorDidMount}
                  options={{
                    fontSize: 14,
                    minimap: { enabled: false },
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                  }}
                />
              </div>
            )}
            
            {activeTab === 'preview' && language === 'html' && (
              <PreviewPane>
                <PreviewHeader>Live Preview</PreviewHeader>
                <iframe
                  ref={iframeRef}
                  title="Code Preview"
                  sandbox="allow-scripts"
                />
              </PreviewPane>
            )}
          </EditorPane>
        </EditorContent>
      </EditorMain>
    </CodeEditorContainer>
  );
};

export default CodeEditor;