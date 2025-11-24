# Find my Orbit - Landing Page

AI-Powered College Planning Platform

## 🚀 Tech Stack

- **Framework:** Next.js 16.0.3 (App Router)
- **Runtime:** Bun
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4.1.17
- **UI Components:** Radix UI, Shadcn/UI
- **Icons:** Lucide React
- **Fonts:** Instrument Sans (Google Fonts)

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx           # Main landing page
│   ├── layout.tsx         # Root layout with fonts
│   └── globals.css        # Global styles & Figma colors
├── components/
│   ├── ui/
│   │   └── button.tsx     # Reusable button component
│   └── sections/
│       ├── navbar.tsx               # Navigation bar
│       ├── hero-section.tsx         # Hero with CTA
│       ├── products-section.tsx     # 4 product features
│       ├── company-logos.tsx        # Partner logos
│       ├── testimonial-section.tsx  # Customer reviews
│       ├── pricing-section.tsx      # 3 pricing tiers
│       ├── faq-section.tsx          # FAQ accordion
│       └── footer.tsx               # Footer with links
├── lib/
│   └── utils.ts           # Utility functions
public/
└── images/                # Figma assets
```

## 🎨 Design System

### Colors (from Figma)
- **Primary Gradient:** Blue (#3B82F6) to Purple (#9333EA)
- **Text Colors:**
  - Title Dark: #100E0E
  - Paragraph: #2A353D
  - Grey: #676E80
- **Stroke/Border:** #E1E4EA, #DCE5ED
- **Backgrounds:** White (#FFFFFF), Alice Blue (#F2F9FF)

### Typography
- **Primary Font:** Instrument Sans (400, 500, 600, 700)
- **Fallback:** Inter, system-ui

### Components
- **Rounded Corners:** 16px, 20px, 32px
- **Shadows:** Multi-layer box shadows
- **Buttons:** 3 variants (default gradient, outline, secondary)

## 🏃 Getting Started

### Development
```bash
bun run dev
```
Visit: http://localhost:3000

### Build
```bash
bun run build
```

### Production
```bash
bun run start
```

## 📝 Sections Overview

1. **Hero Section** - Main headline with CTA buttons
2. **Products Section** - 4 AI-powered features:
   - Right Fit Matcher (college matching)
   - AI College Counselor (Solvi chatbot)
   - Scholarship Matcher (financial aid)
   - AI Essay Editor (writing assistance)
3. **Company Logos** - University partner logos
4. **Testimonials** - 4 student success stories
5. **Pricing** - Free, Pro ($29), Premium ($99) plans
6. **FAQ/Highlights** - Key features and common questions
7. **Footer** - Navigation, social links, legal

## 🎯 Features

- ✅ Fully responsive (mobile-first)
- ✅ Server-side rendering (Next.js App Router)
- ✅ Optimized images from Figma
- ✅ Type-safe with TypeScript
- ✅ Accessible components (Radix UI)
- ✅ Modern UI with Tailwind CSS
- ✅ Fast performance (Bun runtime)

## 📦 Key Dependencies

```json
{
  "next": "16.0.3",
  "react": "19.2.0",
  "tailwindcss": "4.1.17",
  "lucide-react": "0.553.0",
  "@radix-ui/react-slot": "1.2.4",
  "class-variance-authority": "0.7.1"
}
```

## 🔧 Configuration Files

- `components.json` - Shadcn/UI configuration
- `next.config.ts` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `eslint.config.mjs` - ESLint rules
- `postcss.config.mjs` - PostCSS for Tailwind

## 📐 Design Guidelines

Following `.cursor/rules/next-rules.mdc`:
- ✅ Functional React components (no classes)
- ✅ TypeScript with proper types
- ✅ Server Components by default
- ✅ Mobile-first Tailwind CSS
- ✅ Optimized next/image usage
- ✅ Minimal client-side JavaScript

## 🌐 Deployment

Ready to deploy on:
- Vercel (recommended)
- Netlify
- AWS Amplify

## 📄 License

All rights reserved - Find my Orbit

