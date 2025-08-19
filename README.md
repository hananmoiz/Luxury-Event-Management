# 🌟 Eventora - Luxury Event Management Platform

A sophisticated, frontend-only web application for luxury event management and booking. Built with modern technologies and designed for elegance, Eventora showcases premium event planning services with a beautiful dark theme and gold accents.

![Eventora Banner](https://img.shields.io/badge/Eventora-Luxury%20Events-gold?style=for-the-badge&logo=star&logoColor=white)

## ✨ Features

### 🎯 Core Functionality
- **Multi-Page Architecture** - Dynamic routing with dedicated pages for all services
- **Responsive Design** - Beautiful interface that works on all devices
- **Dark Theme** - Sophisticated black and gold luxury aesthetic
- **Contact Form** - Direct email sending without backend requirements
- **Reviews System** - Client testimonials with star ratings and feedback
- **Portfolio Gallery** - Showcase of previous events with category filtering

### 📧 Frontend Email System
- **EmailJS Integration** - Send emails directly from the browser
- **No Backend Required** - Works on any static hosting service
- **Professional Templates** - Branded email formatting with reply-to functionality
- **Free Tier** - 200 emails per month included

### ⭐ Reviews & Testimonials
- **Interactive Rating System** - 5-star rating with visual feedback
- **User Submissions** - Clients can share their experiences
- **Local Storage** - Reviews persist across browser sessions
- **Event Categories** - Reviews organized by event type
- **Helpful Voting** - Community engagement features

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Full type safety and better development experience
- **Vite** - Lightning-fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework for styling
- **Wouter** - Lightweight client-side routing

### UI Components
- **Radix UI** - Accessible, unstyled UI primitives
- **Shadcn/UI** - Beautiful, reusable component library
- **Lucide React** - Modern icon library
- **Framer Motion** - Smooth animations and transitions

### Form Handling
- **React Hook Form** - Performant forms with minimal re-renders
- **Zod** - TypeScript-first schema validation
- **EmailJS** - Browser-based email sending service

### State Management
- **TanStack Query** - Server state management and caching
- **Local Storage** - Client-side data persistence

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/eventora.git
   cd eventora
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5000
   ```

## 📧 Email Setup (Optional)

To enable the contact form email functionality:

1. **Create EmailJS Account**
   - Visit [EmailJS.com](https://www.emailjs.com/)
   - Sign up for a free account (200 emails/month)

2. **Configure Email Service**
   - Connect your Gmail account in EmailJS dashboard
   - Create an email template with the provided variables

3. **Update Configuration**
   - Edit `client/src/pages/contact.tsx`
   - Replace placeholder values with your EmailJS credentials:
     ```typescript
     const serviceId = 'your_service_id';
     const templateId = 'your_template_id'; 
     const publicKey = 'your_public_key';
     ```

4. **Complete Setup Guide**
   - Follow detailed instructions in `EMAILJS_SETUP.md`

## 📁 Project Structure

```
eventora/
├── client/
│   ├── src/
│   │   ├── components/          # Reusable UI components
│   │   ├── pages/              # Route-based page components
│   │   ├── hooks/              # Custom React hooks
│   │   ├── lib/                # Utility libraries
│   │   └── index.css           # Global styles and theme
│   └── index.html              # HTML entry point
├── server/                     # Development server (minimal)
├── components.json             # Shadcn/UI configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── vite.config.ts             # Vite build configuration
└── package.json               # Dependencies and scripts
```

## 🎨 Design System

### Color Palette
- **Primary**: Gold (#d4af37) - Luxury accent color
- **Background**: Black (#000000) - Sophisticated dark theme
- **Secondary**: Dark Gray (#1a1a1a) - Content backgrounds
- **Text**: White/Gray - High contrast readability

### Typography
- **Headings**: Playfair Display - Elegant serif font
- **Body**: Poppins - Clean, modern sans-serif
- **Code**: Fira Code - Monospace for technical content

### Components
- **Cards**: Rounded corners with subtle shadows
- **Buttons**: Gold primary with hover effects
- **Forms**: Clean inputs with focus states
- **Navigation**: Fixed header with smooth scrolling

## 🌐 Deployment

This project is designed for static hosting and can be deployed to:

### Recommended Platforms
- **Netlify** - Automatic deployments from GitHub
- **Vercel** - Optimized for React applications
- **GitHub Pages** - Free hosting for public repositories
- **Firebase Hosting** - Google's static hosting service

### Build for Production
```bash
npm run build
```

The `dist/` folder contains all files needed for deployment.

### Deployment Benefits
- ✅ No server required - pure static site
- ✅ Global CDN distribution
- ✅ HTTPS by default
- ✅ Custom domain support
- ✅ Automatic scaling

## 📱 Pages Overview

### 🏠 Home (`/`)
- Hero section with call-to-action
- Services overview
- Portfolio highlights
- Client testimonials
- Contact information

### ℹ️ About (`/about`)
- Company story and mission
- Team member profiles
- Core values and approach
- Professional credentials

### 🎪 Services (`/services`)
- Detailed service offerings
- Pricing information
- Event type specializations
- Process overview

### 🖼️ Gallery (`/gallery`)
- Portfolio of previous events
- Category filtering system
- High-quality event photography
- Project case studies

### ⭐ Reviews (`/reviews`)
- Client testimonial display
- Interactive review submission
- Star rating system
- Event category organization

### 📞 Contact (`/contact`)
- Contact form with validation
- Business information
- Location and hours
- Direct email integration

## 🔧 Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Type checking
npm run type-check

# Lint code
npm run lint

# Preview production build
npm run preview
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Radix UI** - For accessible component primitives
- **Tailwind CSS** - For the utility-first CSS framework
- **EmailJS** - For browser-based email functionality
- **Lucide** - For the beautiful icon library
- **Vite** - For the amazing build tool experience

## 📞 Support

For support, email hananmoiz904@gmail.com or create an issue in this repository.

---

<div align="center">
  <strong>Built with ❤️ for luxury event management</strong>
  <br>
  <em>Eventora - Where Every Event Becomes Extraordinary</em>
</div>