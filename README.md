# Ashen Sankalpa Jayasooriya - Premium Professional Portfolio

A world-class, premium, modern, and fully responsive personal portfolio website custom-engineered for **Ashen Sankalpa Jayasooriya** — Software Engineer, Founder, and Full Stack Developer.

This repository features a high-fidelity static architecture built with **Vanilla HTML5, CSS3, and modern ES6+ JavaScript**, equipped with a premium **Vite development workflow** for optimal performance, lightning-fast compilation, and asset bundling.

---

## 🚀 Quick Start

Follow these steps to run the portfolio website locally in your development environment:

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v16 or higher) installed on your system.

### Installation
1. Open your terminal in the project directory.
2. Install the lightweight development dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the fast development server with Hot Module Replacement (HMR):
```bash
npm run dev
```
Once started, open [http://localhost:5173](http://localhost:5173) in your web browser.

### Building for Production
To build a highly optimized, minified production bundle inside the `dist` directory:
```bash
npm run build
```

---

## 🛠️ Tech Stack & Optimization Details

- **Core Structure**: Semantic, SEO-optimized HTML5 structure.
- **Styling System**: High-performance CSS3 leveraging modular HSL tokens for smooth theme switching, responsive grid layouts, and custom glassmorphism.
- **Dynamic Interactions**: Vanilla ES6+ JavaScript utilizing `IntersectionObserver` to trigger hardware-accelerated animations (progress bars, scroll reveals, stats counting) and manage client-side state.
- **Visual Illustrations**: Custom, lightweight inline vector SVGs that scale infinitely and load instantaneously.
- **Theme Toggle**: Dual-mode (glowing Dark Mode default & clean Light Mode) with state persistence in `localStorage`.
- **Contact Validation**: Comprehensive real-time input fields checking and feedback loops with animated loading spinners on submissions.

---

## 📂 Directory Structure

```text
├── assets/
│   └── hero_illustration.png   # Premium generated visual graphic for Hero
├── index.html                  # Main website layout and SEO metadata
├── style.css                   # Custom global styles and dual-theme variables
├── script.js                   # Client-side dynamic interactive behaviors
├── package.json                # NPM manifest and Vite workflows
└── README.md                   # Technical project documentation
```

---

## 🔗 Customization Guide

### Updating the Resume (CV)
Replace the placeholder target in `index.html` on the **Download CV** button with the path to your actual PDF document:
```html
<a href="assets/Your_Actual_CV.pdf" class="btn btn-outline" download>
```

### Adding New Projects
To include more projects, simply copy one of the `<article class="project-card">` nodes in `index.html`, update the `data-category` attribute (`commercial`, `university`, or `mobile`), customize the text, and choose or create an appropriate SVG illustration!

---

*Designed and Engineered with Passion.*
