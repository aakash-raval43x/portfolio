/**
 * Internship work write-up for the InnoBrain Technology internship, written for
 * recruiters and HR readers: plain language first, technical detail second.
 *
 * Detail is drawn from the chat application's backend repository:
 * https://github.com/aakash-raval43x/chatapp-backend
 */

const LIVE_APP = 'https://chatapp-frontend-steel-eight.vercel.app/'
const BACKEND_REPO = 'https://github.com/aakash-raval43x/chatapp-backend'

export const innobrainWork = {
  route: '/innobrain-work',
  pageLabel: 'InnoBrain work',
  company: 'InnoBrain Technology',
  product: 'Chat Application',
  role: 'Full-Stack Developer Intern',
  duration: '6 weeks',
  period: 'May 27, 2025 – July 7, 2025',
  location: 'Gujarat, India',
  tagline:
    'Where I learned full-stack web development end to end — and shipped a real-time chat application that is still live.',

  summary:
    'My internship at InnoBrain Technology was my introduction to full-stack web development. I learned the MERN stack — how a React front end, an Express/Node API and a database fit together — and then put it to work by building a real-time chat application from scratch, front end, API and database.',
  context:
    'The app is not a tutorial clone. Users register with a profile photo, log in securely, search for other users, and exchange messages that arrive instantly, with typing indicators and online presence. It is deployed and running: the API on Render, the front end on Vercel.',

  highlights: [
    { label: 'Duration', value: '6 weeks' },
    { label: 'Role', value: 'Full-Stack Developer Intern' },
    { label: 'Built', value: '1 live app' },
    { label: 'Deployed on', value: 'Render + Vercel' },
  ],

  workSection: {
    title: 'Project work',
    subtitle: 'One app, built end to end — the live site and the source are both open below.',
  },

  liveWork: [
    {
      title: 'Real-time chat application',
      status: 'Live',
      links: [
        { href: LIVE_APP, label: 'Open the live app' },
        { href: BACKEND_REPO, label: 'Backend source', icon: 'github' },
      ],
      plain:
        'A one-to-one messaging app. You sign up with a username, mobile number, email and a profile picture, log in, find another user by search, and chat with them — messages land instantly, you can see when the other person is typing, and your conversation is still there next time you log in.',
      work: [
        'Built the React front end: sign-up and login screens, user search, the chat window, and live message updates as they arrive.',
        'Wrote the Express/Node REST API behind it — register, login, logout, deactivate, user list, user search and profile update endpoints.',
        'Added real-time messaging with Socket.IO: a socket registry that maps each signed-in user to their connection, plus typing, stop-typing and delivery events.',
        'Stored users and messages in MySQL with a schema the server creates on startup, foreign keys that clean up a deleted user’s messages, and parameterised queries throughout.',
        'Handled profile image uploads with Multer — image types only, a 2 MB cap, renamed files, served back as static assets.',
        'Deployed the whole thing: API on Render with a health-check route, front end on Vercel, with CORS and environment variables wired up so the two talk to each other in production.',
      ],
      stack: [
        'React.js',
        'Node.js',
        'Express.js',
        'MySQL',
        'Socket.IO',
        'JWT',
        'bcrypt',
        'Multer',
      ],
    },
  ],

  skills: [
    {
      category: 'Frontend',
      summary: 'The part the user actually touches.',
      items: [
        'React.js',
        'Component state',
        'Consuming REST APIs',
        'Real-time UI updates',
        'Auth flow in the UI',
        'Responsive layout',
      ],
    },
    {
      category: 'Backend & real-time',
      summary: 'The API and the live connection behind the chat.',
      items: [
        'Node.js',
        'Express.js',
        'REST API design',
        'Socket.IO',
        'JWT authentication',
        'Password hashing (bcrypt)',
        'File uploads (Multer)',
        'CORS',
      ],
    },
    {
      category: 'Database',
      summary: 'Where the users and the conversations live.',
      items: [
        'MySQL',
        'MongoDB basics',
        'Schema design',
        'Foreign keys & cascade deletes',
        'Parameterised queries',
        'Connection pooling',
      ],
    },
    {
      category: 'Delivery & tools',
      summary: 'Getting it off my machine and onto the internet.',
      items: [
        'Git & GitHub',
        'Environment variables',
        'Deployment (Render, Vercel)',
        'API testing',
        'Debugging',
      ],
    },
  ],

  learnings: [
    {
      title: 'The MERN stack, end to end',
      detail:
        'This is where full-stack clicked for me: how a React front end, an Express/Node API and a database are three separate pieces that have to agree on one contract — and how to build all three myself.',
    },
    {
      title: 'Real time is a different problem',
      detail:
        'A REST endpoint answers once and ends. A socket stays open. Keeping track of who is connected, and cleaning up when they disconnect, taught me to think about state that lives between requests.',
    },
    {
      title: 'Auth is not a feature you improvise',
      detail:
        'Hashing passwords with bcrypt instead of storing them, signing JWTs with an expiry, and validating every input before it reaches the database — security is a habit, not a step at the end.',
    },
    {
      title: 'Shipping is part of building',
      detail:
        'Getting the app online meant environment variables, CORS between two different domains, and a health check so the host knows the API is alive. Code that only runs locally is not finished.',
    },
  ],

  closing:
    'The app is live and the backend source is public — both are linked above. I’m happy to walk through the API design, the Socket.IO event flow, or the database schema.',
}

export default innobrainWork
