# Design Guidelines: Multi-Platform E-Commerce System

## Design Approach

**Dual Strategy:**
- **Admin Panels (Store Admin + Super Admin)**: Material Design System - optimized for data-heavy, productivity-focused interfaces
- **Client Storefront**: Reference-based approach inspired by Shopify and modern e-commerce leaders - focus on visual appeal and conversion

---

## Core Design Elements

### Typography
**Admin Panels:**
- Primary: Inter or Roboto (system font stack)
- Headings: 24px/20px/16px (semibold)
- Body: 14px (regular), 13px (secondary text)
- Data tables: 13px (regular/medium)

**Storefront:**
- Display: Playfair Display or similar serif for product names/headers
- Body: Inter or system-ui for readability
- Product titles: 20px (medium), descriptions: 16px (regular)
- Pricing: 24px (bold) for emphasis

### Layout System
**Spacing Units**: Use Tailwind units of 2, 4, 6, 8, 12, 16 consistently
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-6

---

## Component Libraries by Section

### 1. Client Storefront (Next.js)

**Hero Section:**
- Full-width hero with large product photography (80vh)
- Overlaid headline with blurred background button
- Search bar integration below headline

**Product Catalog:**
- Masonry grid layout (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)
- Product cards with image, title, price, quick-add button
- Sticky filter sidebar (left) with collapsible categories
- Persistent search bar at top

**Product Detail:**
- Two-column layout: gallery (60%) + details (40%)
- Image carousel with thumbnails
- Prominent "Add to Cart" button
- Related products grid below

**Cart & Checkout:**
- Slide-out cart panel (right side)
- Multi-step checkout (shipping → payment → review)
- Order summary sticky on desktop

**User Account:**
- Dashboard with order history cards
- Tab navigation for orders/profile/addresses
- Order cards showing status badges

### 2. Store Admin Panel (React PWA)

**Dashboard:**
- Metric cards grid (4 columns: revenue, orders, products, customers)
- Recent orders table with status indicators
- Quick actions toolbar

**Product Management:**
- Data table with inline editing capabilities
- Bulk action toolbar (delete, export, change status)
- Modal for add/edit product with image upload zone
- Category tree view with drag-drop

**Order Management:**
- Kanban board view (New → Processing → Shipped → Completed)
- Or table view with advanced filters
- Order detail slide-over panel with timeline

**Navigation:**
- Collapsible sidebar with icons + labels
- Top bar with store selector, notifications, profile

### 3. Super Admin Panel

**Store Directory:**
- Data table with pagination
- Columns: Store name, owner, status, revenue, orders, joined date
- Quick actions: view, moderate, block
- Metrics dashboard at top (total stores, active, revenue)

**Store Detail View:**
- Full-page layout with store analytics
- Charts for revenue/order trends
- Moderation controls panel

---

## Navigation Patterns

**Storefront:**
- Sticky header with logo, search, cart icon, account
- Mega menu for categories on hover
- Mobile: hamburger menu with slide-out drawer

**Admin Panels:**
- Persistent left sidebar (desktop)
- Bottom tab bar (mobile PWA)
- Breadcrumb navigation for deep pages

---

## Forms & Inputs

**Consistent Implementation:**
- Floating labels for text inputs
- Validation states (error/success) with inline messages
- File upload: drag-drop zones with preview
- Dropdowns: searchable with keyboard navigation
- Toggle switches for binary options

---

## Data Visualization

**Admin Dashboards:**
- Line charts for revenue/order trends
- Bar charts for product performance
- Donut charts for category distribution
- Simple metric cards with trend indicators (↑↓)

---

## Images

**Hero Image:** Yes - full-width lifestyle/product photography for storefront hero (80vh, high-quality)

**Product Images:** 
- Catalog: square thumbnails (1:1 ratio)
- Detail page: multiple high-res images with zoom capability
- Admin: smaller thumbnails in tables

**Store Logos:** Circular avatars in super admin store list

**Placeholder Strategy:** Use https://placehold.co/ with appropriate dimensions

---

## Key Principles

1. **Data Hierarchy**: Admin panels prioritize scannable tables and clear status indicators
2. **Conversion Focus**: Storefront emphasizes product imagery and frictionless purchasing
3. **Responsive First**: All components mobile-optimized (grid-cols-1 base, expanding on md/lg)
4. **Performance**: Lazy load images, virtual scrolling for long lists
5. **Accessibility**: ARIA labels, keyboard navigation, focus states throughout