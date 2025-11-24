# Next-Orbit Project Context

## Overview
**Find my Orbit** is an AI-powered college planning landing page built with Next.js 16. This document provides essential context for creating new components that seamlessly integrate with the existing design system.

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16.0.3 (App Router)
- **Runtime:** Bun
- **Language:** TypeScript 5+
- **React:** 19.2.0
- **Styling:** Tailwind CSS 4 (with inline theme configuration)
- **UI Libraries:** 
  - Radix UI (@radix-ui/react-label, @radix-ui/react-slot)
  - Shadcn/UI pattern
  - Lucide React (icons)
  - class-variance-authority (component variants)
- **3D Graphics:** Spline (@splinetool/react-spline)

---

## 🎨 Design System

### Typography

#### Primary Fonts
All fonts are loaded via Google Fonts and configured in `src/app/globals.css`:

1. **Instrument Sans** (Primary body font)
   - Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
   - Usage: Body text, headings, UI elements
   - Tailwind class: `font-instrument-sans`
   - CSS variable: `--font-instrument-sans`

2. **Playfair Display** (Accent font)
   - Weights: 400-900 (including italic variants)
   - Usage: Decorative headings, gradient text emphasis
   - Tailwind class: `font-playfair`
   - CSS variable: `--font-playfair`

3. **Space Grotesk** (Secondary accent)
   - Weights: 300-700
   - Usage: Badges, labels, technical text
   - Tailwind class: `font-space-grotesk`
   - CSS variable: `--font-space-grotesk`

4. **Inter** (Fallback)
   - Usage: System fallback
   - Tailwind class: `font-sans`

#### Typography Patterns

**Badges/Labels:**
```tsx
<span className="text-xs font-semibold tracking-[0.2em] uppercase font-space-grotesk">
  Badge Text
</span>
```

**Section Headings:**
```tsx
<h2 className="text-[40px] sm:text-[48px] leading-[120%] tracking-[-0.02em] font-medium font-instrument-sans">
  Main Heading
</h2>
```

**Gradient Accent Text:**
```tsx
<span className="text-[48px] leading-[120%] tracking-[-0.02em] italic font-playfair text-transparent bg-gradient-to-r from-[#7B5BFF] via-[#C04BFF] to-[#FC679A] bg-clip-text">
  Accent Text
</span>
```

**Body Paragraphs:**
```tsx
<p className="text-base leading-[160%] font-instrument-sans text-[#4B5165]">
  Description text
</p>
```

**Card Headings:**
```tsx
<h3 className="text-2xl leading-[130%] tracking-[-0.01em] font-medium font-instrument-sans">
  Card Title
</h3>
```

### Color Palette

#### Core Colors (CSS Variables)
```css
/* Backgrounds */
--background: #ffffff
--background-alice-blue: #f2f9ff
--foreground: #171717

/* Text Colors */
--text-title-dark: #100e0e
--text-title-black: #0d0d0d
--text-paragraph-dark: #2a353d
--text-grey: #676e80

/* Borders/Strokes */
--stroke-light: #e1e4ea
--stroke-border: #dce5ed
```

#### Brand Colors
- **Primary Purple:** `#632ee5`, `#6C5CFF`, `#7B5BFF`
- **Pink/Magenta:** `#EB6DF7`, `#F868B1`, `#FC679A`
- **Blue Tones:** `#3B82F6`, `#2e83e5`

#### Gradient Patterns
```tsx
/* Primary Button/CTA Gradient */
className="bg-gradient-to-r from-[#6C5CFF] to-[#F868B1]"

/* Text Gradient */
className="bg-gradient-to-r from-[#7B5BFF] via-[#C04BFF] to-[#FC679A] bg-clip-text text-transparent"

/* Background Gradient */
className="bg-gradient-to-b from-[#e5f1ff] to-[#ffe5f1]"
```

#### Semantic Colors
- **Success/Active:** `#22c55e`, `#10b981`
- **Error/Warning:** `#ef4444`, `#f59e0b`
- **Neutral Gray Scale:**
  - `#0F172A` (darkest)
  - `#4B5165`, `#636977` (medium)
  - `#9CA3AF` (light)
  - `#E5E7EB`, `#F3F4F6` (lightest)

### Spacing & Layout

#### Container Patterns
```tsx
/* Page Section */
<section className="w-full py-20 px-4">
  <div className="max-w-6xl mx-auto">
    {/* Content */}
  </div>
</section>

/* Centered Content */
<div className="max-w-7xl mx-auto flex flex-col items-center gap-8 text-center">
```

#### Common Gaps
- Small: `gap-2` (8px)
- Medium: `gap-4` or `gap-6` (16px-24px)
- Large: `gap-8` (32px)
- Section: `gap-12` or `gap-16` (48px-64px)

### Border Radius Standards
- Buttons: `rounded-2xl` (16px)
- Cards: `rounded-[32px]` (32px)
- Large containers: `rounded-[48px]` (48px)
- Pills/Badges: `rounded-full`
- Input fields: `rounded-2xl` (16px)

---

## 🧩 Component Patterns

### Button Component
Location: `src/components/ui/button.tsx`

```tsx
import { Button } from "@/components/ui/button";

// Usage examples:
<Button variant="default" size="lg">Primary Action</Button>
<Button variant="outline">Secondary Action</Button>
<Button variant="secondary" size="sm">Tertiary Action</Button>
```

**Variants:**
- `default`: Purple gradient with hover scale effect
- `outline`: White with border, subtle hover
- `secondary`: Purple tint background

**Sizes:** `sm`, `default`, `lg`, `icon`

### Badge Pattern
```tsx
<div className="px-4 py-1 rounded-full border border-[#E0E6F4] bg-white text-xs font-semibold text-[#7B82A4] tracking-[0.2em] uppercase flex items-center gap-2">
  <svg>{/* Icon */}</svg>
  BADGE TEXT
</div>
```

### Card Pattern
```tsx
<div className="bg-white rounded-[32px] p-8 shadow-[0px_4px_24px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all">
  <div className="space-y-4">
    {/* Icon or image */}
    <h3 className="text-xl font-medium font-instrument-sans">Card Title</h3>
    <p className="text-base leading-[160%] text-[#636977]">Description</p>
  </div>
</div>
```

### Input Field Pattern
```tsx
<div>
  <label className="block text-[#6B7280] text-sm mb-3 font-medium">
    Label Text
  </label>
  <input
    type="text"
    placeholder="Placeholder..."
    className="w-full px-4 py-3.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#D946EF]/20 focus:border-[#D946EF]"
  />
</div>
```

---

## 🖼️ Image Handling

### Next.js Image Component
Always use Next.js `Image` component for optimization:

```tsx
import Image from "next/image";

// Fill pattern (for parent-sized images)
<div className="relative w-[200px] h-[200px]">
  <Image
    src="/images/example.png"
    alt="Description"
    fill
    className="object-contain" // or object-cover
  />
</div>

// Fixed dimensions
<Image
  src="/images/icon.svg"
  alt="Icon"
  width={24}
  height={24}
  className="object-contain"
/>
```

### Asset Organization
```
public/
├── images/
│   ├── file_icon/          # SVG icons and decorative elements
│   │   ├── elements.svg
│   │   ├── elements-1.svg
│   │   ├── Vector.svg
│   │   ├── fi_6784655.svg
│   │   ├── Ellipse 5.svg
│   │   └── Ellipse 7275.svg
│   └── file_img/           # PNG/JPG images
│       ├── Background.png
│       ├── Background-1.png
│       ├── image 3.png
│       ├── image 6.png
│       └── source/
│           ├── image.png
│           └── img1.png
```

**Image Configuration:**
Remote patterns configured in `next.config.ts` for external assets (if needed).

---

## 📐 Responsive Design Patterns

### Breakpoints
Tailwind default breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

### Common Responsive Patterns
```tsx
/* Mobile-first grid */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

/* Responsive text */
<h2 className="text-[32px] sm:text-[40px] lg:text-[48px]">

/* Hide on mobile */
<div className="hidden lg:block">

/* Stack to row */
<div className="flex flex-col lg:flex-row gap-4">
```

---

## 🎯 Component Creation Guidelines

### 1. File Structure
```tsx
// For client-side interactivity
"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function ComponentName() {
  return (
    <section className="w-full py-20 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Content */}
      </div>
    </section>
  );
}
```

### 2. Client vs Server Components
- **Server Components (default):** Static content, no interactivity
- **Client Components (`"use client"`):** Forms, toggles, animations, hooks

### 3. Typography Classes
Always use utility classes from Tailwind theme:
- `font-instrument-sans` (default body)
- `font-playfair` (decorative)
- `font-space-grotesk` (badges/labels)

### 4. Color Usage
Reference design system colors:
- Text: `text-[#05011c]`, `text-[#636977]`, `text-[#4B5165]`
- Backgrounds: `bg-white`, `bg-[#F6FAFF]`, `bg-[#F9FAFB]`
- Borders: `border-[#E5E7EB]`, `border-[#E0E6F4]`

### 5. Shadows
```tsx
/* Subtle card shadow */
shadow-[0px_4px_24px_rgba(0,0,0,0.06)]

/* Medium elevation */
shadow-[0px_8px_32px_rgba(0,0,0,0.08)]

/* Prominent shadow */
shadow-[0px_32px_64px_-12px_rgba(0,0,0,0.08)]
```

---

## 🔧 Utilities

### Class Name Helper
```tsx
import { cn } from "@/lib/utils";

// Merge classes with proper precedence
<div className={cn("base-classes", conditionalClass && "extra-class")} />
```

### Common Transitions
```tsx
transition-all duration-300 hover:scale-105
transition-colors hover:bg-gray-50
transition-shadow hover:shadow-xl
```

---

## 📦 Import Patterns

### Standard Imports
```tsx
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { IconName } from "lucide-react";
```

### Icon Usage
```tsx
import { SearchIcon, ChevronRight, Check } from "lucide-react";

<SearchIcon className="w-5 h-5 text-[#9CA3AF]" />
```

---

## ✅ Quality Checklist

When creating new components:

- [ ] Use `"use client"` directive if component needs interactivity
- [ ] Import `Image` from `next/image` for all images
- [ ] Apply correct font classes: `font-instrument-sans`, `font-playfair`, `font-space-grotesk`
- [ ] Follow spacing conventions: `py-20 px-4` for sections
- [ ] Use design system colors (avoid arbitrary colors)
- [ ] Apply proper border radius: `rounded-2xl`, `rounded-[32px]`, or `rounded-full`
- [ ] Include responsive breakpoints: `sm:`, `md:`, `lg:`
- [ ] Add proper alt text for images
- [ ] Use semantic HTML tags
- [ ] Escape special characters in JSX: `&apos;` for apostrophes
- [ ] Apply consistent shadow patterns
- [ ] Include hover states and transitions

---

## 🚀 Development Commands

```bash
# Start development server
bun run dev

# Build for production
bun run build

# Start production server
bun run start

# Run linter
bun run lint
```

---

## 📝 Example Component Template

```tsx
"use client";

import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export default function ExampleSection() {
  return (
    <section className="w-full py-20 px-4 bg-[#F6FAFF]">
      <div className="max-w-6xl mx-auto">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="px-4 py-1 rounded-full border border-[#E0E6F4] bg-white text-xs font-semibold text-[#7B82A4] tracking-[0.2em] uppercase font-space-grotesk">
            SECTION LABEL
          </div>
        </div>

        {/* Heading */}
        <h2 className="text-[40px] sm:text-[48px] leading-[120%] tracking-[-0.02em] text-[#0F172A] font-medium font-instrument-sans text-center mb-4">
          Main Heading with{" "}
          <span className="italic font-playfair text-transparent bg-gradient-to-r from-[#7B5BFF] via-[#C04BFF] to-[#FC679A] bg-clip-text">
            Gradient Text
          </span>
        </h2>

        {/* Description */}
        <p className="text-base leading-[160%] text-[#4B5165] font-instrument-sans text-center max-w-2xl mx-auto mb-12">
          Supporting description text that explains the section&apos;s purpose.
        </p>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Card Example */}
          <div className="bg-white rounded-[32px] p-8 shadow-[0px_4px_24px_rgba(0,0,0,0.06)] hover:shadow-xl transition-all">
            <div className="relative w-16 h-16 mb-4">
              <Image
                src="/images/icon.svg"
                alt="Icon"
                fill
                className="object-contain"
              />
            </div>
            <h3 className="text-xl font-medium font-instrument-sans text-[#0F172A] mb-2">
              Card Title
            </h3>
            <p className="text-base leading-[160%] text-[#636977] font-instrument-sans">
              Card description text.
            </p>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex justify-center mt-12">
          <Button size="lg" className="bg-gradient-to-r from-[#6C5CFF] to-[#F868B1]">
            Call to Action
          </Button>
        </div>
      </div>
    </section>
  );
}
```

---

## 📚 Additional Notes

- **Linting:** ESLint configured with Next.js recommended rules
- **Type Safety:** TypeScript strict mode enabled
- **Code Style:** Use functional components with TypeScript interfaces
- **State Management:** React hooks (useState, useEffect) for component state
- **Performance:** Leverage Next.js Image optimization and Server Components where possible

---

**Last Updated:** November 16, 2025  
**Project Version:** 0.1.0  
**Maintainer:** Next-Orbit Team
