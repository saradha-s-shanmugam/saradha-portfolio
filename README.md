# Saradha Shanmugam — Personal Portfolio

A premium, placement-focused personal portfolio for **Saradha Shanmugam**, a third-year
B.Tech Artificial Intelligence & Machine Learning student at Rajalakshmi Engineering
College, Chennai. Built with **React JS** during my internship task and redesigned for
campus placements and internship opportunities.

Design: warm white and light grey background, deep navy primary, violet and electric
blue accents, spacious layouts, subtle gradients, hover interactions and carefully
selected glassmorphism.

## Features

- Premium hero with rotating roles, floating cards, photo, stats, resume download and social links
- Editorial About section with strengths, interests and education
- "Beyond the Resume" click-to-explore interactive story (6 chapters)
- Interactive Skills Explorer (5 categories; click a skill for details — no fake percentages)
- Project showcase with View Details modal (problem, objective, solution, contribution,
  process, challenges, learning outcomes)
- Experience timeline (Approtech, Prolync, CII Office)
- Achievements & certifications flip-card gallery with category filters and enlarged view
- Recruiter Corner — a 30–60 second profile scan with View My Resume
- "What I'm Exploring Right Now" current-learning section
- "Ask Saradha's Portfolio" FAQ assistant (predefined answers from portfolio data, no external API)
- Contact section with Copy Email and a validated form that opens your email app
- Responsive (mobile / tablet / desktop), keyboard accessible, reduced-motion respected

## Sections

Home · About · Story · Skills · Projects · Experience · Achievements ·
Recruiter Corner · Currently Learning · Contact

## Tech Stack

- React JS
- Vite
- HTML, CSS (responsive design, glassmorphism accents)
- JavaScript

No extra libraries — icons are inline SVG and all content lives in one data file.

## How to Run

You need [Node.js](https://nodejs.org) installed. Then, in the project folder:

```
npm install
npm run dev
```

On Windows PowerShell, if plain `npm` is blocked, use `npm.cmd install` and
`npm.cmd run dev` instead.

Open the local address shown in the terminal (usually `http://localhost:5173`).

To create the production build:

```
npm run build
```

## Project Structure

```
saradha-portfolio/
├── index.html                  # Page shell, title and meta description
├── package.json                # Project info and scripts
├── public/
│   ├── profile.jpg             # Profile photo
│   ├── projects/               # Project card images
│   ├── story/                  # Story chapter illustrations
│   └── Saradha_Shanmugam_Resume.pdf
└── src/
    ├── main.jsx                # App entry point
    ├── App.jsx                 # Page layout (all sections)
    ├── index.css               # Design system and responsive styles
    ├── data/
    │   └── portfolio.js        # All portfolio content in one place
    └── components/
        ├── Navbar.jsx          # Sticky responsive navigation
        ├── Hero.jsx            # Introduction section
        ├── About.jsx           # About, strengths and education
        ├── SkillsExplorer.jsx  # Interactive skills explorer
        ├── Projects.jsx        # Project cards and detail modal
        ├── Experience.jsx      # Internship experience
        ├── Story.jsx           # Beyond the Resume interactive story
        ├── Achievements.jsx    # Achievements gallery with filters
        ├── RecruiterCorner.jsx # Recruiter dashboard
        ├── Exploring.jsx       # Currently learning
        ├── Contact.jsx         # Contact cards and form
        ├── FaqAssistant.jsx    # Floating FAQ assistant
        ├── SectionHeading.jsx  # Reusable section heading
        ├── Reveal.jsx          # Scroll-in animation helper
        └── Icons.jsx           # Inline SVG icons
```

## Screenshots

> Add screenshots of the portfolio here after running it locally.
> Example: `![Home page](screenshots/home.png)`

## Links

- GitHub repository: https://github.com/saradha-s-shanmugam/saradha-portfolio
- Live portfolio link: not published yet.

## Author

**Saradha Shanmugam**

- LinkedIn: https://www.linkedin.com/in/saradha-shanmugam-98a1aa332/
- GitHub: https://github.com/saradha-s-shanmugam
- Email: deetyasaradhas@gmail.com
