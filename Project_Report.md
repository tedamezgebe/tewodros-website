# Project Report: Personal Portfolio Website

Student: Tewodros Mezgebe | **ID:** 0638/17 | **Course:** INSY3061 Internet Programming I | **Date:** 21/12/2026

---

## 1. Introduction and purpose

This project is my personal portfolio website. I am a 3rd-year Information Systems student at Wollo University, Kombolcha Institute of Technology. The site presents who I am, my skills, my projects, my education and my achievements in one place, and gives visitors a way to contact me or download my CV.

The purpose is twofold. First, it is my individual assignment for INSY3061, where I apply what I learned about semantic HTML, CSS layout, and JavaScript. Second, it is the start of my professional online presence, since my goal is to start my own web development company after graduation.

## 2. Target audience

- **Instructors:** need to check that the required features and coding practices are present.
- **Employers and clients:** need to see my skills and projects quickly and contact me.
- **Classmates:** can view my work and my GitHub profile.

Because these visitors may use phones as well as computers, the site is responsive and keeps its navigation simple.

## 3. Site structure

The site is a single page with seven sections, reachable from the top navigation (a menu button on mobile).

| Section | Content |

| Home | Greeting, introduction, "See my projects" and "Download CV" buttons, photo |
| About | Short biography and interests |
| Skills | Technical skills with animated bars, and soft skills |
| Projects | Filterable project cards with a details modal |
| Education | BSc in Information Systems and preparatory school |
| Achievements | Academic awards and rankings |
| Contact | Email, GitHub, location, and a validated contact form |

A "Skip to content" link at the top helps keyboard and screen reader users.

## 4. Design decisions

- **Layout:** one-page layout with sections stacked vertically. A two-column layout is used for Skills and Contact on wide screens, collapsing to one column on mobile.
- **Colors and theme:** a light theme and a dark theme, switched with a button. Colors are defined as CSS variables so both themes can be changed in one place. *(Add your main colors here, for example primary color hex code, background, and text.)*
- **Fonts:** *(Add the font family you used in `style.css`, for example a system font stack, and why you chose it.)*
- **Accessibility:** semantic elements (`header`, `nav`, `main`, `section`, `article`, `footer`), `aria-label` and `aria-expanded` on the menu button, form labels linked to inputs, and alt text on the image.

**Wireframe (desktop):**

```
+--------------------------------------------------+
| Brand            Nav links ...        [Dark mode]|
+--------------------------------------------------+
| Hello                                  +------+  |
| I'm Tewodros, ...                      | photo|  |
| [See my projects] [Download CV]        +------+  |
+--------------------------------------------------+
| About me                                         |
+--------------------------------------------------+
| Skills:  [Technical bars]   [Soft skills]        |
+--------------------------------------------------+
| Projects: [All][Web][Database]                   |
|   [card]  [card]                                 |
+--------------------------------------------------+
| Education | Achievements                         |
+--------------------------------------------------+
| Contact: [details]          [form]               |
+--------------------------------------------------+
| Footer                                           |
+--------------------------------------------------+
```

## 5. Technologies used and why

 Technology | Why 

| HTML5    | Semantic structure that is accessible and good for search engines .
| CSS3     | Variables for theming, grid and flexbox for layout, media queries for responsiveness .
| Vanilla JavaScript    | Required by the course, and enough for all interactive features without a framework .
| Bootstrap 5.3 (CDN)   | Ready-made, consistent styles for buttons, badges and form fields .
| Tailwind CSS v4 (CDN) | Quick utility classes (rounded image, shadows, spacing) without writing extra CSS .
| Git and GitHub        | Version control and publishing the source code .

Bootstrap and Tailwind can conflict because both style base elements and share some class names. To avoid this, Tailwind is loaded with a `tw` prefix and without its base reset, and my own `style.css` is loaded last so it can override both.

## 6. Implementation details: the seven JavaScript features

All features are in `js/script.js`.

1. **Mobile menu toggle.** The Menu button (`#menuBtn`) shows and hides the navigation (`#nav`) on small screens and updates `aria-expanded` so screen readers know the state.
2. **Dark/light theme.** The theme button (`#themeBtn`) switches a theme attribute or class on the page. The choice is saved in `localStorage`, so it is remembered the next time the site is opened.
3. **Time-based greeting.** The script reads the current hour from the `Date` object and sets the text of `#greeting` (for example morning, afternoon or evening).
4. **Animated skill bars.** Each bar has a `data-level` value. The script reads it and sets the bar width, so the bar fills to the skill percentage.
5. **Project filter.** The filter buttons (`data-filter`) show or hide project cards by comparing the button value with each card's `data-category` (all, web, database), and mark the active button.
6. **Project details modal.** Buttons with `data-modal` open the `<dialog id="modal">` and fill its title and text for the chosen project. The Close button closes it.
7. **Contact form validation.** On submit, the script checks name (at least 2 characters), email format, optional phone pattern, and message (at least 10 characters). Error text is shown in the matching `small.error` element, and a success message appears in `#formStatus` when all fields are valid.



## 7. Screenshots

 saved in images/

1. Desktop view (full page)
2. Mobile view with the menu open
3. Dark mode
4. Contact form showing validation errors

## 8. Challenges and solutions

| Challenge | Solution |

| Bootstrap and Tailwind styles conflicting | Gave Tailwind the `tw` prefix, removed its base reset, and loaded my own CSS last |
| Class names like `.btn` and `.card` existing in both my CSS and Bootstrap | Controlled the load order so my CSS overrides, and combined Bootstrap classes with my own where needed |
| Keeping the dark theme after a page reload | Saved the choice in `localStorage` and applied it on page load |
| Making the page usable on small screens | Used media queries and a toggle menu |
| Mismatch between skill percentage labels and bar widths | Corrected the labels so they match the `data-level` values |
| Wrong email link (`mailto:` pointing to a website name) | Corrected it to my real email address |



## 9. Conclusion and future improvements

The portfolio meets the assignment goals: it is semantic, responsive and accessible, and it has seven working JavaScript features. Building it improved my skills in layout, DOM scripting and form validation, and I also learned how CSS frameworks interact with hand-written CSS.

Future improvements:
- Send the contact form to a real backend or email service instead of only validating it in the browser
- Add more projects with screenshots and live links
- Move Tailwind from the CDN to the CLI build for a faster production site
- Add a language option (English and Amharic)
- Improve performance by compressing images

## 11. References and GitHub link

- GitHub repository: https://github.com/tedamezgebe/tewodros-website
- MDN Web Docs: https://developer.mozilla.org
- Bootstrap 5.3 documentation: https://getbootstrap.com/docs/5.3
- Tailwind CSS documentation: https://tailwindcss.com/docs
- W3C Markup Validation Service: https://validator.w3.org
- Course materials: INSY3061 Internet Programming I, Wollo University
