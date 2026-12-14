// All copy and links live here so they are easy to edit.

export const site = {
  name: 'Nandagopal R.',
  nickname: 'Nandhu',
  wordmark: 'NANDAGOPAL',
  title: 'Python / Django Developer',
  location: 'Kerala, India',
  email: 'nandhunandagopalr@gmail.com',
  github: 'https://github.com/Nandhu11747',
  // TODO: replace with your own LinkedIn profile URL (e.g. https://www.linkedin.com/in/your-handle)
  linkedin: 'https://www.linkedin.com/in/nandagopal-r-ab0537260/',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export const aboutBlocks = [
  {
    no: '01',
    title: 'Who I am',
    text: 'A Computer Science graduate interested in software development and creating useful digital products.',
  },
  {
    no: '02',
    title: 'My journey',
    text: 'My journey from learning programming fundamentals to developing backend applications using Python, Django, and PostgreSQL, while exploring React.',
  },
  {
    no: '03',
    title: 'My approach',
    text: 'I believe in continuous learning, writing clean code, solving problems, and building practical applications.',
  },
];

export const skillGroups = [
  {
    key: 'backend',
    label: 'Backend',
    note: 'Where most of my time goes',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'Django', icon: 'django' },
      { name: 'Django REST Framework', icon: 'drf' },
    ],
  },
  {
    key: 'frontend',
    label: 'Frontend',
    note: 'Growing every week',
    items: [
      { name: 'HTML', icon: 'html' },
      { name: 'CSS', icon: 'css' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'React', icon: 'react' },
      { name: 'Bootstrap', icon: 'bootstrap' },
    ],
  },
  {
    key: 'database',
    label: 'Database',
    note: 'Structured data',
    items: [
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'SQLite', icon: 'sqlite' },
    ],
  },
  {
    key: 'tools',
    label: 'Tools',
    note: 'Everyday workflow',
    items: [
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Docker', icon: 'docker' },
    ],
  },
];

export const projects = [
  {
    no: '01',
    slug: 'foundit',
    name: 'FoundIt',
    kind: 'Lost & Found Management System',
    description:
      'A web application designed to simplify lost and found reporting, with intelligent matching concepts and an evidence verification workflow.',
    tech: ['Python', 'Django', 'PostgreSQL', 'HTML', 'CSS', 'JavaScript'],
    primary: { label: 'View Project', href: 'https://github.com/Nandhu11747/FoundIt' },
    secondary: { label: 'GitHub', href: 'https://github.com/Nandhu11747/FoundIt' },
    tone: 'burgundy',
  },
  {
    no: '02',
    slug: 'tasks',
    name: 'Task Management Application',
    kind: 'Django web application',
    description:
      'A Django-based task management application featuring authentication, task assignment, CRUD operations, and role-based permissions.',
    tech: ['Python', 'Django'],
    primary: { label: 'View Profile', href: 'https://github.com/Nandhu11747' },
    secondary: { label: 'GitHub', href: 'https://github.com/Nandhu11747' },
    tone: 'terracotta',
  },
  {
    no: '03',
    slug: 'frontend',
    name: 'Frontend Development',
    kind: 'Learning portfolio',
    description:
      'A learning section for React and frontend development experiments, growing as I explore modern interfaces and component-driven design.',
    tech: ['React', 'JavaScript', 'CSS'],
    primary: { label: 'View Profile', href: 'https://github.com/Nandhu11747' },
    secondary: { label: 'GitHub', href: 'https://github.com/Nandhu11747' },
    tone: 'yellow',
  },
];

export const journey = [
  { year: '2025', title: 'Completed BSc Computer Science', text: 'Finished my degree and set my sights on building real software.' },
  { year: '2025', title: 'Started full-stack development', text: 'Began learning full-stack development, starting with Python.' },
  { year: '2025–26', title: 'Explored backend development', text: 'Worked with Django and PostgreSQL to understand how web applications are built from the ground up.' },
  { year: '2026', title: 'Built FoundIt', text: 'Developed FoundIt while continuing to explore React and modern frontend development.' },
];
