// All portfolio content lives in this one file. Edit text here.
export const profile = {
  name: 'Saradha Shanmugam',
  photo: '/profile.jpg',
  role: 'B.Tech Student | Artificial Intelligence & Machine Learning',
  headline: 'AI & ML enthusiast, 3rd year student, open to internship opportunities.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'deetyasaradhas@gmail.com',
  phone: '+91 91763 53353',
  phoneHref: 'tel:+919176353353',
  highlights: ['AI & ML', 'React JS', 'Team Lead'],
  stats: [
    { value: '7.91', label: 'CGPA' },
    { value: '3', label: 'Internships' },
    { value: '6', label: 'Awards & Certifications' },
  ],
  linkedin: 'https://www.linkedin.com/in/saradha-shanmugam-98a1aa332/',
  github: 'https://github.com/saradha-s-shanmugam',
  resume: '/Saradha_Shanmugam_Resume.pdf',
  summary: [
    'I am a third-year B.Tech student in Artificial Intelligence & Machine Learning at Rajalakshmi Engineering College, interested in gaining practical experience in the IT field.',
    'I am familiar with Python, Power BI, Excel, databases and web technologies, and I bring strong communication, presentation and teamwork skills. I have led team academic projects, and I also completed an event management internship at the CII office.',
    'I am adaptable, organised and eager to learn — always ready to take on new challenges and grow with every opportunity.',
  ],
};

export const hero = {
  greeting: "Hi, I'm Saradha Shanmugam.",
  tagline: 'AI & ML Student | Data Enthusiast | Creative Problem Solver',
  line: 'Turning ideas into practical solutions through technology, creativity and communication.',
};

export const education = [
  { title: 'B.Tech — Artificial Intelligence & Machine Learning', place: 'Rajalakshmi Engineering College', period: '2024 – 2028', detail: 'CGPA: 7.91 / 10' },
  { title: 'Higher Secondary & Secondary Education', place: 'St. Vincent Matriculation Higher Secondary School, Chennai', period: 'Schooling', detail: 'Class XII: 72.83%  ·  Class X: 73.8%' },
];

export const experience = [
  { title: 'Intern', place: 'Approtech', points: [
    'Working on assigned technical tasks and learning how real projects are planned and completed.',
    'Building practical skills by applying classroom concepts to industry work.',
    'Improving problem-solving and attention to detail through guided tasks and feedback.',
  ]},
  { title: 'Intern', place: 'Prolync', points: [
    'Collaborating with team members and learning professional communication in a workplace setting.',
    'Understanding how requirements are discussed, documented and followed up in a professional team.',
    'Strengthening presentation, coordination and time-management skills through daily internship activities.',
  ]},
  { title: 'Event Management Intern', place: 'CII Office', points: [
    'Supported event coordination and on-the-day arrangements.',
    'Practised workplace communication with professionals and guests.',
    'Gained professional office exposure and learned how a corporate office works.',
  ]},
];

export const projects = [
  {
    title: 'Farm2Home — Local Farmer Marketplace', tag: 'Team Lead',
    image: '/projects/farm2home.webp', imageAlt: 'Farmers and fresh produce at a local market connected through a mobile marketplace',
    tech: ['Python', 'Flask', 'MongoDB', 'HTML', 'CSS'],
    description: 'A marketplace that connects local farmers directly with customers. As team lead, I worked on the Flask backend and database integration, and coordinated the team through the project.',
    contribution: 'Team lead; Flask backend and database integration; team coordination.',
    github: '', demo: '',
    details: {
      problem: 'Local farmers and customers often have no simple direct way to connect, so produce passes through middlemen.',
      objective: 'Build a web marketplace where local farmers can reach customers directly.',
      solution: 'A Flask web application with a MongoDB database and HTML/CSS pages connecting farmers with customers.',
      contribution: 'As team lead, I worked on the Flask backend and database integration, and coordinated the team through the project.',
      process: 'Planned the project as a team, built the backend and database layer, connected the pages, and tested the flow together.',
      challenges: 'Coordinating team work and connecting the backend with the database and pages smoothly.',
      learnings: 'Practical Flask and MongoDB experience, and how to lead a team project from idea to working application.',
    },
  },
  {
    title: 'SkillBridge AI — Education & Workforce Platform', tag: 'Team Lead',
    image: '/projects/skillbridge.webp', imageAlt: 'Students following an AI-guided learning pathway towards career goals',
    tech: ['AI / ML', 'Python', 'Web Technologies'],
    description: 'An education and workforce platform that identifies skill gaps and suggests personalised learning paths, so learners know exactly what to study next. I led the team on this academic project.',
    contribution: 'Team lead on this academic project.',
    github: '', demo: '',
    details: {
      problem: 'Learners often do not know which skills they are missing for the roles they want, or what to study next.',
      objective: 'Identify skill gaps and suggest personalised learning paths for learners.',
      solution: 'An education and workforce platform using AI/ML ideas, Python and web technologies to recommend what to learn next.',
      contribution: 'I led the team on this academic project.',
      process: 'Worked as a team on the platform idea, its learning-path logic and the web experience.',
      challenges: 'Turning a broad idea into a clear, understandable learning-path flow as a team.',
      learnings: 'How AI/ML ideas can support education, and experience leading an academic team project.',
    },
  },
  {
    title: 'This React Portfolio', tag: 'Personal Project',
    image: '/projects/portfolio.webp', imageAlt: 'Personal portfolio website shown on a laptop and phone',
    tech: ['React JS', 'Vite', 'CSS'],
    description: 'My personal portfolio website, built with React JS during my internship task — redesigned as a premium, placement-focused portfolio.',
    contribution: 'Designed and built the complete site; all content organised in one data file.',
    github: 'https://github.com/saradha-s-shanmugam/saradha-portfolio', demo: '',
    details: {
      problem: 'I needed one professional place to present my profile, projects, skills and resume for internships and campus placements.',
      objective: 'Build a fast, responsive React portfolio that recruiters can understand in under a minute.',
      solution: 'A React JS + Vite single-page portfolio with an interactive skills explorer, project detail views, achievements gallery, recruiter corner and FAQ assistant.',
      contribution: 'Designed and built the complete site, keeping all editable content in one data file.',
      process: 'Started from a reference structure, built section components, added interactivity, and tested responsiveness and the production build.',
      challenges: 'Keeping the design professional and spacious while adding many interactive sections without extra libraries.',
      learnings: 'React component design, responsive CSS, accessibility basics and publishing code on GitHub.',
    },
  },
];

const s = (name, know, used, related, experience) => ({ name, know, used, related, experience });

export const skillCategories = [
  { id: 'aiml', title: 'AI & Machine Learning', skills: [
    s('Artificial Intelligence & Machine Learning', 'Core concepts from my B.Tech specialisation.', 'Coursework and the SkillBridge AI academic project.', 'SkillBridge AI; B.Tech AI & ML coursework', 'Learning through coursework and team projects; still building depth.'),
    s('Microsoft Azure AI Fundamentals (AI-900) Cert Prep', 'Azure AI fundamentals preparation (Microsoft Press).', 'Certification preparation, issued Mar 2026.', 'Certifications section', 'Completed cert-prep learning.'),
    s('AI Tools I Use', 'ChatGPT, Gemini, Perplexity, Claude, Muse and Antigravity for learning and productivity.', 'Day-to-day learning, research and project work.', 'This portfolio and academic work', 'Regular practical use as learning assistants.'),
  ]},
  { id: 'data', title: 'Data Analytics', skills: [
    s('Power BI (Basic)', 'Basic dashboards and data visualisation.', 'Learning and practice exercises.', 'Data analytics learning', 'Basic level, currently exploring further.'),
    s('Microsoft Excel (Basic)', 'Spreadsheets, basic formulas and organising data.', 'Academic and office-style tasks.', 'Data handling practice', 'Basic level with practical use.'),
  ]},
  { id: 'programming', title: 'Programming', skills: [
    s('Python', 'Programming fundamentals and building project backends.', 'Farm2Home (Flask) and SkillBridge AI.', 'Farm2Home; SkillBridge AI', 'Used in team academic projects as team lead.'),
    s('C', 'Programming fundamentals.', 'Coursework.', 'B.Tech coursework', 'Academic foundation.'),
    s('React JS', 'Components, props, state and building single-page sites.', 'This portfolio website.', 'This React Portfolio', 'Built and redesigned this complete site.'),
    s('HTML', 'Semantic page structure.', 'Farm2Home pages and this portfolio.', 'Farm2Home; This React Portfolio', 'Practical project use.'),
    s('CSS', 'Responsive layouts, flexbox/grid, animations and glassmorphism.', 'Farm2Home pages and this portfolio design.', 'Farm2Home; This React Portfolio', 'Practical project use.'),
    s('Flask', 'Python web backend basics and routing.', 'Farm2Home backend.', 'Farm2Home', 'Backend work as team lead.'),
  ]},
  { id: 'tools', title: 'Database and Tools', skills: [
    s('MongoDB', 'Document database basics and integration with a web app.', 'Farm2Home database integration.', 'Farm2Home', 'Integrated with the Flask backend.'),
    s('GitHub', 'Publishing project code and repositories.', 'This portfolio repository.', 'This React Portfolio', 'Uploaded and maintained the portfolio repo.'),
    s('Google Colab', 'Running Python notebooks in the browser.', 'Learning and coursework practice.', 'AI/ML coursework', 'Practical learning use.'),
    s('Jupyter Notebook', 'Interactive Python notebooks for experiments.', 'Learning and coursework practice.', 'AI/ML coursework', 'Practical learning use.'),
  ]},
  { id: 'professional', title: 'Professional Skills', skills: [
    s('Communication', 'Clear spoken and written communication.', 'Internships at Approtech, Prolync and CII Office.', 'Experience section', 'Practised in workplace settings.'),
    s('Presentation', 'Presenting ideas and project work confidently.', 'Academic projects and internship activities.', 'Projects; Experience', 'Regular practice through coursework.'),
    s('Team Leadership', 'Coordinating a team and dividing work.', 'Led Farm2Home and SkillBridge AI teams.', 'Farm2Home; SkillBridge AI', 'Team lead on two academic projects.'),
    s('Teamwork', 'Working collaboratively towards a shared goal.', 'Team projects and internships.', 'Projects; Experience', 'Consistent team experience.'),
    s('Coordination', 'Organising tasks, people and follow-ups.', 'CII event coordination and team projects.', 'CII Office internship', 'Event and project coordination experience.'),
    s('Problem-Solving', 'Breaking problems down and finding practical solutions.', 'Project development and coursework.', 'Projects', 'Applied in academic projects.'),
    s('Willingness to Learn', 'Picking up new tools and concepts quickly.', 'New technologies across projects and internships.', 'Exploring section', 'Ongoing learning mindset.'),
  ]},
];

export const skillGroups = skillCategories.map((c) => ({ title: c.title, skills: c.skills.map((x) => x.name) }));

export const certifications = [
  { title: 'Best Paper Award — ICIDA 2026', issuer: 'Eminent College of Management and Technology (ICIDA 2026)', issued: 'Issued Dec 2026', kind: 'Award', category: 'Awards' },
  { title: 'ICIDA 2026 Research Conference', issuer: 'Eminent College of Management and Technology (ICIDA 2026)', issued: 'Dec 2026', kind: 'Research', category: 'Research' },
  { title: 'Microsoft Azure AI Fundamentals (AI-900) Cert Prep', issuer: 'Microsoft Press', issued: 'Issued Mar 2026', kind: 'Certification', category: 'Technical Certifications' },
  { title: 'Learning Jira: Leveraging Sprints, Releasing Features, Fixing Bugs, and Tracking Development', issuer: '', issued: 'Issued Mar 2026', kind: 'Certification', category: 'Technical Certifications' },
  { title: 'Hackathon Participation', issuer: 'Team shortlisted from 600+ teams', issued: 'Achievement', kind: 'Achievement', category: 'Hackathons' },
  { title: 'Business Fundamentals for Entrepreneurs', issuer: 'NPTEL', issued: 'NPTEL Certification', score: '86%', kind: 'Certification', category: 'Technical Certifications' },
  { title: 'Organizational Behaviour', issuer: 'NPTEL', issued: 'NPTEL Certification', score: '70%', kind: 'Certification', category: 'Other Achievements' },
];

export const achievementFilters = ['All', 'Awards', 'Research', 'Hackathons', 'Technical Certifications', 'Other Achievements'];

export const strengths = ['Communication', 'Presentation', 'Team Leadership', 'Teamwork', 'Coordination', 'Willingness to Learn', 'Problem-Solving'];

export const journey = [
  { period: '2024 – 2028', title: 'B.Tech — Artificial Intelligence & Machine Learning', place: 'Rajalakshmi Engineering College', text: 'Third-year student (CGPA 7.91/10), building foundations in AI, ML, programming and data.' },
  { period: 'Academic projects', title: 'Team Lead — Farm2Home & SkillBridge AI', place: 'Academic project development', text: 'Led team projects: a farmer marketplace (Python, Flask, MongoDB) and an education & workforce platform.' },
  { period: 'Internship', title: 'Event Management Intern', place: 'CII Office', text: 'Event coordination, workplace communication and professional office exposure.' },
  { period: 'Internships', title: 'Intern — Approtech & Prolync', place: 'Industry internship experience', text: 'Technical tasks and project learning at Approtech; team collaboration and professional communication at Prolync.' },
  { period: 'Achievement', title: 'Hackathon — Team Shortlisted', place: 'Hackathon participation', text: 'Team shortlisted from 600+ teams.' },
  { period: 'Mar 2026', title: 'Certifications', place: 'Microsoft Press · Jira learning', text: 'Microsoft Azure AI Fundamentals (AI-900) Cert Prep and Learning Jira, both issued Mar 2026.' },
  { period: 'Dec 2026', title: 'Best Paper Award — ICIDA 2026', place: 'Eminent College of Management and Technology', text: 'Research conference participation and Best Paper Award at ICIDA 2026.' },
];

export const exploring = [
  { title: 'Power BI & Data Analytics', text: 'Moving from basic dashboards towards confident data storytelling.', status: 'Currently learning' },
  { title: 'Artificial Intelligence & Machine Learning', text: 'Deepening core concepts through coursework and projects.', status: 'Currently learning' },
  { title: 'Python & Logical Problem-Solving', text: 'Practising problem-solving and cleaner Python code.', status: 'Practising' },
  { title: 'Professional Communication', text: 'Presentation and workplace communication through internships.', status: 'Practising' },
  { title: 'Industry-Oriented Technical Skills', text: 'Tools and workflows used in real IT teams.', status: 'Exploring' },
];

export const recruiter = {
  summary: 'Third-year B.Tech AI & ML student at Rajalakshmi Engineering College (CGPA 7.91/10), open to internship opportunities. Team lead on academic projects, with internship experience at Approtech, Prolync and CII Office, and strengths in communication, presentation and teamwork.',
};

export const faq = [
  { q: 'Who is Saradha?', keys: ['who', 'saradha', 'about', 'introduce'], a: 'Saradha Shanmugam is a third-year B.Tech Artificial Intelligence & Machine Learning student at Rajalakshmi Engineering College, Chennai (2024–2028, CGPA 7.91/10), open to internship opportunities.' },
  { q: 'What are her technical skills?', keys: ['skill', 'technical', 'technology', 'stack', 'know'], a: 'Python, C, React JS, HTML, CSS, Flask, MongoDB, Power BI (Basic) and Microsoft Excel (Basic). Developer tools: GitHub, Google Colab and Jupyter Notebook.' },
  { q: 'What projects has she worked on?', keys: ['project', 'built', 'farm2home', 'skillbridge', 'portfolio'], a: 'Farm2Home (local farmer marketplace, team lead), SkillBridge AI (education & workforce platform, team lead) and this React portfolio. See the Projects section for details.' },
  { q: 'What was her internship experience?', keys: ['intern', 'experience', 'work', 'approtech', 'prolync', 'cii'], a: 'Intern at Approtech, Intern at Prolync, and Event Management Intern at the CII Office. See the Experience section.' },
  { q: 'What are her achievements?', keys: ['achieve', 'award', 'certif', 'hackathon', 'nptel', 'paper'], a: 'Best Paper Award at ICIDA 2026, hackathon team shortlisted from 600+ teams, Microsoft Azure AI Fundamentals (AI-900) Cert Prep, Learning Jira, and NPTEL certifications in Business Fundamentals for Entrepreneurs (86%) and Organizational Behaviour (70%).' },
  { q: 'Where can I download her resume?', keys: ['resume', 'cv', 'download'], a: 'Use the Download Resume button in the hero, navigation, Recruiter Corner or Contact section.' },
  { q: 'How can I contact her?', keys: ['contact', 'email', 'phone', 'reach', 'linkedin', 'github'], a: 'Email deetyasaradhas@gmail.com, call +91 91763 53353, or connect on LinkedIn and GitHub — links are in the Contact section.' },
  { q: 'What is her education?', keys: ['education', 'college', 'degree', 'cgpa', 'study'], a: 'B.Tech in Artificial Intelligence & Machine Learning at Rajalakshmi Engineering College (2024–2028), CGPA 7.91/10. Schooling at St. Vincent Matriculation Higher Secondary School, Chennai.' },
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
