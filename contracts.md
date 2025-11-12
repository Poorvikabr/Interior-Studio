# MG Innovators Website - API Contracts

## Overview
This is a frontend-only website with no backend integration currently. All data is displayed statically.

## Current Implementation Status

### Frontend Components (Completed)
1. **Navbar** - Fixed navigation with smooth scroll
2. **HeroSection** - Full-screen image slider with CTAs
3. **AboutSection** - Company info, directors profiles, core values
4. **ServicesSection** - Interior Works & Construction services
5. **ProjectsSection** - Animated statistics counter
6. **TimelineSection** - Company milestone timeline
7. **ContactSection** - Contact form with mock submission
8. **Footer** - Complete footer with links and info

### Mock Data Location
- All data is currently hardcoded in component files
- No mock.js file needed as this is a static presentation website

### Images Used
- Hero slider: 3 luxury interior images
- Directors: 2 professional portraits
- Services: Interior workspace and construction site images
- All images from Unsplash via vision_expert_agent

## Future Backend Integration (If Needed)

If backend functionality is required in the future:

### 1. Contact Form API
**Endpoint:** `POST /api/contact`

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "service": "string",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for contacting us!"
}
```

### 2. Projects Gallery API (Optional)
**Endpoint:** `GET /api/projects`

**Response:**
```json
{
  "projects": [
    {
      "id": "string",
      "title": "string",
      "category": "interior|construction",
      "image": "string",
      "description": "string"
    }
  ]
}
```

### 3. Newsletter Subscription (Optional)
**Endpoint:** `POST /api/newsletter`

**Request Body:**
```json
{
  "email": "string"
}
```

## Notes
- Current implementation is a complete static website
- Contact form currently shows success toast without backend
- All content can be easily edited by modifying component files
- No database required for current implementation
