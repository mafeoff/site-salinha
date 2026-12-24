# Sabe Aprendizados

Responsive website for **Sabe Aprendizados**, a private tutoring center ("salinha de estudos") founded in 2013 by teacher Marieta. The school offers personalized classes in all subjects for elementary to high school students, with a special focus on math.

**Live site:** https://mafeoff.github.io/site-salinha/

## Features

- Fully responsive layout (mobile, tablet and desktop)
- Collapsible hamburger menu on small screens
- Photo carousel with automatic rotation and manual arrows
- "About us" section
- Team section with a card for each teacher
- Contact form that sends the message through WhatsApp
- Optimized `.webp` images for faster loading
- No frameworks or build step: just HTML, CSS and vanilla JavaScript

## Project structure

```
.
├── index.html      # Home page
├── contato.html    # Contact page
├── style.css       # Styles for both pages
├── script.js       # Menu, carousel and contact form
└── images/         # Logo, carousel photos and team photos
```

## Running locally

No installation is needed. Clone the repository and open `index.html` in your browser:

```bash
git clone https://github.com/mafeoff/site-salinha.git
cd site-salinha
```

Optionally, serve it with any static server, for example:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Setting up the contact form

The form opens a WhatsApp conversation with the message pre-filled. To enable it, set the school's number at the top of `script.js`, using only digits (country code + area code + number):

```js
const WHATSAPP = "5531999998888";
```

## Deployment

The site is hosted with **GitHub Pages**:

1. Go to **Settings > Pages** in the repository.
2. Under **Branch**, select `main` and the `/ (root)` folder, then save.
3. The site will be available at `https://<your-username>.github.io/site-salinha/`.

## Tech stack

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- JavaScript (ES6+)
- Google Fonts: Sanchez and Bebas Neue

## Author

Developed by [@mafeoff](https://github.com/mafeoff).
