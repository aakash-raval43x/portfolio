export const profile = {
  name: 'Raval Aakash',
  shortName: 'Aakash',
  title: 'AI Engineer',
  roles: ['Raval Aakash', 'AI Engineer', 'MERN Stack Developer', 'Web Developer'],
  email: 'aakashraval677@gmail.com',
  phone: '+91 7862099190',
  location: 'Nadiad, Gujarat, India',
  address: '118, Rajendranagar, Vaniyavad, Nadiad - 387001, Gujarat, India',
  nationality: 'Indian',
  dob: '4th May 2006',
  hobbies: ['Reading books'],
  summary:
    'Computer Engineering diploma graduate building modern web apps with the MERN stack and AI. Focused on clean UI, solid fundamentals, and shipping real projects.',
  about:
    "I've completed my Diploma in Computer Engineering from B & B Institute of Technology, and I build full-stack web applications with React, Node.js, and modern tooling. I enjoy turning ideas into working products — from UI polish to backend APIs.",
  github: 'https://github.com/aakash-raval43x',
  githubHandle: 'aakash-raval43x',
  linkedin: 'https://www.linkedin.com/in/raval-aakash-9b3a252ba/',
  linkedinHandle: 'Raval Aakash',
}

export const skillCategories = [
  {
    category: 'Frontend',
    skills: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    category: 'Backend',
    skills: ['Node.js', 'Express.js', 'PHP', 'MySQL', 'Python'],
  },
  {
    category: 'AI',
    skills: ['Claude', 'Prompt & Context Engineering', 'RAG', 'Agents', 'LLM Integration', 'MCP Server'],
  },
  {
    category: 'Tools & Version Control',
    skills: ['Git', 'GitHub', 'Docker'],
  },
]

export const languages = ['English', 'Hindi', 'Gujarati']

export const education = [
  {
    degree: 'Diploma in Computer Engineering',
    school: 'B & B Institute of Technology',
    year: '2026',
    detail: 'CGPA 7.99',
    status: 'Completed',
  },
  {
    degree: '12th Grade',
    school: 'S.P.V.M Highschool',
    year: '2023',
    detail: '79.57%',
    status: 'Completed',
    result: {
      label: 'Statement of Marks — GSEB, March 2023',
      file: '/documents/12th_marksheet.pdf',
    },
  },
  {
    degree: '10th Grade',
    school: 'S.P.V.M Highschool',
    year: '2021',
    detail: '79.83%',
    status: 'Completed',
    result: {
      label: 'Statement of Marks — GSEB, May 2021',
      file: '/documents/10th_marksheet.pdf',
    },
  },
]

export const internships = [
  {
    company: 'Alian Software',
    role: 'AI Engineer Intern',
    duration: '5 months',
    period: 'August 3, 2026 – January 3, 2027',
    summary:
      'Built live AI features inside AlianHub, the company’s project management platform — an in-app AI assistant and an MCP integration.',
    workRoute: '/alianhub-work',
    workLabel: 'View my AlianHub work',
  },
  {
    company: 'InnoBrain Technology',
    role: 'Full-Stack Developer Intern',
    duration: '6 weeks',
    period: 'May 27, 2025 – July 7, 2025',
    summary:
      'Learned full-stack web development and shipped a live real-time chat application — React front end, Express/Node API, MySQL and Socket.IO.',
    workRoute: '/innobrain-work',
    workLabel: 'View my InnoBrain work',
  },
  {
    company: 'Webial Technology Pvt. Ltd.',
    duration: '2 weeks',
    period: 'June 27, 2024 – July 10, 2024',
  },

]

export const projects = [
  {
    title: 'AlianHub — Project Management System',
    description:
      'Alian Software’s project management platform — projects, sprints, tasks, time logs and docs. I built its AI layer: the in-app Ask AI assistant, and an MCP integration that exposes AlianHub as tools external AI assistants can use.',
    stack: ['React', 'Node.js', 'LLM Integration', 'AI Agents', 'MCP Server'],
    link: 'https://demo.alianhub.com/#/6af945ee6fe030b82a87d882/ai/ask',
    workRoute: '/alianhub-work',
    workLabel: 'See my work on it',
  },
  {
    title: 'Chat Application',
    description:
      'Real-time one-to-one messaging built during my InnoBrain internship — React front end, Node.js/Express API, Socket.IO for instant delivery and typing indicators, JWT auth, and MySQL for persistent conversations.',
    stack: ['React', 'Node.js', 'Express', 'Socket.IO', 'MySQL'],
    link: 'https://chatapp-frontend-steel-eight.vercel.app/',
    repo: 'https://github.com/aakash-raval43x/chatapp-backend',
    workRoute: '/innobrain-work',
    workLabel: 'See my work on it',
  },
  {
    title: 'Developer Portfolio',
    description:
      'A sleek, responsive personal portfolio featuring custom CSS keyframe animations, smooth scroll interactions, and modular React components.',
    stack: ['React', 'CSS3', 'JavaScript'],
    link: '#', // Replace with your portfolio live URL when deployed
  },
]
