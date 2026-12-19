# Tewodros Mezgebe - Personal Portfolio

INSY3061 Internet Programming I, Individual Assignment. Wollo University, Kombolcha Institute of Technology.

## Technologies
- HTML5 (semantic elements)
- CSS3 (variables, grid, flexbox, media queries)
- Vanilla JavaScript
- Bootstrap 5.3 (loaded from CDN) for buttons, badges and form styling
- Tailwind CSS v4 (loaded from CDN, `tw:` prefix) for utility classes

## Features
- Sections: Home, About, Skills, Projects, Education, Achievements, Contact
- Responsive layout and mobile menu
- Dark/light theme (saved with localStorage)
- Time-based greeting
- Animated skill bars
- Project filter and details modal
- Contact form with client-side validation
- Downloadable CV (`assets/CV.pdf`)

## Structure
```
index.html
css/style.css
js/script.js
images/
assets/
```

## How to run
1. Clone: `git clone https://github.com/tedamezgebe/tewodros-website.git`
2. Open `index.html` in a browser (or use VS Code Live Server).
3. An internet connection is needed the first time, because Bootstrap and Tailwind load from a CDN.

## Notes
- Tailwind is configured with the `tw` prefix and without its base reset, so it does not conflict with Bootstrap. Write Tailwind classes like `tw:flex` or `tw:rounded-full`.
- The Tailwind CDN build is used for development and learning. A production site should use the Tailwind CLI build.

## Author
Tewodros Mezgebe, ID 0638/17. GitHub: https://github.com/tedamezgebe
