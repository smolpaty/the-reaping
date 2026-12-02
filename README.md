# The Reaping

A blog with an arena theme about my computer science journey, from first year to OJT. Built with plain HTML, CSS and JavaScript.

Live site: https://the-reaping.netlify.app

## Features
- Responsive layout for desktop and mobile
- Dark theme only, with a skip link, visible focus and print styles
- Hexagon force field behind every page that reacts to the mouse (canvas, no libraries)
- Header menu: links in the header on desktop, a full-screen menu (closes with Esc) on phones
- Home page with one full-screen section per district (weapons, challenge and lesson) and dot navigation
- Journey page with a map (hexagons fill in when a post is read), a search box, a year filter, a post count, an "X of 8 read" line and one full-width row per post
- Post pages with a title band, label and text rows, and a row of five hexagons that shows where you are
- About page with a photo and two moving rows of languages and tools (they stop on hover, and become plain chips when Effects is off), and buttons to the Journey and Contact pages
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
- js/main.js (menu, filter, forms, page transitions), js/motion.js (reveal, counters, reading progress, district dots, hover effects), js/field.js (force field)
- robots.txt and sitemap.xml for search engines

## Run locally
Open index.html in a browser. No build step is needed.

## Author
Patrick Sacramento
