# The Reaping

A Hunger Games-inspired blog about my computer science journey, from first year to OJT. Built with plain HTML, CSS and JavaScript.

Live site: https://the-reaping.netlify.app

## Features
- Responsive layout for desktop and mobile
- Dark and light theme toggle with a smooth change (saved in the browser)
- Hexagon force field behind every page that reacts to the mouse (canvas, no libraries)
- Full-screen menu that closes with the Esc key
- Home page with one full-screen section per district and dot navigation
- Journey page with a map, a year filter, a post count and a Read mark on opened posts
- Reading time and a reading progress bar on every post
- Contact form with clear error messages, a Copy email button, and Netlify Forms
- Effects on/off switch, page transitions and a themed 404 page
- Respects the reduced-motion setting

## Posts
Four year-level posts, three OJT posts and a final reflection.

## Folder structure
- index.html, journey.html, about.html, contact.html, thanks.html, 404.html
- posts/ for the year, OJT and reflection posts
- css/base.css (variables, reset), css/components.css (layout and parts), css/motion.css (animations)
- js/main.js (theme, menu, filter, forms, page transitions), js/motion.js (reveal, counters, reading progress, district dots, hover effects), js/field.js (force field)
- robots.txt and sitemap.xml for search engines

## Run locally
Open index.html in a browser. No build step is needed.

## Author
Patrick Sacramento
