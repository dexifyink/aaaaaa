# HumizezAI - Advanced Text Humanization Platform

## Overview

HumizezAI is a sophisticated text humanization platform that uses local AI models to transform AI-generated content into natural, human-like text. The application combines TensorFlow.js and ONNX models with traditional text processing techniques to bypass AI detection systems while maintaining content quality and meaning. All processing is performed client-side for complete privacy and security.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: React hooks with Tanstack Query for server state
- **Routing**: Wouter for lightweight client-side routing

### Backend Architecture
- **Server**: Express.js with TypeScript in ESM format
- **Architecture Pattern**: RESTful API design with modular route organization
- **Data Layer**: Abstracted storage interface supporting multiple implementations
- **Development**: Hot reloading with Vite integration for full-stack development

### AI Processing System
- **Local AI Models**: Multiple specialized models for different text analysis tasks
  - TensorFlow.js text classification model for AI detection
  - ONNX semantic similarity model for content coherence
  - Sentiment analysis model for emotional tone optimization
  - Contextual enhancement model for natural language processing
- **Model Management**: Progressive loading system with real-time progress tracking
- **Processing Pipeline**: Multi-stage text transformation with configurable intensity levels

### Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless database integration
- **Schema Management**: Drizzle migrations with environment-based configuration
- **Session Storage**: PostgreSQL session store with connect-pg-simple

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL storage backend
- **User Management**: Custom user authentication system with hashed passwords
- **Security**: CORS configuration and secure session handling

### Text Processing Engine
- **Humanization Algorithms**: Multi-tier transformation system (1-10 intensity levels)
- **Style Adaptation**: Auto-detection and manual style selection (casual, formal, creative)
- **Context Preservation**: Semantic meaning retention during transformation
- **Detection Evasion**: Specialized techniques for bypassing AI detection systems

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **express**: Web application framework for the backend API
- **react**: Frontend user interface library
- **@tanstack/react-query**: Server state management and caching

### AI and Machine Learning
- **TensorFlow.js**: Client-side machine learning model execution
- **ONNX Runtime Web**: Cross-platform AI model inference
- **Custom AI Models**: Proprietary text analysis and transformation models

### UI and Styling
- **@radix-ui/***: Accessible UI component primitives
- **tailwindcss**: Utility-first CSS framework
- **lucide-react**: SVG icon library
- **class-variance-authority**: Component variant management

### Development and Build Tools
- **vite**: Fast build tool and development server
- **typescript**: Type safety and enhanced developer experience
- **esbuild**: Fast JavaScript bundler for production builds
- **drizzle-kit**: Database schema management and migrations

### Session and Security
- **connect-pg-simple**: PostgreSQL session store for Express
- **bcrypt**: Password hashing (implied by user schema)
- **express-session**: Session middleware for Express

### Utilities and Helpers
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **wouter**: Lightweight React router
- **react-hook-form**: Form state management and validation