# Radhya Tech Solutions - Website PRD

## Original Problem Statement
Build a professional static website for Radhya Tech Solutions - a workforce and technology consulting company. Light theme, modern design, SEO optimized, responsive, with smooth animations.

## Architecture
- **Frontend**: React with Tailwind CSS, Framer Motion for animations
- **Backend**: FastAPI with MongoDB
- **Deployment**: Supervisor-managed services

## User Personas
1. **B2B Clients**: Startups to enterprises seeking staffing/consulting
2. **Job Seekers**: Developers, trainers looking for opportunities
3. **Academic Institutions**: Universities seeking industry collaboration
4. **Partners**: Businesses seeking partnerships

## Core Requirements
- Light theme with brand colors (#0099ff, #8e44ad, #2ecc71, #1e3a8a)
- SEO optimized with meta tags
- Responsive design (desktop, tablet, mobile)
- Smooth animations using Framer Motion
- Professional typography (Manrope + Inter)

## What's Been Implemented (Feb 4, 2026)
### Pages
- ✅ Home Page (Hero, Introduction, Why Choose Us, Process, CTA)
- ✅ About Page (Company info, Core Values, Leadership)
- ✅ Services Page (Tech Consulting, Staffing, Education, Industry-Academia)
- ✅ Industries Page (IT, Engineering, Academic, Telecom, Professional Services)
- ✅ Careers Page (Benefits, Openings, Application Form)
- ✅ Contact Page (Office locations, Inquiry Form)

### Components
- ✅ Sticky Navbar with glassmorphism
- ✅ Footer with company info and links
- ✅ Mobile responsive hamburger menu

### Backend APIs
- ✅ POST /api/applications - Job applications
- ✅ GET /api/applications - List applications
- ✅ POST /api/inquiries - Contact inquiries
- ✅ GET /api/inquiries - List inquiries

### Features
- ✅ Form validation and submission
- ✅ Toast notifications (Sonner)
- ✅ Smooth scroll animations
- ✅ Data-testid for all interactive elements

## Prioritized Backlog
### P0 (Must Have) - DONE
- All pages implemented
- Forms working with database storage
- Responsive design
- SEO meta tags

### P1 (Should Have)
- Email notifications for form submissions
- Admin dashboard for viewing submissions
- Blog/News section
- Actual location maps

### P2 (Nice to Have)
- Live chat integration
- Multi-language support
- Analytics integration
- Newsletter subscription

## Next Tasks
1. Add email notifications for form submissions
2. Create admin dashboard
3. Add blog/news section
4. Integrate actual contact information
5. Add Google Analytics
