const express = require('express');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

// @desc    Get all blog posts
// @route   GET /api/blog/posts
// @access  Public
const getBlogPosts = asyncHandler(async (req, res) => {
  const { limit = 10, page = 1, category, featured } = req.query;

  // Mock blog posts data - replace with actual database queries
  const mockPosts = [
    {
      id: 1,
      title: 'Building Modern Web Applications with React',
      slug: 'building-modern-web-apps-react',
      excerpt: 'A comprehensive guide to building scalable React applications with modern tools and best practices.',
      content: 'Full content would go here...',
      author: 'ytgTonz',
      category: 'React',
      tags: ['React', 'JavaScript', 'Web Development'],
      featured: true,
      published: true,
      publishedAt: new Date('2024-01-15'),
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-15'),
      readTime: 8,
      views: 1234,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'MERN Stack Development Best Practices',
      slug: 'mern-stack-best-practices',
      excerpt: 'Learn the essential best practices for building full-stack applications with MongoDB, Express, React, and Node.js.',
      content: 'Full content would go here...',
      author: 'ytgTonz',
      category: 'Full Stack',
      tags: ['MERN', 'MongoDB', 'Express', 'React', 'Node.js'],
      featured: true,
      published: true,
      publishedAt: new Date('2024-01-08'),
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-08'),
      readTime: 12,
      views: 2156,
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'Understanding JavaScript Closures and Scope',
      slug: 'javascript-closures-scope',
      excerpt: 'Deep dive into JavaScript closures, scope chain, and how they work under the hood.',
      content: 'Full content would go here...',
      author: 'ytgTonz',
      category: 'JavaScript',
      tags: ['JavaScript', 'Closures', 'Scope'],
      featured: false,
      published: true,
      publishedAt: new Date('2024-01-01'),
      createdAt: new Date('2023-12-28'),
      updatedAt: new Date('2024-01-01'),
      readTime: 6,
      views: 892,
      image: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=800&h=400&fit=crop'
    }
  ];

  // Apply filters
  let filteredPosts = mockPosts.filter(post => post.published);
  
  if (category) {
    filteredPosts = filteredPosts.filter(post => 
      post.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (featured === 'true') {
    filteredPosts = filteredPosts.filter(post => post.featured);
  }

  // Apply pagination
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  const endIndex = startIndex + parseInt(limit);
  const paginatedPosts = filteredPosts.slice(startIndex, endIndex);

  res.status(200).json({
    success: true,
    count: paginatedPosts.length,
    total: filteredPosts.length,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(filteredPosts.length / parseInt(limit))
    },
    data: paginatedPosts
  });
});

// @desc    Get single blog post
// @route   GET /api/blog/posts/:slug
// @access  Public
const getBlogPost = asyncHandler(async (req, res, next) => {
  const { slug } = req.params;

  // Mock finding post by slug - replace with actual database query
  const mockPosts = [
    {
      id: 1,
      title: 'Building Modern Web Applications with React',
      slug: 'building-modern-web-apps-react',
      excerpt: 'A comprehensive guide to building scalable React applications with modern tools and best practices.',
      content: `# Building Modern Web Applications with React

React has revolutionized the way we build user interfaces. In this comprehensive guide, we'll explore the best practices for building scalable React applications.

## Getting Started

First, let's set up our development environment...

## Component Architecture

The key to a maintainable React application is a well-thought-out component architecture...

## State Management

Modern React applications benefit from proper state management solutions...

## Performance Optimization

Here are some key strategies for optimizing React application performance...

## Conclusion

Building modern web applications with React requires understanding of these fundamental concepts...`,
      author: 'ytgTonz',
      category: 'React',
      tags: ['React', 'JavaScript', 'Web Development'],
      featured: true,
      published: true,
      publishedAt: new Date('2024-01-15'),
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-15'),
      readTime: 8,
      views: 1234,
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop'
    }
  ];

  const post = mockPosts.find(p => p.slug === slug);

  if (!post) {
    return res.status(404).json({
      success: false,
      error: 'Blog post not found'
    });
  }

  // Increment view count (in real app, this would update database)
  post.views += 1;

  res.status(200).json({
    success: true,
    data: post
  });
});

// @desc    Get blog categories
// @route   GET /api/blog/categories
// @access  Public
const getBlogCategories = asyncHandler(async (req, res) => {
  // Mock categories - replace with actual database query
  const categories = [
    { name: 'React', count: 5, slug: 'react' },
    { name: 'JavaScript', count: 8, slug: 'javascript' },
    { name: 'Full Stack', count: 3, slug: 'full-stack' },
    { name: 'Node.js', count: 4, slug: 'nodejs' },
    { name: 'Web Development', count: 12, slug: 'web-development' }
  ];

  res.status(200).json({
    success: true,
    data: categories
  });
});

// @desc    Get featured posts
// @route   GET /api/blog/featured
// @access  Public
const getFeaturedPosts = asyncHandler(async (req, res) => {
  const { limit = 3 } = req.query;

  // This would typically query the database for featured posts
  // For now, using mock data
  const featuredPosts = [
    {
      id: 1,
      title: 'Building Modern Web Applications with React',
      slug: 'building-modern-web-apps-react',
      excerpt: 'A comprehensive guide to building scalable React applications.',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=200&fit=crop',
      publishedAt: new Date('2024-01-15'),
      readTime: 8
    },
    {
      id: 2,
      title: 'MERN Stack Development Best Practices',
      slug: 'mern-stack-best-practices',
      excerpt: 'Essential best practices for full-stack MERN development.',
      image: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=200&fit=crop',
      publishedAt: new Date('2024-01-08'),
      readTime: 12
    }
  ].slice(0, parseInt(limit));

  res.status(200).json({
    success: true,
    data: featuredPosts
  });
});

// Mount routes
router.get('/posts', getBlogPosts);
router.get('/posts/:slug', getBlogPost);
router.get('/categories', getBlogCategories);
router.get('/featured', getFeaturedPosts);

module.exports = router;