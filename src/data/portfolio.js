// All portfolio content lives in this one file.
// To update the website, edit the text here - the components read from it.

export const profile = {
  name: 'Saradha Shanmugam',
  photo: '/profile.jpg',
  role: 'B.Tech Student | Artificial Intelligence & Machine Learning',
  headline:
    'AI & ML enthusiast, 3rd year student, open to internship opportunities.',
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
    'I am adaptable, organised and eager to learn - always ready to take on new challenges and grow with every opportunity.',
  ],
};

export const education = [
  {
    title: 'B.Tech - Artificial Intelligence & Machine Learning',
    place: 'Rajalakshmi Engineering College',
    period: '2024 - 2028',
    detail: 'CGPA: 7.91 / 10',
  },
  {
    title: 'Higher Secondary & Secondary Education',
    place: 'St. Vincent Matriculation Higher Secondary School, Chennai',
    period: 'Schooling',
    detail: 'Class XII: 72.83%  -  Class X: 73.8%',
  },
];

export const experience = [
  {
    title: 'Intern',
    place: 'Approtech',
    points: [
      'Working on assigned technical tasks and learning how real projects are planned and completed.',
      'Building practical skills by applying classroom concepts to industry work.',
      'Improving problem-solving and attention to detail through guided tasks and feedback.',
    ],
  },
  {
    title: 'Intern',
    place: 'Prolync',
    points: [
      'Collaborating with team members and learning professional communication in a workplace setting.',
      'Understanding how requirements are discussed, documented and followed up in a professional team.',
      'Strengthening presentation, coordination and time-management skills through daily internship activities.',
    ],
  },
  {
    title: 'Event Management Intern',
    place: 'CII Office',
    points: [
      'Supported event coordination and on-the-day arrangements.',
      'Practised workplace communication with professionals and guests.',
      'Gained professional office exposure and learned how a corporate office works.',
    ],
  },
];

export const projects = [
  {
    title: 'Farm2Home - Local Farmer Marketplace',
    tag: 'Team Lead',
    tech: ['Python', 'Flask', 'MongoDB', 'HTML', 'CSS'],
    description:
      'A marketplace that connects local farmers directly with customers. As team lead, I worked on the Flask backend and database integration, and coordinated the team through the project.',
  },
  {
    title: 'SkillBridge AI - Education & Workforce Platform',
    tag: 'Team Lead',
    tech: ['AI / ML', 'Python', 'Web Technologies'],
    description:
      'An education and workforce platform that identifies skill gaps and suggests personalised learning paths, so learners know exactly what to study next. I led the team on this academic project.',
  },
  {
    title: 'This React Portfolio',
    tag: 'Personal Project',
    tech: ['React JS', 'Vite', 'Liquid Glass UI'],
    description:
      'My personal portfolio website, built with React JS during my internship task. Designed in a light pink-purple liquid glass and spatial UI style with gentle animations.',
  },
];

export const skillGroups = [
  {
    title: 'Programming',
    skills: ['Python', 'C', 'React JS', 'HTML', 'CSS'],
  },
  {
    title: 'Data & Office',
    skills: ['Power BI (Basic)', 'Microsoft Excel (Basic)'],
  },
  {
    title: 'Database',
    skills: ['MongoDB'],
  },
  {
    title: 'Developer Tools',
    skills: ['GitHub', 'Google Colab', 'Jupyter Notebook'],
  },
  {
    title: 'AI Tools I Use',
    skills: ['ChatGPT', 'Gemini', 'Perplexity', 'Claude', 'Muse', 'Antigravity'],
  },
];

export const certifications = [
  {
    title: 'Best Paper Award - ICIDA 2026',
    issuer: 'Eminent College of Management and Technology (ICIDA 2026)',
    issued: 'Issued Dec 2026',
    kind: 'Award',
  },
  {
    title: 'Microsoft Azure AI Fundamentals (AI-900) Cert Prep',
    issuer: 'Microsoft Press',
    issued: 'Issued Mar 2026',
    kind: 'Certification',
  },
  {
    title:
      'Learning Jira: Leveraging Sprints, Releasing Features, Fixing Bugs, and Tracking Development',
    issuer: '',
    issued: 'Issued Mar 2026',
    kind: 'Certification',
  },
  {
    title: 'Hackathon Participation',
    issuer: 'Team shortlisted from 600+ teams',
    issued: 'Achievement',
    kind: 'Achievement',
  },
  {
    title: 'Business Fundamentals for Entrepreneurs',
    issuer: 'NPTEL',
    issued: 'NPTEL Certification',
    score: '86%',
    kind: 'Certification',
  },
  {
    title: 'Organizational Behaviour',
    issuer: 'NPTEL',
    issued: 'NPTEL Certification',
    score: '70%',
    kind: 'Certification',
  },
];

export const strengths = [
  'Communication',
  'Presentation',
  'Team Leadership',
  'Teamwork',
  'Coordination',
  'Willingness to Learn',
  'Problem-Solving',
];

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];
