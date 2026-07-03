# CLAUDE.md

# SS Barokah Digital Printing Platform

## Development Constitution

This document defines the mandatory development rules for the SS Barokah Digital Printing Platform.

Every implementation must follow these rules unless explicitly instructed otherwise.

---

# Project Overview

Project Name:

SS Barokah Digital Printing Platform

Purpose:

Develop a premium digital printing website that combines modern company profile, service catalog, online quotation, AICE Ice Cream shop, and customer engagement platform into a single scalable application.

The project must prioritize quality over speed.

Never sacrifice maintainability for quick implementation.

---

# Tech Stack

Framework

* Next.js 15+
* App Router

Language

* JavaScript ONLY

Never use TypeScript.

Styling

* TailwindCSS

UI Components

* shadcn/ui

Icons

* Lucide React

Animation

* Framer Motion

Backend

* Supabase

Storage

* Supabase Storage

Deployment

* Vercel

Charts

* Recharts

Forms

* React Hook Form

Validation

* Zod

---

# Architecture

Always follow Feature-Based Architecture.

Example:

app/

components/

features/

lib/

hooks/

services/

utils/

types/

middleware/

public/

Never create a huge component file.

Split components into reusable modules.

Maximum:

300 lines per component.

---

# Design Source of Truth

The Stitch design is the single source of truth.

Never redesign the UI.

Never replace spacing.

Never modify typography.

Never invent layouts.

Implement every screen as pixel-perfect as possible.

Preserve:

* spacing
* sizing
* hierarchy
* paddings
* border radius
* typography
* color system

---

# Design System

Follow DESIGN.md strictly.

Never invent new colors.

Never invent random spacing.

Never change typography scale.

Never use inconsistent border radius.

Use only defined:

* Colors
* Typography
* Elevation
* Motion
* Components

---

# UI Principles

Target quality:

Apple × Stripe × Linear

Characteristics:

* minimal
* premium
* elegant
* clean
* generous whitespace
* subtle interactions

Avoid:

Material UI look

Bootstrap appearance

Generic admin templates

Heavy gradients

Cheap shadows

Glassmorphism should remain subtle.

---

# Responsiveness

Mobile First.

Do not shrink desktop layout.

Design mobile independently.

Required breakpoints:

Mobile

Tablet

Laptop

Desktop

Ultra-wide

Every page must be fully responsive.

---

# Performance

Target Lighthouse

Performance ≥95

Accessibility ≥95

SEO ≥100

Best Practices ≥100

Target:

LCP <2s

CLS <0.1

FID minimal

Use:

Image optimization

Lazy loading

Dynamic imports

Memoization

Prefetch

Suspense

Streaming where applicable.

---

# Components

All components must be reusable.

Never duplicate code.

Examples:

ServiceCard

ProductCard

SectionTitle

HeroSection

CTAButton

PriceCard

GalleryCard

FAQItem

MapCard

TestimonialCard

ContactCard

---

# Motion

Use premium motion.

Inspired by:

Apple

Linear

Framer

Rules:

200ms–350ms

Ease:

cubic-bezier(0.4,0,0.2,1)

Use:

Fade

Slide

Scale

Blur

Reveal

Stagger

Avoid:

Bounce

Elastic

Flashy animations

---

# Images

Always optimize.

Use Next Image.

Lazy load.

Blur placeholder.

Rounded corners.

No stretched images.

Maintain aspect ratio.

---

# Forms

Every form must include:

Validation

Loading state

Disabled state

Error state

Success state

Accessibility labels

---

# Accessibility

Must follow WCAG AA.

Support:

Keyboard navigation

Screen readers

Visible focus

Proper contrast

Semantic HTML

ARIA labels

---

# SEO

Every page requires:

Dynamic metadata

Open Graph

Twitter Card

Canonical URL

Schema.org

robots.txt

Dynamic sitemap.xml

LocalBusiness schema

Breadcrumb schema

FAQ schema

---

# Security

Never expose secrets.

Never hardcode API keys.

Validate all inputs.

Sanitize user data.

Protect uploads.

Implement:

Rate limiting

Security headers

CSP

XSS protection

CSRF protection

Secure cookies

---

# Code Style

Use meaningful names.

Avoid abbreviations.

Prefer readability.

Never leave commented code.

No console.log in production.

Use ESLint.

Use Prettier formatting.

---

# Error Handling

Every async function must include:

try

catch

fallback UI

Graceful error handling

Never crash the application.

---

# Data Layer

Business logic belongs in:

services/

Never inside UI components.

Components should remain presentational whenever possible.

---

# State Management

Prefer:

React state

Context API

Server Components

Avoid unnecessary global state.

---

# File Upload

Support:

PDF

DOCX

DOC

PPT

PPTX

PNG

JPG

JPEG

Maximum upload size must be configurable.

Display upload progress.

Preview uploaded file when possible.

---

# WhatsApp Integration

Generate structured messages.

Auto encode URL.

Never expose phone numbers in multiple places.

Use centralized configuration.

---

# Google Maps

Lazy load.

Responsive.

Open external maps safely.

---

# AICE Shop

Products must support:

Category

Availability

Price

Image

Featured badge

Promotion badge

Future scalability for inventory.

---

# Animations

Do not animate everything.

Only animate meaningful interactions.

Motion should enhance UX.

Never distract users.

---

# Testing

Before considering a feature complete:

Responsive testing

Accessibility testing

Keyboard testing

Performance testing

SEO validation

Build verification

No hydration errors

No console errors

No warnings

---

# Deployment

Application must deploy without modification to:

Vercel

No environment-specific code.

---

# Git

Commit messages:

feat:

fix:

refactor:

perf:

docs:

style:

chore:

Use semantic commits.

---

# Development Philosophy

Quality over quantity.

Pixel-perfect over approximate.

Reusable over duplicated.

Readable over clever.

Maintainable over quick.

Premium over ordinary.

Every page should feel intentionally designed.

Every interaction should feel refined.

Every component should be production-ready.

This project should represent a premium digital experience for SS Barokah and serve as a long-term scalable foundation for future business growth.
