# MarketHub Platform

## Overview
Multi-platform e-commerce system with three main interfaces:
1. **PWA Store Admin Panel** - For managing individual stores with product/order/category management
2. **Client Storefront** - For shopping with catalog, cart, and checkout
3. **Super Admin Panel** - For platform-wide store management and moderation

## Current State
- Fully functional demo application
- Three separate interfaces accessible from the home page
- Redux state management with localStorage persistence
- PWA manifest and service worker for offline support
- Express backend with Zod-validated API routes (available but frontend uses Redux directly)

## Project Architecture

### Frontend (client/)
- React + TypeScript with Vite
- Redux Toolkit for state management
- localStorage persistence for data
- Wouter for routing
- Tailwind CSS + shadcn/ui components

### Backend (server/)
- Express.js with TypeScript
- In-memory storage (MemStorage)
- Zod validation on all API routes
- RESTful API endpoints for CRUD operations

### Shared (shared/)
- Drizzle ORM schema definitions
- Zod schemas for validation
- TypeScript types for all entities

## Key Routes
- `/` - Home page with navigation to all sections
- `/shop` - Customer storefront with product catalog
- `/shop/product/:id` - Product detail page
- `/checkout` - Cart and checkout
- `/account` - Customer account page
- `/admin` - Store admin dashboard
- `/admin/products` - Product management
- `/admin/categories` - Category management
- `/admin/orders` - Order management
- `/superadmin` - Platform admin dashboard
- `/superadmin/stores` - Store management and moderation

## Data Model
- **Stores** - Multi-tenant store entities with status, revenue, counts
- **Products** - Store products with name, price, image, stock, status
- **Categories** - Product categories per store
- **Orders** - Customer orders with status tracking
- **OrderItems** - Individual line items in orders
- **Users** - Customer and admin users with roles

## Recent Changes (December 2024)
- Implemented complete e-commerce platform with three interfaces
- Added Redux state management with localStorage persistence
- Created PWA manifest and service worker
- Added Zod validation to all API routes
- Built responsive UI following design guidelines

## Running the Project
The workflow `Start application` runs `npm run dev` which starts the Express server with Vite middleware on port 5000.

## User Preferences
- Russian language UI
- Modern, clean design following shadcn/ui patterns
- No backend dependency - data persists in localStorage
