# ytgTonz Portfolio - MERN Stack

A modern, full-stack portfolio website built with the MERN stack (MongoDB, Express.js, React, Node.js), featuring an integrated code playground and professional architecture.

## 🏗️ Architecture

This application follows modern software engineering practices with:
- **Frontend**: React 18 with hooks, React Router, Styled Components
- **Backend**: Node.js/Express with MVC architecture
- **Database**: MongoDB with Mongoose ODM
- **Architecture Patterns**: Clean Architecture, Repository Pattern, Service Layer

## ✨ Features

### Portfolio
- **Modern React UI**: Component-based architecture with animations
- **Responsive Design**: Mobile-first responsive design
- **Theme System**: Dark/light mode with Context API
- **Project Management**: Full CRUD operations for projects
- **Contact System**: Contact form with email notifications
- **Analytics**: User interaction tracking

### Code Playground
- **Monaco Editor**: Professional code editor with syntax highlighting
- **Live Preview**: Real-time code execution and output display
- **API Tester**: Test REST endpoints with different HTTP methods
- **Color Tools**: Color picker and gradient generator
- **JSON Formatter**: Format, minify, and validate JSON data

## 🚀 Quick Start

### Prerequisites
- Node.js >= 16.0.0
- MongoDB (local or cloud)
- npm or yarn

### Installation

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

2. **Environment Setup:**
   ```bash
   # Server environment
   cp server/.env.example server/.env
   # Client environment  
   cp client/.env.example client/.env
   ```

3. **Start development servers:**
   ```bash
   npm run dev
   ```

This will start:
- React development server on `http://localhost:3000`
- Express API server on `http://localhost:5000`

## 📁 Project Structure

```
ytgtonz-portfolio/
├── client/                 # React Frontend
│   ├── public/            # Public assets
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # React Context providers
│   │   ├── services/      # API service layer
│   │   ├── hooks/         # Custom React hooks
│   │   └── assets/        # Images, styles, etc.
│   └── package.json
├── server/                # Express Backend
│   ├── src/
│   │   ├── controllers/   # Route controllers (business logic)
│   │   ├── models/        # MongoDB/Mongoose models
│   │   ├── routes/        # Express routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── validators/    # Input validation schemas
│   │   ├── services/      # Business logic services
│   │   ├── utils/         # Utility functions
│   │   └── config/        # Configuration files
│   └── package.json
└── package.json           # Root package with dev scripts
```

## Customization

### Personal Information
Edit the following in `index.html`:
- Hero title and description
- Project cards and links
- Footer contact information
- Navigation links

### Styling
Modify CSS variables in `css/styles.css`:
```css
:root {
    --accent: #007aff;        /* Primary accent color */
    --text-primary: #000;     /* Main text color */
    --bg-primary: #fff;       /* Background color */
    /* ... more variables */
}
```

### API Integration
Update `js/app.js` API configuration:
```javascript
const API_CONFIG = {
    baseURL: 'https://your-api.com/api',
    endpoints: {
        profile: '/profile',
        projects: '/projects',
        // ... your endpoints
    }
};
```

## Playground Features

### Code Editor
- Syntax highlighting for HTML, CSS, JavaScript, JSON
- Live preview with iframe sandboxing
- Template examples for quick start
- Error handling and display

### API Tester
- Support for GET, POST, PUT, DELETE requests
- JSON request body editor
- Formatted response display
- Error handling and status codes

### Color Tools
- Interactive color picker with HEX, RGB, HSL values
- Gradient generator with multiple directions
- Copy-ready CSS output

### JSON Formatter
- Format and beautify JSON
- Minify JSON for production
- Real-time validation
- Error highlighting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Features

- CSS animations and transitions
- Intersection Observer for scroll animations
- Service Worker ready (PWA support)
- Performance monitoring
- Responsive images and layouts

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across different browsers
5. Submit a pull request

## License

MIT License - feel free to use this project for your own portfolio!

## Deployment

### GitHub Pages
1. Push to GitHub repository
2. Enable GitHub Pages in repository settings
3. Select source branch (usually `main`)

### Netlify
1. Connect your GitHub repository
2. Deploy automatically on push

### Vercel
1. Import your GitHub repository
2. Deploy with zero configuration

---

**Ready to showcase your work and experiment with code!** 🚀