# Hospice Sales Performance Coaching Platform

## Overview
This AI-powered platform is designed to enhance the effectiveness of hospice care sales teams (HCCs, SPCs, Sales Leaders) by providing personalized coaching, structured practice, and repeatable sales processes. Its primary purpose is to improve qualified referrals, refine discovery conversations, bolster objection handling skills, and ensure compliance with Medicare Local Coverage Determinations (LCDs) through interactive tools and AI-driven guidance. The platform aims to equip hospice sales professionals to excel in a sensitive and regulated environment, ultimately increasing patient access to quality hospice care.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application is a React-based Single Page Application (SPA) built with TypeScript, utilizing Vite for development. It uses Wouter for routing, Shadcn/ui (built on Radix UI and Tailwind CSS) for UI components, TanStack Query for server state management, and React Hook Form with Zod for form validation. Styling is managed with Tailwind CSS and CSS custom properties, focusing on modern, responsive layouts with cross-device and cross-browser compatibility.

### Backend Architecture
The backend is an Express.js server developed with TypeScript, providing a RESTful API. Drizzle ORM manages type-safe interactions with the PostgreSQL database. Authentication is integrated with Replit Auth, leveraging OpenID Connect and session-based management with `connect-pg-simple` for session persistence. The system uses a hybrid AI architecture (`server/ai-manager.ts`) with Gemini as the primary provider and OpenAI as fallback, incorporating intelligent caching and validation for robust content generation.

### Database Design
The database supports role-based access control for HCC, SPC, Leader, and Admin roles. It stores coaching data (pre-call plans, objection practice, service debriefs, field ride scheduling), knowledge management content (Medicare LCD information, quizzes), performance metrics, and CRM-style account and contact management for territory planning.

### AI Coaching System
The AI system generates context-aware, personalized content based on account types, disease focus, and contact roles. It integrates established coaching methodologies (e.g., "Tell Me More", "Feel-Felt-Found") through structured response templates. The hybrid AI architecture includes intelligent caching, automatic validation and repair, and quality scoring for call planning and coaching effectiveness. The system supports learning-focused debriefs to analyze service failures.

### Security and Compliance
The platform considers PHI requirements, implementing granular, role-based access control, secure session management with appropriate timeouts, HTTPS enforcement, and open redirect protection. Secure session storage is achieved via PostgreSQL persistence, and environment-specific test endpoint restrictions are in place. Stripe webhook security includes signature verification, idempotency protection, and event type validation.

## External Dependencies

### Core Infrastructure
- **PostgreSQL Database**: Provider-agnostic PostgreSQL database for data storage and session persistence.
- **OpenAI and Gemini AI**: Dual AI provider integration (Gemini primary, OpenAI fallback) for AI coaching and content generation.
- **Replit Authentication**: OAuth/OIDC provider for user authentication.

### Development and Deployment
- **Replit Platform**: Primary development environment and hosting solution.
- **Node.js Runtime**: Executes server-side JavaScript.
- **Vite**: Frontend build tool and development server.

### Third-Party Libraries
- **Radix UI**: Provides accessible, unstyled component primitives for the UI.
- **Tailwind CSS**: Utility-first CSS framework for styling.
- **Drizzle ORM**: Type-safe ORM for PostgreSQL interactions.
- **Zod**: Schema declaration and validation library.
- **date-fns**: Utility library for date manipulation.
- **Lucide React**: Icon library for consistent iconography.
- **Stripe**: Payment processing for subscriptions, with secure webhook integration.