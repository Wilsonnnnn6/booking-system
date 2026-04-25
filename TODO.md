# Barber Booking System - Project Plan

## Overview

Create an interactive, single-page barber booking website with:

- **Aesthetics**: Red and black color scheme
- **Features**: Light/Dark mode toggle, interactive booking flow
- **Tech Stack**: HTML, CSS, JavaScript (vanilla, no frameworks needed)

## Files to Create

### 1. `index.html`

- Semantic HTML structure
- Hero section with barber shop branding
- Services section (Haircut, Beard Trim, Shave, Combo packages)
- Interactive booking form with:
  - Service selection (cards with prices)
  - Barber/stylist selection
  - Date picker (custom calendar UI)
  - Time slot selection
  - Customer details (name, phone, email)
  - Booking summary & confirmation
- Dark/Light mode toggle button

### 2. `styles.css`

- CSS custom properties (variables) for red/black theme
- Two color palettes: `:root` (light) and `[data-theme="dark"]` (dark)
- Smooth transitions between themes
- Responsive grid/flexbox layout
- Animated hover effects on service cards
- Custom styled form elements (radio buttons as cards, calendar UI)
- Mobile-first responsive design
- Typography using Google Fonts (Oswald for headings, Roboto for body)

### 3. `script.js`

- Theme toggle functionality (localStorage persistence)
- Dynamic booking form logic:
  - Multi-step form navigation (Step 1: Service → Step 2: Barber → Step 3: Date/Time → Step 4: Details → Step 5: Confirm)
  - Calendar generation for date picking
  - Time slot availability logic
  - Price calculation based on service + add-ons
  - Form validation
  - Booking summary generation
  - Mock "booking confirmed" state with success animation
- Intersection Observer for scroll animations
- Mobile menu toggle (if needed)

### 4. `assets/` (optional)

- Placeholder for barber profile images (will use CSS placeholders or SVG avatars)

## Color Palette

### Light Mode

- Background: `#ffffff` (white) / `#f5f5f5` (off-white)
- Primary text: `#1a1a1a` (near-black)
- Accent: `#c41e3a` (cardinal red)
- Secondary: `#2d2d2d` (dark gray)
- Cards: `#ffffff` with subtle shadow
- Borders: `#e0e0e0`

### Dark Mode

- Background: `#0a0a0a` (near-black)
- Surface: `#1a1a1a` / `#2d2d2d`
- Primary text: `#f5f5f5` (off-white)
- Accent: `#e63950` (bright red)
- Secondary: `#a0a0a0` (light gray)
- Cards: `#1a1a1a` with border highlight
- Borders: `#333333`

## Follow-up Steps After Implementation

- [x] 1. Open `index.html` in browser to verify
- [x] 2. Test light/dark mode toggle
- [x] 3. Test booking flow step-by-step
- [x] 4. Test responsiveness (mobile viewport)

## Plan Confirmation

Ready to implement. The project will be fully self-contained in a single folder with no external dependencies except Google Fonts (loaded via CDN).
