const express = require('express');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

// @desc    Get gallery photos
// @route   GET /api/gallery/photos
// @access  Public
const getGalleryPhotos = asyncHandler(async (req, res) => {
  const { page = 1, limit = 12, category, tag } = req.query;

  // Mock gallery data - replace with actual database queries
  const mockPhotos = [
    {
      id: 1,
      title: 'Sunset Development Session',
      description: 'Coding during golden hour with a beautiful sunset view',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      category: 'workspace',
      tags: ['coding', 'sunset', 'workspace', 'inspiration'],
      camera: 'Canon EOS R5',
      lens: '24-70mm f/2.8',
      settings: { aperture: 'f/4', shutter: '1/125s', iso: 400 },
      location: 'Home Office',
      takenAt: new Date('2024-01-20'),
      uploadedAt: new Date('2024-01-21'),
      featured: true,
      likes: 45,
      views: 234
    },
    {
      id: 2,
      title: 'Multiple Monitor Setup',
      description: 'My current development setup with dual 4K monitors',
      url: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&h=300&fit=crop',
      category: 'tech',
      tags: ['setup', 'monitors', 'workspace', 'productivity'],
      camera: 'iPhone 14 Pro',
      lens: 'Built-in',
      settings: { aperture: 'f/1.8', shutter: '1/60s', iso: 200 },
      location: 'Home Office',
      takenAt: new Date('2024-01-18'),
      uploadedAt: new Date('2024-01-19'),
      featured: false,
      likes: 32,
      views: 189
    },
    {
      id: 3,
      title: 'Code Review Session',
      description: 'Late night debugging and code review with coffee',
      url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
      category: 'development',
      tags: ['coding', 'debugging', 'coffee', 'night'],
      camera: 'Sony A7 III',
      lens: '50mm f/1.4',
      settings: { aperture: 'f/2.8', shutter: '1/80s', iso: 800 },
      location: 'Home Office',
      takenAt: new Date('2024-01-15'),
      uploadedAt: new Date('2024-01-16'),
      featured: true,
      likes: 67,
      views: 312
    },
    {
      id: 4,
      title: 'Mobile Development',
      description: 'Testing responsive design on various devices',
      url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop',
      category: 'mobile',
      tags: ['mobile', 'responsive', 'testing', 'devices'],
      camera: 'Canon EOS R6',
      lens: '35mm f/1.8',
      settings: { aperture: 'f/3.2', shutter: '1/100s', iso: 320 },
      location: 'Studio',
      takenAt: new Date('2024-01-12'),
      uploadedAt: new Date('2024-01-13'),
      featured: false,
      likes: 28,
      views: 156
    },
    {
      id: 5,
      title: 'Team Collaboration',
      description: 'Whiteboard session planning new features',
      url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
      category: 'collaboration',
      tags: ['team', 'planning', 'whiteboard', 'brainstorming'],
      camera: 'iPhone 13 Pro',
      lens: 'Built-in Ultra Wide',
      settings: { aperture: 'f/2.4', shutter: '1/120s', iso: 100 },
      location: 'Office',
      takenAt: new Date('2024-01-10'),
      uploadedAt: new Date('2024-01-11'),
      featured: true,
      likes: 51,
      views: 278
    },
    {
      id: 6,
      title: 'Conference Speaking',
      description: 'Presenting at a web development conference',
      url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=300&fit=crop',
      category: 'speaking',
      tags: ['conference', 'speaking', 'presentation', 'community'],
      camera: 'Nikon D850',
      lens: '85mm f/1.8',
      settings: { aperture: 'f/2.8', shutter: '1/250s', iso: 1600 },
      location: 'Tech Conference Center',
      takenAt: new Date('2024-01-05'),
      uploadedAt: new Date('2024-01-06'),
      featured: false,
      likes: 73,
      views: 445
    }
  ];

  // Apply filters
  let filteredPhotos = [...mockPhotos];
  
  if (category) {
    filteredPhotos = filteredPhotos.filter(photo => 
      photo.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  if (tag) {
    filteredPhotos = filteredPhotos.filter(photo => 
      photo.tags.some(photoTag => 
        photoTag.toLowerCase().includes(tag.toLowerCase())
      )
    );
  }

  // Sort by upload date (newest first)
  filteredPhotos.sort((a, b) => new Date(b.uploadedAt) - new Date(a.uploadedAt));

  // Apply pagination
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  const endIndex = startIndex + parseInt(limit);
  const paginatedPhotos = filteredPhotos.slice(startIndex, endIndex);

  res.status(200).json({
    success: true,
    count: paginatedPhotos.length,
    total: filteredPhotos.length,
    pagination: {
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(filteredPhotos.length / parseInt(limit))
    },
    data: paginatedPhotos
  });
});

// @desc    Get single photo
// @route   GET /api/gallery/photos/:id
// @access  Public
const getPhoto = asyncHandler(async (req, res) => {
  const { id } = req.params;

  // Mock finding photo - replace with actual database query
  const mockPhotos = [
    {
      id: 1,
      title: 'Sunset Development Session',
      description: 'Coding during golden hour with a beautiful sunset view. This photo captures the perfect moment when productivity meets inspiration.',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=800&fit=crop',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      category: 'workspace',
      tags: ['coding', 'sunset', 'workspace', 'inspiration'],
      camera: 'Canon EOS R5',
      lens: '24-70mm f/2.8',
      settings: { 
        aperture: 'f/4', 
        shutter: '1/125s', 
        iso: 400,
        focalLength: '35mm'
      },
      location: 'Home Office',
      takenAt: new Date('2024-01-20'),
      uploadedAt: new Date('2024-01-21'),
      featured: true,
      likes: 45,
      views: 234,
      comments: [
        {
          id: 1,
          author: 'dev_enthusiast',
          content: 'Amazing shot! Love the lighting.',
          createdAt: new Date('2024-01-21')
        }
      ]
    }
  ];

  const photo = mockPhotos.find(p => p.id === parseInt(id));

  if (!photo) {
    return res.status(404).json({
      success: false,
      error: 'Photo not found'
    });
  }

  // Increment view count (in real app, this would update database)
  photo.views += 1;

  res.status(200).json({
    success: true,
    data: photo
  });
});

// @desc    Get gallery categories
// @route   GET /api/gallery/categories
// @access  Public
const getGalleryCategories = asyncHandler(async (req, res) => {
  // Mock categories - replace with actual database query
  const categories = [
    { name: 'Workspace', slug: 'workspace', count: 8 },
    { name: 'Development', slug: 'development', count: 12 },
    { name: 'Technology', slug: 'tech', count: 6 },
    { name: 'Mobile', slug: 'mobile', count: 4 },
    { name: 'Collaboration', slug: 'collaboration', count: 5 },
    { name: 'Speaking', slug: 'speaking', count: 3 }
  ];

  res.status(200).json({
    success: true,
    data: categories
  });
});

// @desc    Get featured photos
// @route   GET /api/gallery/featured
// @access  Public
const getFeaturedPhotos = asyncHandler(async (req, res) => {
  const { limit = 6 } = req.query;

  // Mock featured photos - replace with actual database query
  const featuredPhotos = [
    {
      id: 1,
      title: 'Sunset Development Session',
      url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
      category: 'workspace'
    },
    {
      id: 3,
      title: 'Code Review Session',
      url: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=300&fit=crop',
      category: 'development'
    },
    {
      id: 5,
      title: 'Team Collaboration',
      url: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=300&fit=crop',
      category: 'collaboration'
    }
  ].slice(0, parseInt(limit));

  res.status(200).json({
    success: true,
    data: featuredPhotos
  });
});

// Mount routes
router.get('/photos', getGalleryPhotos);
router.get('/photos/:id', getPhoto);
router.get('/categories', getGalleryCategories);
router.get('/featured', getFeaturedPhotos);

module.exports = router;