<p align="left">
  <img src="https://github.com/user-attachments/assets/e25e4913-0f01-4dd7-b9c6-b99cb9df0e9b" alt="Gen-Ardent Immigration website screenshot" width="750" />
</p>

# Gen-Ardent Immigration

A multi-page, responsive marketing website for **Gen-Ardent Immigration Inc**, an immigration consultancy with offices in **Colombo**, **Galle** (Sri Lanka) and **Halifax** (Canada). The site covers Canadian immigration pathways, other destination countries, and legal services, and includes an interactive pathway recommender, chatbot, site search and consultation forms.

Built with plain HTML, CSS and JavaScript plus Bootstrap 5. No framework, no build step, no backend.

---

## Table of Contents

- [Pages](#pages)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [How It Works](#how-it-works)
- [Customization](#customization)
- [Asset Paths](#asset-paths)
- [Browser Support](#browser-support)
- [Tech Stack](#tech-stack)
- [Deployment](#deployment)
- [Known Limitations](#known-limitations)
- [Contact](#contact)

---

## Pages

| Page | File | What it covers |
| --- | --- | --- |
| Home | `index.html` | Hero, immigration pathways, pathway recommender, counters, testimonials |
| About | `about.html` | Company story, mission, vision and values |
| Services | `services.html` | Overview of all services |
| Canada Immigration | `canada-immigration.html` | Study permits, work permits, Express Entry, PNP, family sponsorship |
| Other Countries | `other-countries.html` | Study and work visas for Australia, New Zealand, UK, USA, Germany and more |
| Legal Services | `legal-services.html` | Legal support for complex cases and documentation |
| Success Stories | `success-stories.html` | Client testimonials and case studies |
| Team | `team.html` | Executive leadership, senior consultants, case managers and support staff |
| News | `news.html` | Policy updates, announcements and visa promotions |
| FAQ | `faq.html` | Collapsible frequently asked questions |
| Contact | `contact.html` | Office details, maps, consultation booking form |

---

## Features

**User experience**
- Fully responsive layout for mobile, tablet and desktop
- Light and dark mode toggle, remembered between visits
- Page loader animation
- Scroll-reveal animations and animated number counters
- Sticky navbar that changes style on scroll
- Back-to-top button
- Hero and testimonial carousels

**Interactive tools**
- **Pathway recommender**: pick a goal (Study, Work, Migrate, Family) and get a suggested immigration route
- **Chatbot**: floating assistant with quick-reply topics and keyword responses
- **Navbar search**: instant, client-side search across all pages (no backend needed)
- **Newsletter signup** with validation

**Forms**
- Client-side form validation
- Document upload validation: PDF or Word files only, 5 MB maximum

**Contact**
- Embedded Google Maps for each office
- Click-to-call and click-to-email links

---

## Project Structure

```
.
├── index.html
├── about.html
├── services.html
├── canada-immigration.html
├── other-countries.html
├── legal-services.html
├── success-stories.html
├── team.html
├── news.html
├── faq.html
├── contact.html
├── css/
│   └── style.css          # Shared styles, theme variables, dark mode
├── js/
│   └── main.js            # Shared scripts for all interactive features
├── assets/
│   ├── images/            # image01.jpg ... image48.jpg
│   ├── logo/              # logo.png
│   └── icons/             # favicon.svg
└── README.md
```

---

## Getting Started

### Option 1: Open directly

Open `index.html` in your browser. That's all.

### Option 2: Run a local server

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

> An internet connection is needed for Bootstrap, Bootstrap Icons, Google Fonts and the embedded maps, which load from CDNs.

---

## How It Works

All pages share one stylesheet (`css/style.css`) and one script (`js/main.js`). Each section of `main.js` is labelled and self-contained, and features only activate when the page contains the elements they need.

| Feature | Function(s) in `main.js` |
| --- | --- |
| Page loader | `DOMContentLoaded` handler |
| Dark mode | `initDarkMode`, `toggleDarkMode`, `updateDarkModeIcon` |
| Scroll reveal, back-to-top, navbar | scroll listeners, `scrollToTop` |
| Pathway recommender | `recommendations`, `recommendService` |
| Animated counters | counter observer |
| Newsletter | `handleNewsletter` |
| Chatbot | `toggleChatbot`, `sendQuickReply`, `handleChatbotSubmit`, `chatbotResponses` |
| Form validation | `validateForm`, `validateFileUpload` |
| Carousels | `goToSlide`, `nextHeroSlide` |
| Background particles | `createParticles` |
| Maps | `initMaps` |
| Navbar search | `SITE_PAGES`, `searchSitePages`, `renderNavSearchResults` |

Dark mode is stored in `localStorage` under the key `theme` and applied through a `data-theme="dark"` attribute on `<html>`.

---

## Customization

### Colors and theme

Brand colors are CSS variables at the top of `css/style.css`:

```css
--primary: #c41e3a;      /* brand red */
--secondary: #1a3a5c;    /* navy */
--accent: #f4a261;       /* warm orange */
--dark: #0f172a;
--light: #f8fafc;
```

Change them once and the whole site updates.

### Add a page to site search

Add one line to the `SITE_PAGES` array in `js/main.js`:

```js
{ title: 'Visit Visas', url: 'visit-visas.html', keywords: 'visit tourist visitor visa' }
```

### Edit chatbot replies

Update the `chatbotResponses` object in `js/main.js`. Keys are the quick-reply topics, and `default` is the fallback answer.

### Edit recommender results

Update the `recommendations` object in `js/main.js` (`study`, `work`, `migrate`, `family`). Each entry has a title, a description and a link to the matching page.

### Change office maps

Each `.google-map` element reads `data-lat` and `data-lng` attributes. Update those, or replace the embedded iframe on `contact.html`.

### Replace images and logo

Swap files in `assets/images/` and `assets/logo/`, keeping the same file names. Or update the `src` in the HTML.

---

## Asset Paths

All pages sit in the project root, so assets are referenced relative to it:

```html
<img src="assets/images/image01.jpg" alt="...">
<link rel="icon" href="assets/icons/favicon.svg">
```

Folder names are lowercase. Most web servers are case-sensitive, so `assets/Images/` and `assets/images/` are different folders there. Keep the casing exactly as shown.

---

## Browser Support

Works in the latest versions of Chrome, Edge, Firefox and Safari, on desktop and mobile.

---

## Tech Stack

- HTML5, CSS3, JavaScript (ES6)
- [Bootstrap 5.3](https://getbootstrap.com/) for layout and components
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- Google Fonts: Inter and Playfair Display
- Google Maps embeds

---

## Deployment

It is a static site, so it can be hosted anywhere. Upload the project contents as they are.

**GitHub Pages**
1. Push the project to a GitHub repository.
2. Go to **Settings → Pages**.
3. Choose the `main` branch and the `/ (root)` folder, then save.

**Netlify / Vercel / Cloudflare Pages**
Connect the repository, leave the build command empty, and set the publish directory to the project root (`.`).

**Traditional hosting**
Upload everything to your web root (for example `public_html/`) over FTP or your host's file manager.

---

## Known Limitations

- **No backend**: the consultation, quick-capture and chatbot forms are handled in the browser only, and newsletter emails are stored in the visitor's own `localStorage` (demo behaviour). Nothing reaches your team yet. Connect the forms to a form service (Formspree, Netlify Forms, EmailJS) or your own API before going live.
- **Chatbot**: it is rule-based and replies from a fixed list, not an AI service.
- **Search**: it covers page titles and keywords only, not full page text.
- **CDN dependency**: styles, fonts, icons and maps need an internet connection.

---
