# Saradha Shanmugam — Personal Portfolio

A personal portfolio website for **Saradha Shanmugam**, a third-year B.Tech
Artificial Intelligence & Machine Learning student at Rajalakshmi Engineering
College, Chennai. Built with **React JS** during my internship task.

The design uses a light pink–purple **liquid glass + spatial UI** style:
translucent glass cards with backdrop blur, floating gradient blobs, soft
layered shadows and gentle animations.

## Sections

- **Home / Profile** — vCard-style profile sidebar with photo initials,
  role, location, email and social links
- **About** — summary and strengths
- **Education** — B.Tech AI & ML (2024–2028) and schooling
- **Skills** — programming, data & office, database, developer tools and
  AI tools I use
- **Projects** — Farm2Home, SkillBridge AI, and this React portfolio
- **Certifications & Achievements** — Best Paper Award (ICIDA 2026),
  Microsoft Azure AI Fundamentals (AI-900) Cert Prep, Learning Jira,
  hackathon shortlisting
- **Experience** — Event Management Intern, CII Office
- **Contact** — email, LinkedIn, GitHub and a downloadable resume

## Tech Stack

- React JS
- Vite
- HTML, CSS (liquid glass / spatial UI, responsive design)
- JavaScript

## How to Run

You need [Node.js](https://nodejs.org/) installed. Then, in the project
folder:

```bash
npm install
npm run dev
```

Open the local address shown in the terminal (usually
`http://localhost:5173`) in your browser.

To create the production build:

```bash
npm run build
```

## Project Structure

```text
saradha-portfolio/
├── index.html                  # Page shell
├── package.json                # Project info and scripts
├── public/
│   └── Saradha_Shanmugam_Resume.pdf
└── src/
    ├── main.jsx                # App entry point
    ├── App.jsx                 # Page layout (sidebar + sections)
    ├── index.css               # Liquid glass styles and animations
    ├── data/
    │   └── portfolio.js        # All portfolio content in one place
    └── components/
        ├── Navbar.jsx
        ├── ProfileCard.jsx
        ├── About.jsx
        ├── Education.jsx
        ├── Skills.jsx
        ├── Projects.jsx
        ├── Certifications.jsx
        ├── Experience.jsx
        ├── Contact.jsx
        ├── SectionHeading.jsx
        ├── Reveal.jsx          # Scroll-in animation helper
        └── Icons.jsx           # Inline SVG icons
```

## Screenshots

> Add screenshots of the portfolio here after running it locally.
> Example: `![Home page](screenshots/home.png)`

## Author

**Saradha Shanmugam**

- LinkedIn: https://www.linkedin.com/in/saradha-shanmugam-98a1aa332/
- GitHub: https://github.com/saradha-s-shanmugam
- Email: deetyasaradhas@gmail.com
