# Overview

This is a full-stack e-commerce platform built with React, Express.js, and PostgreSQL. The application provides a complete online shopping experience with user authentication, product catalog management, shopping cart functionality, and payment processing through Stripe. It features both customer-facing pages and admin dashboard capabilities for managing products, categories, and orders.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Forms**: React Hook Form with Zod validation

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth with OpenID Connect integration
- **Session Management**: Express sessions with PostgreSQL storage
- **API Design**: RESTful API with JSON responses

## Database Design
- **Primary Database**: PostgreSQL via Neon serverless
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Key Tables**: 
  - Users (mandatory for Replit Auth)
  - Sessions (mandatory for Replit Auth)
  - Products, Categories, Cart Items
  - Orders, Order Items, Wishlist Items

## Authentication & Authorization
- **Provider**: Replit Auth with OIDC
- **Session Storage**: PostgreSQL-backed sessions
- **Role-based Access**: Admin/user roles with protected routes
- **Security**: HTTP-only cookies, CSRF protection

## Payment Processing
- **Provider**: Stripe integration
- **Components**: Stripe Elements for secure payment forms
- **Features**: Payment intents, customer management, subscription support

# External Dependencies

## Core Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Stripe**: Payment processing and subscription management
- **Replit Auth**: Authentication and user management service

## UI & Styling
- **Radix UI**: Headless component primitives
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library

## Development Tools
- **Vite**: Frontend build tool and dev server
- **TypeScript**: Type safety across the stack
- **Drizzle Kit**: Database schema management
- **ESBuild**: Server-side bundling for production

## Key Libraries
- **TanStack Query**: Server state management
- **React Hook Form**: Form handling and validation
- **Zod**: Runtime type validation
- **Wouter**: Lightweight routing
- **Date-fns**: Date manipulation utilities