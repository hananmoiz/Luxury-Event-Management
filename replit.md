# Eventora - Luxury Event Management Platform

## Overview

Eventora is a modern, frontend-only web application for luxury event management and booking. The platform features a sophisticated dark-themed interface with gold accents, showcasing services for corporate galas, luxury weddings, charity fundraisers, and other high-end events. The application includes a comprehensive multi-page structure with dedicated pages for Home, About, Services, Gallery, Reviews, and Contact, along with a contact form system for lead generation and a reviews system for client testimonials.

## Recent Changes (January 2025)

- **Multi-Page Structure**: Converted from single-page application to dynamic multi-page website
- **Individual Pages**: Created dedicated pages for About, Services, Gallery, and Contact with unique content
- **Dynamic Routing**: Implemented proper routing using Wouter for seamless navigation
- **Enhanced Content**: Added comprehensive content including team profiles, service details, portfolio gallery with filtering, and detailed contact information
- **Interactive Gallery**: Portfolio section with category filtering and modal view for detailed project information
- **Frontend Email Integration**: Implemented EmailJS for direct frontend email sending without backend dependency
- **Static Site Deployment**: Website can now be deployed on any static hosting service with full contact form functionality
- **Contact Form**: Client-side email sending directly to hananmoiz904@gmail.com using EmailJS service
- **Reviews System**: Added comprehensive client reviews section with star ratings and user testimonials
- **Reviews Page**: Dedicated reviews page where users can submit reviews and view all client feedback
- **Local Storage**: Reviews data stored in browser localStorage for persistence across sessions
- **Documentation**: Created comprehensive README.md file for GitHub repository with setup instructions and project overview

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development patterns
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: Radix UI primitives with shadcn/ui component library for accessible, customizable components
- **Styling**: Tailwind CSS with custom CSS variables for theme management and responsive design
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Form Handling**: React Hook Form with Zod validation for type-safe form processing
- **Build Tool**: Vite for fast development and optimized production builds

### Server Architecture (Minimal)
- **Runtime**: Node.js with Express.js for development server only
- **Purpose**: Static file serving for development; can be deployed to any static hosting service
- **Email Integration**: EmailJS for client-side email sending directly from the browser
- **Deployment**: Compatible with Netlify, Vercel, GitHub Pages, and any static hosting service

### Design System
- **Theme**: Dark mode with luxury gold accents and sophisticated typography
- **Fonts**: Playfair Display for headings, Poppins for body text, Fira Code for monospace
- **Color Palette**: Black background with gold primary color (HSL 43, 74%, 55%) and neutral grays
- **Component Library**: Comprehensive UI kit including forms, dialogs, navigation, and interactive elements

### Development Environment
- **Package Management**: npm with lockfile for dependency consistency
- **Development Server**: Vite dev server with HMR and error overlay
- **Type Checking**: TypeScript with strict mode for compile-time error prevention
- **Code Organization**: Monorepo structure with client, server, and shared directories

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: PostgreSQL database driver for serverless environments
- **@tanstack/react-query**: Server state management and data fetching
- **drizzle-orm**: Type-safe ORM for database operations
- **wouter**: Lightweight routing library for React applications

### UI and Styling
- **@radix-ui/***: Collection of low-level UI primitives for accessibility
- **tailwindcss**: Utility-first CSS framework for rapid styling
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional className utility for dynamic styling

### Form and Validation
- **react-hook-form**: Performant forms library with minimal re-renders
- **@hookform/resolvers**: Form validation resolvers for various schema libraries
- **zod**: TypeScript-first schema validation library
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

### Development Tools
- **vite**: Next-generation frontend build tool
- **typescript**: Static type checking for JavaScript
- **postcss**: CSS post-processor for Tailwind CSS
- **@replit/vite-plugin-runtime-error-modal**: Development error handling for Replit environment

### Email and Communication
- **nodemailer**: Email sending library for contact form notifications
- **date-fns**: Modern JavaScript date utility library

### Additional Utilities
- **nanoid**: URL-safe unique string ID generator
- **embla-carousel-react**: Lightweight carousel component for image galleries
- **cmdk**: Command palette component for enhanced user interaction