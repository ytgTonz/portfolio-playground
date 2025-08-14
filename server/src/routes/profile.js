const express = require('express');
const asyncHandler = require('../utils/asyncHandler');

const router = express.Router();

// @desc    Get profile information
// @route   GET /api/profile
// @access  Public
const getProfile = asyncHandler(async (req, res) => {
  // This could come from a database in the future
  const profile = {
    name: 'ytgTonz',
    title: 'Full-Stack Developer & Content Creator',
    description: 'Passionate about technology and creating meaningful digital experiences',
    bio: `I'm a full-stack developer and content creator who believes in the power of clean code 
          and thoughtful design. My journey in tech started with curiosity and has evolved into 
          a passion for building solutions that make a difference.`,
    avatar: '/images/avatar.jpg',
    location: 'Remote',
    website: 'https://ytgtonz.dev',
    email: 'contact@ytgtonz.dev',
    social: {
      github: 'https://github.com/ytgTonz',
      youtube: 'https://www.youtube.com/@_firstframe',
      linkedin: 'https://linkedin.com/in/ytgtonz',
      twitter: 'https://twitter.com/ytgtonz'
    },
    skills: {
      frontend: ['JavaScript', 'React', 'Vue.js', 'TypeScript', 'CSS3'],
      backend: ['Node.js', 'Express', 'Python', 'PostgreSQL', 'MongoDB'],
      tools: ['Docker', 'AWS', 'Git', 'Linux', 'Figma']
    },
    experience: '3+',
    projects: '15+',
    availability: 'Available for projects'
  };

  res.status(200).json({
    success: true,
    data: profile
  });
});

router.get('/', getProfile);

module.exports = router;