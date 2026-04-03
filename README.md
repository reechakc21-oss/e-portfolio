# 🩺 Reecha K C — Personal Support Worker | E-Portfolio

> A clean, modern, fully responsive e-portfolio website built with Tailwind CSS, hosted on GitHub Pages.

[![Live Site](https://img.shields.io/badge/Live%20Site-GitHub%20Pages-teal?style=flat-square&logo=github)](https://YOUR_USERNAME.github.io/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)]()
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)]()
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)]()
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-CDN-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)]()

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started (VS Code)](#getting-started-vs-code)
- [Adding Certificates](#adding-certificates)
- [Enabling the Contact Form](#enabling-the-contact-form)
- [Deploying to GitHub Pages](#deploying-to-github-pages)
- [Customisation Guide](#customisation-guide)
- [Technologies Used](#technologies-used)

---

## Overview

This is a professional e-portfolio for **Reecha K C**, a Personal Support Worker (PSW) graduate from Centennial College. The site showcases her qualifications, clinical placement experience, certificates, and provides a way for potential employers to reach out directly.

---

## Features

- ✅ **Fully Responsive** — works on mobile, tablet, and desktop
- ✅ **Scroll Animations** — smooth reveal effects using IntersectionObserver
- ✅ **Animated Hero Section** — with floating cards, orb effects, and gradient backgrounds
- ✅ **Sticky Navbar** — with active section highlighting
- ✅ **Certificate Viewer** — PDF links open in a new tab
- ✅ **Contact Form** — with real-time validation and mailto fallback
- ✅ **Accessible** — semantic HTML, ARIA attributes, keyboard navigable
- ✅ **No build step required** — pure HTML / CSS / JS with Tailwind via CDN

---

## Project Structure

```
📁 your-repo/
├── 📄 index.html                       ← Main entry point
├── 📄 README.md                        ← This file
└── 📁 assets/
    ├── 🎨 styles.css                   ← Custom CSS (animations, components)
    ├── ⚙️  scripts.js                  ← All JavaScript (nav, form, scroll)
    └── 📁 certificates/
        ├── CPR_BLS_Standard_First_Aid.pdf
        ├── Maskfit_Certificate.pdf
        ├── Dementia_Foundation_Certificate.pdf
        └── Food_Handler_Certificate.pdf
```

---

## Getting Started (VS Code)

### Prerequisites

- [VS Code](https://code.visualstudio.com/) installed
- [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) (highly recommended)

### Steps

1. **Clone or download** this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
   cd YOUR_USERNAME.github.io
   ```

2. **Open in VS Code:**
   ```bash
   code .
   ```

3. **Launch with Live Server:**
   - Right-click `index.html` in the Explorer
   - Select **"Open with Live Server"**
   - Your browser will open at `http://127.0.0.1:5500`

4. **Edit and save** — the browser refreshes automatically.

---

## Adding Certificates

Place your PDF certificate files inside `assets/certificates/` and ensure the filenames match exactly:

| File Name | Certificate |
|-----------|-------------|
| `CPR_BLS_Standard_First_Aid.pdf` | CPR (BLS) + Standard First Aid |
| `Maskfit_Certificate.pdf` | Mask Fit Certificate |
| `Dementia_Foundation_Certificate.pdf` | Dementia Foundation Certificate |
| `Food_Handler_Certificate.pdf` | Food Handler Certificate |

> **Tip:** If your file has a different name, update the `href` in the corresponding `<a>` tag inside `index.html`.

---

## Enabling the Contact Form

The form currently uses a **mailto: fallback**, which opens the user's email client. For a proper submission (recommended for GitHub Pages), use one of these free services:

### Option A — Formspree (Easiest)

1. Sign up at [formspree.io](https://formspree.io)
2. Create a new form and copy your **Form ID**
3. In `assets/scripts.js`, find the `submitForm` function and **uncomment** the Formspree block:
   ```js
   const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
     method : 'POST',
     headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
     body   : JSON.stringify(data),
   });
   return res.ok;
   ```
4. Replace `YOUR_FORM_ID` with your actual ID.
5. **Comment out** or remove the `mailto:` fallback block below it.

### Option B — EmailJS

See [emailjs.com](https://www.emailjs.com/) for setup instructions. Uncomment the EmailJS block in `scripts.js` and add your credentials.

---

## Deploying to GitHub Pages

1. Create a repository named **`YOUR_USERNAME.github.io`** on GitHub.
2. Push your files:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: portfolio site"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_USERNAME.github.io.git
   git push -u origin main
   ```
3. Go to **Settings → Pages** → Source: `main` branch → root `/`
4. Your site will be live at `https://YOUR_USERNAME.github.io` within a few minutes.

---

## Customisation Guide

| What to change | Where to look |
|----------------|---------------|
| Name / personal info | `index.html` — Hero section |
| Profile photo | Add an `<img>` tag in the hero grid and link your photo |
| Accent colour | `assets/styles.css` → `:root` → `--teal-main` |
| Fonts | `<link>` tags in `<head>` of `index.html` |
| Add a new section | Copy an existing `<section>` block and update content |
| Add work experience | Duplicate a `.timeline-item` block in the Experience section |
| Form email address | `assets/scripts.js` → `submitForm()` → `mailto:` line |

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic structure |
| **Tailwind CSS** (CDN) | Utility-first styling |
| **Custom CSS** | Animations, component styles, CSS variables |
| **Vanilla JavaScript** (ES6+) | Interactivity, form validation, scroll effects |
| **Google Fonts** | Cormorant Garamond + DM Sans + DM Mono |
| **IntersectionObserver API** | Scroll-triggered reveal animations |
| **GitHub Pages** | Free static site hosting |

---

**Live Portfolio:** [https://reechakc21-oss.github.io/e-portfolio/](https://reechakc21-oss.github.io/e-portfolio/)  
👉 **Click here to view my website:** [Visit Now](https://reechakc21-oss.github.io/e-portfolio/)

## Contact

**Reecha K C**
- 📧 [reechakc21@gmail.com](mailto:reechakc21@gmail.com)
- 📞 437-661-0641
- 📍 Ajax, ON — L1S 6S1

---

<p align="center">Made with ❤️ for Reecha K C's Professional E-Portfolio</p>