# PROJECT: Aero Tales Landing Page

## OBJECTIVE
Recreate the provided landing page design (görünüm.png) pixel-perfect using React + TypeScript + TailwindCSS.

## TECH STACK
- React 19 (Vite)
- TypeScript
- TailwindCSS 4
- Framer Motion (animations)
- Puppeteer (screenshots for verification)
- No UI libraries

## DESIGN SYSTEM

### COLORS
- Primary Gold: #D4AF37
- Text Dark: #203748
- Text Gray: #4B5563
- Navbar BG: rgba(255, 255, 255, 0.4) with blur(20px)

### SECTION BACKGROUNDS (v6 spec - STRICT)
- Hero: linear-gradient(180deg, #D7F1F8 0%, #FFFFFF 100%)
- Notices: linear-gradient(180deg, #E0F2FE 0%, #F0F9FF 100%) - mat buz mavisi
- Media: linear-gradient(180deg, #F0F9FF 0%, #FDF2F8 100%) - maviden pembeye
- Game Features: linear-gradient(180deg, #FDF2F8 0%, #FEFCE8 100%) - pembeden sarıya
- Footer: linear-gradient(180deg, #FEFCE8 0%, #FEF9C3 100%) with 2px solid #D4AF37 top border

### TYPOGRAPHY
- Headings: Playfair Display (serif)
- Body: Inter
- Button Text: ALL CAPS where applicable

## COMPONENT STRUCTURE
```
/app/src/components/
  Navbar.tsx        - Sticky glassmorphism nav, Play button with v5 gradient
  Hero.tsx          - Full-width header.png, gradient overlay, ENTER THE WORLD button
  EnterTheWorldButton.tsx - Gold gradient CTA with diamonds
  Notices.tsx       - 2-column grid of NoticeCards
  NoticeCard.tsx    - 40% image / 60% text, gold border, hover lift
  SectionTitle.tsx  - Centered title with gold line decorations
  SectionDivider.tsx - Gold lines with diamond center
  Features.tsx      - 2x2 grid, 180px character images, diamond bullets
  Media.tsx         - 3 video cards (center large, sides smaller)
  Footer.tsx        - Gold palette, social icons, copyright

/app/src/pages/
  Home.tsx          - Main layout, section ordering & backgrounds
```

## SECTION ORDER (from görünüm.png)
1. Navbar (fixed)
2. Hero
3. Notices
4. Media
5. Game Features
6. Footer

## KEY DESIGN DETAILS (v5/v6/v7 specs)

### ENTER THE WORLD Button
- Glow wrapper: border-radius 50px, 2px solid rgba(255,255,255,0.4), blur(8px)
- Decorative gold lines on each side: linear-gradient(90deg, transparent, #D4AF37, transparent)
- Button: gold gradient bg, diamond icons on sides

### Play Button (Navbar)
- Background: linear-gradient(135deg, #D4AF37 0%, #F59E0B 50%, #B4941F 100%)
- Border: 2px solid #FFFFFF
- Hover glow: 0 0 20px #D4AF37, inset 0 0 10px rgba(255,255,255,0.5)

### Notice Cards (v7 spec)
- Min height: 180px, 40% image / 60% text
- Gold border: 1px solid #D4AF37
- Read More with >> icon

### Game Features (v7 spec)
- 180x180px character images, 20px border-radius
- Diamond bullet points (#D4AF37, rotate 45deg)

### Media (v7 spec)
- Center video: 380px width, side videos: 200px, 85% opacity
- Play icon: white circle with gold triangle, gold glow

### Dividers
- 1px gold gradient line with 12x12px diamond center

## RESPONSIVE BREAKPOINTS
- 768px: single column grids, stack media, hide center nav
- 480px: notice cards stack vertically

## ASSETS
- /assets/header.png → hero background
- /assets/characters/*.png → character images
- /assets/videos/*.mp4 → media section

## SCREENSHOT TOOL
Use puppeteer (installed in app/) for taking screenshots instead of MCP Docker browser.

## VIDEO LOADING
Lazy-load: show thumbnail + play icon, load video only on click.
