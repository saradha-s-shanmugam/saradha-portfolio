// All portfolio content lives in this one file. Edit text here.
export const profile = {
  name: 'Saradha Shanmugam',
  photo: '/profile.jpg',
  role: 'B.Tech Student | Technology Enthusiast | Data Analytics Learner',
  headline: 'Third-year B.Tech student, open to internship opportunities.',
  location: 'Chennai, Tamil Nadu, India',
  email: 'deetyasaradhas@gmail.com',
  phone: '+91 91763 53353',
  phoneHref: 'tel:+919176353353',
  highlights: ['Communication', 'Team Coordination', 'Willingness to Learn'],
  stats: [
    { value: '7.91', label: 'CGPA' },
    { value: '3', label: 'Internships' },
    { value: '10', label: 'Achievements & Certifications' },
  ],
  linkedin: 'https://www.linkedin.com/in/saradha-shanmugam-98a1aa332/',
  github: 'https://github.com/saradha-s-shanmugam',
  resume: '/Saradha_Shanmugam_Resume.pdf',
  summary: [
    'I am a third-year B.Tech Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College. I enjoy exploring technology, working on practical projects and learning new tools. I am also interested in data analytics, presentations, communication and collaborative problem-solving.',
    'My strengths are communication, presentation, team coordination and event management, along with basic programming and technical knowledge from practical project experience. I have Power BI and Excel basics and I am continuing to learn.',
    'I am a genuine student who is willing to learn, communicate and contribute to a professional team.',
  ],
};

export const hero = {
  welcome: 'HELLO, WELCOME TO MY SPACE!',
  greeting: "Hi, I'm Saradha Shanmugam.",
  name: 'Saradha Shanmugam',
  roles: ['Technology Enthusiast', 'Data Analytics Learner', 'Creative Problem Solver'],
  tagline: 'B.Tech Student | Technology Enthusiast | Data Analytics Learner',
  line: "I'm a B.Tech student who enjoys exploring technology, working on practical projects and continuously learning new things.",
  badge: 'OPEN TO LEARNING & OPPORTUNITIES',
  floatingCards: [
    { title: 'PROJECTS', text: 'Showcase my practical work.', icon: 'projects' },
    { title: 'LEARNING', text: 'Always exploring new skills.', icon: 'learning' },
    { title: 'COMMUNICATION', text: 'Presentation and teamwork.', icon: 'communication' },
    { title: 'ACHIEVEMENTS', text: 'My academic and professional milestones.', icon: 'achievements' },
  ],
};

export const about = {
  image: '/story/chapter-start.webp',
  imageAlt: 'Illustration of a student beginning her college journey at sunrise',
  interests: ['Data Analytics', 'Practical Technology Projects', 'Presentation & Communication', 'Learning New Tools', 'Teamwork & Coordination'],
  cards: [
    { title: 'Communication & Presentation', text: 'I enjoy presenting ideas clearly and communicating with people — strengths I practise in internships, events and team projects.' },
    { title: 'How I Learn', text: 'By exploring and building: practical projects, coursework and new tools, step by step, without pretending to know everything already.' },
    { title: 'How I Work in a Team', text: 'Coordinating tasks, listening, following up and helping the team move together towards a shared goal.' },
    { title: 'Event Management', text: 'From my CII Office internship — organising, coordinating on the day and interacting professionally with guests.' },
  ],
};

export const education = [
  { title: 'B.Tech — Artificial Intelligence & Machine Learning', place: 'Rajalakshmi Engineering College', period: '2024 – 2028', detail: 'CGPA: 7.91 / 10' },
  { title: 'Higher Secondary & Secondary Education', place: 'St. Vincent Matriculation Higher Secondary School, Chennai', period: 'Schooling', detail: 'Class XII: 72.83%  ·  Class X: 73.8%' },
];

export const experience = [
  { title: 'Intern', place: 'Approtech', learning: 'Learning how real projects are planned and completed in an industry setting.', points: [
    'Working on assigned technical tasks and learning how real projects are planned and completed.',
    'Building practical skills by applying classroom concepts to industry work.',
    'Improving problem-solving and attention to detail through guided tasks and feedback.',
  ]},
  { title: 'Intern', place: 'Prolync', learning: 'Learning professional communication, documentation and follow-up in a team.', points: [
    'Collaborating with team members and learning professional communication in a workplace setting.',
    'Understanding how requirements are discussed, documented and followed up in a professional team.',
    'Strengthening presentation, coordination and time-management skills through daily internship activities.',
  ]},
  { title: 'Event Management Intern', place: 'CII Office', learning: 'Learning event coordination and how a corporate office works.', points: [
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
  { id: 'programming', title: 'Programming', skills: [
    s('Python', 'Programming fundamentals and building project backends.', 'Farm2Home (Flask) and SkillBridge AI.', 'Farm2Home; SkillBridge AI', 'Used in team academic projects as team lead.'),
    s('C', 'Programming fundamentals.', 'Coursework.', 'B.Tech coursework', 'Academic foundation.'),
    s('React JS', 'Basics of components, props and state, explored by building this single-page site.', 'This portfolio website.', 'This React Portfolio', 'Built and redesigned this complete site.'),
    s('HTML', 'Semantic page structure.', 'Farm2Home pages and this portfolio.', 'Farm2Home; This React Portfolio', 'Practical project use.'),
    s('CSS', 'Responsive layouts, flexbox/grid, animations and glassmorphism.', 'Farm2Home pages and this portfolio design.', 'Farm2Home; This React Portfolio', 'Practical project use.'),
    s('Flask', 'Python web backend basics and routing.', 'Farm2Home backend.', 'Farm2Home', 'Backend work as team lead.'),
  ]},
  { id: 'data', title: 'Data Analytics', skills: [
    s('Power BI', 'Basic dashboards and data visualisation.', 'Learning and practice exercises.', 'Data analytics learning', 'Basic level, currently exploring further.'),
    s('Microsoft Excel', 'Spreadsheets, basic formulas and organising data.', 'Academic and office-style tasks.', 'Data handling practice', 'Basic level with practical use.'),
  ]},
  { id: 'aiml', title: 'AI & ML Fundamentals', skills: [
    s('Artificial Intelligence & Machine Learning', 'Basic concepts I am learning through my B.Tech specialisation.', 'Coursework and the SkillBridge AI academic project.', 'SkillBridge AI; B.Tech AI & ML coursework', 'Learning through coursework and team projects; still building depth.'),
    s('Microsoft Azure AI Fundamentals (AI-900) Cert Prep', 'Azure AI fundamentals preparation (Microsoft Press).', 'Certification preparation, issued Mar 2026.', 'Certifications section', 'Completed cert-prep learning.'),
    s('AI Tools I Use', 'ChatGPT, Gemini, Perplexity, Claude, Muse and Antigravity for learning and productivity.', 'Day-to-day learning, research and project work.', 'This portfolio and academic work', 'Regular practical use as learning assistants.'),
  ]},
  { id: 'tools', title: 'Tools and Technologies', skills: [
    s('MongoDB', 'Document database basics and integration with a web app.', 'Farm2Home database integration.', 'Farm2Home', 'Integrated with the Flask backend.'),
    s('GitHub', 'Publishing project code and repositories.', 'This portfolio repository.', 'This React Portfolio', 'Uploaded and maintained the portfolio repo.'),
    s('Google Colab', 'Running Python notebooks in the browser.', 'Learning and coursework practice.', 'AI/ML coursework', 'Practical learning use.'),
    s('Jupyter Notebook', 'Interactive Python notebooks for experiments.', 'Learning and coursework practice.', 'AI/ML coursework', 'Practical learning use.'),
  ]},
  { id: 'professional', title: 'Professional Skills', skills: [
    s('Communication', 'Clear spoken and written communication.', 'Internships at Approtech, Prolync and CII Office.', 'Experience section', 'Practised in workplace settings.'),
    s('Presentation', 'Presenting ideas and project work clearly.', 'Academic projects and internship activities.', 'Projects; Experience', 'Regular practice through coursework.'),
    s('Team Leadership', 'Coordinating a team and dividing work.', 'Led Farm2Home and SkillBridge AI teams.', 'Farm2Home; SkillBridge AI', 'Team lead on two academic projects.'),
    s('Teamwork', 'Working collaboratively towards a shared goal.', 'Team projects and internships.', 'Projects; Experience', 'Consistent team experience.'),
    s('Coordination', 'Organising tasks, people and follow-ups.', 'CII event coordination and team projects.', 'CII Office internship', 'Event and project coordination experience.'),
    s('Problem-Solving', 'Breaking problems down and finding practical solutions.', 'Project development and coursework.', 'Projects', 'Applied in academic projects.'),
    s('Willingness to Learn', 'Picking up new tools and concepts quickly.', 'New technologies across projects and internships.', 'Exploring section', 'Ongoing learning mindset.'),
  ]},
];

export const skillGroups = skillCategories.map((c) => ({ title: c.title, skills: c.skills.map((x) => x.name) }));

export const certifications = [
  { title: 'Best Paper Award — ICIDA 2026', issuer: 'Eminent College of Management and Technology (ICIDA 2026)', date: 'Dec 2026', issued: 'Issued Dec 2026', category: 'Awards', visual: 'trophy', theme: 'gold', description: 'Best Paper Award received at the ICIDA 2026 research conference.', skills: ['Research writing', 'Presentation', 'Academic communication'] },
  { title: 'ICIDA 2026 Research Conference', issuer: 'Eminent College of Management and Technology (ICIDA 2026)', date: 'Dec 2026', issued: 'Dec 2026', category: 'Research', visual: 'research', theme: 'violet', description: 'Research conference participation at ICIDA 2026, where the paper received the Best Paper Award.', skills: ['Research presentation', 'Academic writing', 'Conference participation'] },
  { title: 'Hackathon Participation', issuer: 'Team shortlisted from 600+ teams', date: '', issued: 'Team shortlisted from 600+ teams', category: 'Hackathons', visual: 'hackathon', theme: 'electric', description: 'Participated in a hackathon as part of a team that was shortlisted from more than 600 teams.', skills: ['Teamwork', 'Problem-solving', 'Building under time pressure'] },
  { title: 'Microsoft Azure AI Fundamentals (AI-900) Cert Prep', issuer: 'Microsoft Press', date: 'Mar 2026', issued: 'Issued Mar 2026', category: 'Technical Certifications', visual: 'cloud', theme: 'azure', description: 'Certification preparation for Microsoft Azure AI Fundamentals (AI-900) by Microsoft Press.', skills: ['Azure AI fundamentals', 'Cloud AI concepts', 'AI workloads'] },
  { title: 'Learning Jira: Leveraging Sprints, Releasing Features, Fixing Bugs, and Tracking Development', issuer: '', date: 'Mar 2026', issued: 'Issued Mar 2026', category: 'Technical Certifications', visual: 'board', theme: 'blue', description: 'Learning Jira for sprints, releasing features, fixing bugs and tracking development.', skills: ['Jira', 'Sprint planning', 'Issue tracking', 'Release tracking'] },
  { title: 'Business Fundamentals for Entrepreneurs', issuer: 'NPTEL', date: '', issued: 'NPTEL Certification', score: '86%', category: 'Technical Certifications', visual: 'book', theme: 'navy', description: 'NPTEL certification in Business Fundamentals for Entrepreneurs, completed with a score of 86%.', skills: ['Entrepreneurship fundamentals', 'Business basics'] },
  { title: 'Organizational Behaviour', issuer: 'NPTEL', date: '', issued: 'NPTEL Certification', score: '70%', category: 'Technical Certifications', visual: 'book', theme: 'violet', description: 'NPTEL certification in Organizational Behaviour, completed with a score of 70%.', skills: ['Organizational behaviour', 'Workplace understanding'] },
  { title: 'Canva for Beginners', issuer: '', date: '', issued: 'Other Certifications', category: 'Other Achievements', visual: 'palette', theme: 'canva', description: 'Beginner course on designing with Canva.', skills: ['Basic graphic design with Canva', 'Visual presentation'] },
  { title: 'Creating a Free Business Page with Blogger', issuer: 'Coursera Project Network', date: '', issued: 'Guided project completed', category: 'Other Achievements', visual: 'globe', theme: 'blogger', link: 'https://lnkd.in/guMkNEmr', description: 'Successfully completed this Coursera Project Network guided project, learning to create and manage a professional online presence using Blogger.', skills: ['Creating a business page with Blogger', 'Managing an online presence'] },
  { title: "Finance Workshop — DATALORE '25", issuer: 'Department of Artificial Intelligence and Data Science, Rajalakshmi Engineering College', date: '28 April 2025', issued: '28 April 2025', category: 'Other Achievements', visual: 'chart', theme: 'finance', description: "Finance workshop conducted as part of DATALORE '25, a National Level Technical Symposium organised by the Department of Artificial Intelligence and Data Science, Rajalakshmi Engineering College.", skills: ['Finance workshop learning', 'Symposium participation'] },
];

export const achievementFilters = ['All', 'Awards', 'Research', 'Hackathons', 'Technical Certifications', 'Other Achievements'];

export const strengths = ['Communication', 'Presentation', 'Team Coordination', 'Event Management', 'Willingness to Learn', 'Basic Programming & Technical Knowledge', 'Practical Project Experience', 'Power BI & Excel Basics'];


export const exploring = [
  { title: 'Power BI & Data Analytics', text: 'Moving from basic dashboards towards confident data storytelling.', status: 'Currently learning' },
  { title: 'Artificial Intelligence & Machine Learning', text: 'Building basic understanding of core concepts through coursework and projects.', status: 'Currently learning' },
  { title: 'Python & Logical Problem-Solving', text: 'Practising problem-solving and cleaner Python code.', status: 'Practising' },
  { title: 'Professional Communication', text: 'Presentation and workplace communication through internships.', status: 'Practising' },
  { title: 'Industry-Oriented Technical Skills', text: 'Tools and workflows used in real IT teams.', status: 'Exploring' },
];

export const recruiter = {
  summary: 'I am a third-year B.Tech Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College (CGPA 7.91/10). I enjoy exploring technology, working on practical projects and learning new tools. I am also interested in data analytics, presentations, communication and collaborative problem-solving. Open to internship opportunities.',
};

export const faq = [
  { q: 'Who is Saradha?', keys: ['who', 'saradha', 'about', 'introduce'], a: 'Saradha Shanmugam is a third-year B.Tech Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College, Chennai (2024–2028, CGPA 7.91/10). She is a technology enthusiast and data analytics learner who enjoys practical projects, presentations, communication and collaborative problem-solving, and is open to internship opportunities.' },
  { q: 'What are her technical skills?', keys: ['skill', 'technical', 'technology', 'stack', 'know'], a: 'Technical skills she has explored: Python, C, React JS, HTML and CSS, Flask, MongoDB, Power BI and Microsoft Excel basics, Google Colab, Jupyter Notebook and AI tools, with GitHub for publishing project code. She is still learning and does not claim advanced expertise.' },
  { q: 'What projects has she worked on?', keys: ['project', 'built', 'farm2home', 'skillbridge', 'portfolio'], a: 'Farm2Home (local farmer marketplace, team lead), SkillBridge AI (education & workforce platform, team lead) and this React portfolio. See the Projects section for details.' },
  { q: 'What was her internship experience?', keys: ['intern', 'experience', 'work', 'approtech', 'prolync', 'cii'], a: 'Intern at Approtech, Intern at Prolync, and Event Management Intern at the CII Office. See the Experience section.' },
  { q: 'What are her achievements?', keys: ['achieve', 'award', 'certif', 'hackathon', 'nptel', 'paper'], a: 'Best Paper Award at ICIDA 2026, hackathon team shortlisted from 600+ teams, Microsoft Azure AI Fundamentals (AI-900) Cert Prep, Learning Jira, NPTEL certifications (Business Fundamentals for Entrepreneurs 86%, Organizational Behaviour 70%), Canva for Beginners, a Coursera Project Network Blogger guided project, and a DATALORE \'25 Finance Workshop. See Achievements for the full gallery.' },
  { q: 'Where can I download her resume?', keys: ['resume', 'cv', 'download'], a: 'Use the Download Resume button in the hero, navigation, Recruiter Corner or Contact section.' },
  { q: 'How can I contact her?', keys: ['contact', 'email', 'phone', 'reach', 'linkedin', 'github'], a: 'Email deetyasaradhas@gmail.com, call +91 91763 53353, or connect on LinkedIn and GitHub — links are in the Contact section.' },
  { q: 'What is her education?', keys: ['education', 'college', 'degree', 'cgpa', 'study'], a: 'B.Tech in Artificial Intelligence & Machine Learning at Rajalakshmi Engineering College (2024–2028), CGPA 7.91/10. Schooling at St. Vincent Matriculation Higher Secondary School, Chennai.' },
];

// "Beyond the Resume" story section. A chapter uses `image`/`imageAlt`, or
// an optional `images` array (small collage) instead. `links` is optional
// and only lists links that really exist.
export const story = {
  hero: {
    eyebrow: 'Beyond the Resume – My Journey, My Growth',
    title: 'Every Journey Has a Beginning.',
    subtitle: 'Mine is a journey of learning, exploring, creating and growing.',
  },
  chapters: [
    {
      id: 'story-chapter-1', number: '01', title: 'Where It Started',
      intro: 'I am a third-year B.Tech Artificial Intelligence and Machine Learning student at Rajalakshmi Engineering College (2024–2028). This is where my journey into technology began — with curiosity, and a lot still to learn.',
      points: [
        'Studying Artificial Intelligence and Machine Learning as my B.Tech specialisation.',
        'Exploring technology and learning how things work, one concept at a time.',
        'Building my foundations through coursework and practical learning.',
        'Discovering that I enjoy presentations, communication and working with people as much as technology itself.',
      ],
      tags: ['B.Tech AI & ML', 'Rajalakshmi Engineering College', 'Learning & Exploring'],
      image: '/story/chapter-start.webp',
      imageAlt: 'A student beginning her journey into technology and learning',
    },
    {
      id: 'story-chapter-2', number: '02', title: 'Discovering My Interests',
      intro: 'As I learned, certain areas started to hold my attention. I am still exploring them — building basics and understanding what I enjoy, rather than claiming expertise.',
      points: [
        'Python fundamentals — my starting point for programming and problem-solving.',
        'Data Analytics — understanding data and what it can tell us.',
        'Power BI and Excel basics — organising data and making simple dashboards.',
        'Web development — exploring how websites are built and presented.',
        'AI tools in practice — using tools like ChatGPT, Gemini, Perplexity, Claude, Muse and Antigravity as learning assistants.',
      ],
      tags: ['Python Fundamentals', 'Data Analytics', 'Power BI & Excel', 'Web Development', 'AI Tools'],
      image: '/story/chapter-explore.webp',
      imageAlt: 'Exploring different areas of technology, data and web development',
    },
    {
      id: 'story-chapter-3', number: '03', title: 'Learning Through Projects',
      intro: 'Projects are where learning became real for me — working in teams, leading where I could, and turning ideas into something that works.',
      points: [
        'Farm2Home — a local farmer marketplace connecting farmers directly with customers. As team lead, I worked on the Flask backend and database integration, and coordinated the team.',
        'SkillBridge AI — an education and workforce platform that identifies skill gaps and suggests personalised learning paths. I led the team on this academic project.',
        'Campus Volunteer Management System — a campus project experience.',
        'This React portfolio — my personal portfolio website, built and redesigned to present my profile, projects, skills and resume.',
      ],
      tags: ['Team Projects', 'Team Leadership', 'Practical Learning'],
      images: [
        { src: '/projects/farm2home.webp', alt: 'Farmers and fresh produce at a local market connected through a mobile marketplace' },
        { src: '/projects/skillbridge.webp', alt: 'Students following an AI-guided learning pathway towards career goals' },
        { src: '/projects/portfolio.webp', alt: 'Personal portfolio website shown on a laptop and phone' },
      ],
      links: [
        { label: 'View This Portfolio on GitHub', href: 'https://github.com/saradha-s-shanmugam/saradha-portfolio', external: true },
      ],
    },
    {
      id: 'story-chapter-4', number: '04', title: 'Experience Beyond the Classroom',
      intro: 'Internships took my learning into real workplaces, where communication, coordination and teamwork matter as much as technical skills.',
      points: [
        'CII Office — as an Event Management Intern, I supported event coordination and on-the-day arrangements, and practised workplace communication with professionals and guests.',
        'Approtech — working on assigned technical tasks and learning how real projects are planned and completed.',
        'Prolync — collaborating with team members and learning professional communication in a workplace setting.',
        'Along the way, I have been strengthening communication, coordination, presentation and teamwork.',
      ],
      tags: ['Event Management', 'Communication', 'Coordination', 'Presentation', 'Teamwork'],
      image: '/story/chapter-experience.webp',
      imageAlt: 'Learning through internship and workplace experience beyond the classroom',
    },
    {
      id: 'story-chapter-5', number: '05', title: 'Achievements and Recognition',
      intro: 'Milestones that encouraged me to keep going — from research and hackathons to certifications and other learning.',
      points: [
        'Research conference participation at ICIDA 2026, where our paper received the Best Paper Award.',
        'Hackathon participation as part of a team shortlisted from 600+ teams.',
        'Technical certifications and learning: Microsoft Azure AI Fundamentals (AI-900) Cert Prep, Learning Jira, and NPTEL certifications — Business Fundamentals for Entrepreneurs (86%) and Organizational Behaviour (70%).',
        'Other learning: Canva for Beginners, a Coursera Project Network guided project on creating a business page with Blogger, and the DATALORE \'25 Finance Workshop.',
      ],
      tags: ['Best Paper — ICIDA 2026', 'Hackathon Shortlist', 'Certifications', 'Continuous Learning'],
      image: '/story/chapter-achievements.webp',
      imageAlt: 'Achievements and recognition earned through research, hackathons and certifications',
    },
    {
      id: 'story-chapter-6', number: '06', title: "What's Next?",
      intro: "I'm still learning, exploring and building my path.",
      points: [
        'Growing in Data Analytics, from basics towards confident, practical work.',
        'Building practical technology projects and learning by creating.',
        'Developing my communication and professional skills further.',
        'Learning industry-relevant tools and how real teams work.',
        'Finding opportunities to contribute, learn from others and grow.',
      ],
      tags: ['Data Analytics', 'Practical Projects', 'Professional Development', 'Still Learning'],
      image: '/profile.jpg',
      imageAlt: 'Portrait of Saradha Shanmugam',
    },
  ],
  ending: {
    line: "Beyond what I've learned, I'm excited about what I can create next.",
  },
};

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Story', href: '#story' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];
