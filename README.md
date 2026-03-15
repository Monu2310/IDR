# Institute of Digital Risk — IDR Homepage

A responsive single-page website and brand identity for the **Institute of Digital Risk (IDR)**, an India-based, industry-led training and deployment institute focused on digital, cyber and AI risk.

---

##  Project Files

| File | Description |
|---|---|
| `index.html` | Main single-page website |
| `style.css` | All styling — vanilla CSS, no frameworks |
| `script.js` | All interactivity — vanilla JS, no libraries |
| `logo.svg` | Full logo lockup (icon + text) |
| `logo-icon.svg` | Icon-only logo (favicon / mobile use) |

---


##  Page Sections

| # | Section | Description |
|---|---|---|
| 1 | **Hero** | Full-viewport dark hero with animated headline, subheading and CTA buttons |
| 2 | **About IDR** | Two-column layout with 3D cube illustration and institute description |
| 3 | **Services / Pillars** | Three service cards (Academy, Innovation & Incubation, Advisory) + pipeline |
| 4 | **Community** | Audience cards, sector tags and institute values |
| 5 | **Contact** | Register interest form with client-side validation |
| 6 | **Footer** | Brand statement, navigation links and legal |

---

##  Brand

| Element | Value |
|---|---|
| Primary colour | `#FF6B00` (Orange) |
| Background | `#0D0D0D` (Near-black) |
| Text | `#1A1A1A` / `#FFFFFF` |
| Heading font | [Syne](https://fonts.google.com/specimen/Syne) — Bold / ExtraBold |
| Body font | [Inter](https://fonts.google.com/specimen/Inter) — Regular / Medium |

---

##  Features

- **Sticky navigation** with blur backdrop and scroll-triggered shadow
- **Smooth scrolling** with fixed-header offset compensation
- **Typewriter animation** cycling through risk domain keywords in the hero headline
- **Scroll-reveal animations** via `IntersectionObserver` (reduced-motion safe)
- **Animated number counters** in the hero stats
- **Scroll progress bar** at the top of the page
- **Custom cursor** (dot + ring) on desktop
- **Back-to-top button** that appears on scroll
- **Marquee ticker strip** of keywords between hero and about sections
- **Mobile hamburger menu** with keyboard and Escape key support
- **Contact form** with client-side validation and success/error feedback
- **Active nav link** highlighting based on scroll position

---

##  Technical Standards

- Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`)
- Responsive layout via CSS Grid and Flexbox
- Breakpoints: `480px`, `768px`, `1024px`
- ARIA labels, `role` attributes and `aria-live` feedback for accessibility
- No CSS frameworks (no Bootstrap, Tailwind, etc.)
- No JavaScript libraries (no jQuery, React, etc.)
- Google Fonts loaded via `<link>` with `preconnect` for performance

---

##  Browser Support

Works in all modern browsers — Chrome, Firefox, Safari, Edge.  
Custom cursor and `backdrop-filter` effects degrade gracefully in older browsers.

---
