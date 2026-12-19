<p align="left">
  <img src="https://github.com/user-attachments/assets/e25e4913-0f01-4dd7-b9c6-b99cb9df0e9b" alt="App Screenshot" width="750" />
</p>

# Gen-Ardent Immigration

A multi-page, responsive website for **Gen-Ardent Immigration Inc**, covering Canadian immigration, other destination countries, and legal services.

Built with plain HTML, CSS and JavaScript, plus Bootstrap 5. No build step required.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About | `about.html` |
| Services | `services.html` |
| Canada Immigration | `canada-immigration.html` |
| Other Countries | `other-countries.html` |
| Legal Services | `legal-services.html` |
| Success Stories | `success-stories.html` |
| Team | `team.html` |
| News | `news.html` |
| FAQ | `faq.html` |
| Contact | `contact.html` |

## Features

- Responsive layout that works on mobile, tablet and desktop
- Light and dark mode toggle (remembered between visits)
- Page loader animation
- Consultation booking section on the contact page

## Project Structure

```
.
├── index.html
├── *.html              # other pages
├── css/
│   └── style.css       # shared styles
├── js/
│   └── main.js         # shared scripts
├── assets/
│   ├── images/         # image01.jpg ... image48.jpg
│   ├── logo/           # logo.png
│   └── icons/          # favicon.svg
└── README.md
```

## Getting Started

Open `index.html` in your browser. That's all.

To run it with a local server instead:

```bash
# Python
python3 -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

## Asset Paths

All pages sit in the project root, so assets are referenced relative to it:

```html
<img src="assets/images/image01.jpg" alt="...">
<link rel="icon" href="assets/icons/favicon.svg">
```

Folder names are lowercase and case-sensitive on most web servers, so keep them that way.

## Tech Stack

- HTML5, CSS3, JavaScript (ES6)
- [Bootstrap 5.3](https://getbootstrap.com/) and [Bootstrap Icons](https://icons.getbootstrap.com/) via CDN
- Google Fonts: Inter and Playfair Display

## Deployment

It is a static site, so it can be hosted anywhere: GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any standard web host. Upload the project contents as they are.


