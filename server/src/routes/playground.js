const express = require('express');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

// @desc    Get playground tools
// @route   GET /api/playground/tools
// @access  Public
const getPlaygroundTools = asyncHandler(async (req, res) => {
  const tools = [
    {
      id: 'code-editor',
      name: 'Code Editor',
      description: 'Multi-language code editor with syntax highlighting and live preview',
      category: 'development',
      features: [
        'HTML, CSS, JavaScript, JSON support',
        'Syntax highlighting',
        'Live preview',
        'Error detection',
        'Code templates',
        'Auto-completion'
      ],
      status: 'coming-soon',
      icon: 'code',
      estimatedRelease: '2024-02-15'
    },
    {
      id: 'api-tester',
      name: 'API Tester',
      description: 'Test REST APIs with various HTTP methods and request configurations',
      category: 'testing',
      features: [
        'GET, POST, PUT, DELETE, PATCH support',
        'Custom headers configuration',
        'Request/response viewer',
        'JSON formatting',
        'History tracking',
        'Authentication support'
      ],
      status: 'coming-soon',
      icon: 'test-tube',
      estimatedRelease: '2024-02-20'
    },
    {
      id: 'color-tools',
      name: 'Color Tools',
      description: 'Comprehensive color utilities for designers and developers',
      category: 'design',
      features: [
        'Color picker with multiple formats',
        'Gradient generator',
        'Palette creation',
        'Color conversion (HEX, RGB, HSL)',
        'Accessibility checker',
        'Color harmony generator'
      ],
      status: 'coming-soon',
      icon: 'palette',
      estimatedRelease: '2024-02-25'
    },
    {
      id: 'json-formatter',
      name: 'JSON Tools',
      description: 'Format, validate, and manipulate JSON data with ease',
      category: 'utilities',
      features: [
        'JSON formatting and beautification',
        'Syntax validation',
        'Minify/compress JSON',
        'Error highlighting',
        'Schema validation',
        'JSON to CSV conversion'
      ],
      status: 'coming-soon',
      icon: 'file-text',
      estimatedRelease: '2024-03-01'
    },
    {
      id: 'markdown-editor',
      name: 'Markdown Editor',
      description: 'Real-time markdown editor with live preview',
      category: 'writing',
      features: [
        'Live markdown preview',
        'Syntax highlighting',
        'Table editor',
        'Math formulas support',
        'Export to HTML/PDF',
        'Collaborative editing'
      ],
      status: 'planned',
      icon: 'edit',
      estimatedRelease: '2024-03-15'
    },
    {
      id: 'image-optimizer',
      name: 'Image Optimizer',
      description: 'Optimize and convert images for web use',
      category: 'media',
      features: [
        'Multiple format support',
        'Compression with quality control',
        'Batch processing',
        'Resize and crop',
        'Format conversion',
        'WebP/AVIF support'
      ],
      status: 'planned',
      icon: 'image',
      estimatedRelease: '2024-04-01'
    }
  ];

  const { category, status } = req.query;
  let filteredTools = tools;

  if (category) {
    filteredTools = filteredTools.filter(tool => 
      tool.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (status) {
    filteredTools = filteredTools.filter(tool => 
      tool.status === status
    );
  }

  res.status(200).json({
    success: true,
    count: filteredTools.length,
    data: filteredTools
  });
});

// @desc    Get single playground tool
// @route   GET /api/playground/tools/:id
// @access  Public
const getPlaygroundTool = asyncHandler(async (req, res) => {
  const { id } = req.params;

  const tools = [
    {
      id: 'code-editor',
      name: 'Code Editor',
      description: 'Multi-language code editor with syntax highlighting and live preview',
      longDescription: `
        Our advanced code editor provides a comprehensive development environment right in your browser. 
        Built with Monaco Editor (the same engine that powers VS Code), it offers professional-grade 
        features including intelligent syntax highlighting, auto-completion, and real-time error detection.
        
        Perfect for quick prototyping, learning, or experimenting with new ideas without the need 
        to set up a local development environment.
      `,
      category: 'development',
      features: [
        'HTML, CSS, JavaScript, JSON support',
        'Syntax highlighting with 20+ themes',
        'Live preview with iframe sandboxing',
        'Intelligent error detection',
        'Code templates and snippets',
        'Auto-completion and IntelliSense',
        'Multiple cursor support',
        'Find and replace functionality',
        'Keyboard shortcuts (VS Code compatible)'
      ],
      techSpecs: {
        editor: 'Monaco Editor',
        themes: ['Dark+', 'Light+', 'Monokai', 'Solarized'],
        languages: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'JSON', 'Markdown'],
        performance: 'Optimized for large files (up to 1MB)',
        browser: 'Modern browsers (Chrome 70+, Firefox 65+, Safari 12+)'
      },
      status: 'coming-soon',
      icon: 'code',
      estimatedRelease: '2024-02-15',
      roadmap: [
        { version: '1.0', features: ['Basic editor with syntax highlighting'], status: 'in-progress' },
        { version: '1.1', features: ['Live preview', 'Error detection'], status: 'planned' },
        { version: '1.2', features: ['Code templates', 'Themes'], status: 'planned' },
        { version: '2.0', features: ['Collaborative editing', 'Plugin system'], status: 'future' }
      ]
    }
  ];

  const tool = tools.find(t => t.id === id);

  if (!tool) {
    return res.status(404).json({
      success: false,
      error: 'Tool not found'
    });
  }

  res.status(200).json({
    success: true,
    data: tool
  });
});

// @desc    Get playground categories
// @route   GET /api/playground/categories
// @access  Public
const getPlaygroundCategories = asyncHandler(async (req, res) => {
  const categories = [
    {
      id: 'development',
      name: 'Development',
      description: 'Code editors, debuggers, and development utilities',
      icon: 'code',
      toolCount: 2,
      color: '#3b82f6'
    },
    {
      id: 'testing',
      name: 'Testing',
      description: 'API testing, load testing, and debugging tools',
      icon: 'test-tube',
      toolCount: 1,
      color: '#10b981'
    },
    {
      id: 'design',
      name: 'Design',
      description: 'Color tools, typography, and visual design utilities',
      icon: 'palette',
      toolCount: 1,
      color: '#f59e0b'
    },
    {
      id: 'utilities',
      name: 'Utilities',
      description: 'JSON formatters, converters, and general utilities',
      icon: 'tool',
      toolCount: 1,
      color: '#8b5cf6'
    },
    {
      id: 'writing',
      name: 'Writing',
      description: 'Markdown editors, note-taking, and documentation tools',
      icon: 'edit',
      toolCount: 1,
      color: '#ef4444'
    },
    {
      id: 'media',
      name: 'Media',
      description: 'Image optimization, video tools, and media utilities',
      icon: 'image',
      toolCount: 1,
      color: '#06b6d4'
    }
  ];

  res.status(200).json({
    success: true,
    data: categories
  });
});

// @desc    Execute code (placeholder for future implementation)
// @route   POST /api/playground/execute
// @access  Public
const executeCode = asyncHandler(async (req, res) => {
  const { language, code } = req.body;

  // This is a placeholder - actual code execution would require
  // secure sandboxing and proper security measures
  res.status(200).json({
    success: true,
    message: 'Code execution feature coming soon',
    data: {
      language,
      codeLength: code ? code.length : 0,
      note: 'For security reasons, server-side code execution is not yet implemented. Use the client-side preview for now.'
    }
  });
});

// @desc    Save playground session
// @route   POST /api/playground/sessions
// @access  Public
const saveSession = asyncHandler(async (req, res) => {
  const { toolId, name, data } = req.body;

  // Mock session save - would typically save to database
  const session = {
    id: `session_${Date.now()}`,
    toolId,
    name: name || 'Untitled Session',
    data,
    createdAt: new Date(),
    updatedAt: new Date()
  };

  res.status(201).json({
    success: true,
    message: 'Session saved successfully',
    data: session
  });
});

// @desc    Get user sessions
// @route   GET /api/playground/sessions
// @access  Public
const getSessions = asyncHandler(async (req, res) => {
  const { toolId } = req.query;

  // Mock sessions - would typically fetch from database
  const mockSessions = [
    {
      id: 'session_1',
      toolId: 'code-editor',
      name: 'React Component Example',
      preview: 'function Button({ children, onClick }) {...',
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-21')
    },
    {
      id: 'session_2',
      toolId: 'json-formatter',
      name: 'API Response Schema',
      preview: '{"users": [{"id": 1, "name": "John"},...',
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-18')
    }
  ];

  let filteredSessions = mockSessions;
  if (toolId) {
    filteredSessions = mockSessions.filter(session => session.toolId === toolId);
  }

  res.status(200).json({
    success: true,
    count: filteredSessions.length,
    data: filteredSessions
  });
});

// Mount routes
router.get('/tools', getPlaygroundTools);
router.get('/tools/:id', getPlaygroundTool);
router.get('/categories', getPlaygroundCategories);
router.post('/execute', executeCode);
router.post('/sessions', saveSession);
router.get('/sessions', getSessions);

module.exports = router;