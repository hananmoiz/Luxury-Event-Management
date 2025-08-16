# Eventora - Luxury Event Management Platform

## Overview

Eventora is a modern, full-stack web application for luxury event management and booking. The platform features a sophisticated dark-themed interface with gold accents, showcasing services for corporate galas, luxury weddings, charity fundraisers, and other high-end events. The application includes a contact form system for lead generation and client inquiries.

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

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **API Design**: RESTful endpoints with structured error handling and logging middleware
- **Email Integration**: Nodemailer for contact form notifications
- **Data Storage**: In-memory storage implementation with interface design for easy database migration
- **Session Management**: Express sessions with PostgreSQL session store (connect-pg-simple)

### Database Schema
- **Users Table**: Basic user management with username/password authentication
- **Contact Messages Table**: Stores client inquiries with name, email, message, and timestamp
- **ORM**: Drizzle ORM for type-safe database operations and schema management
- **Migration System**: Drizzle Kit for database schema migrations and version control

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