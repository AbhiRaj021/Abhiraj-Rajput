// All site content lives here. Facts come from the resume and the GitHub repos.
export const CONFIG = {
  name: 'Abhiraj Rajput',
  initial: 'A',
  studio: 'EVOLVEX TECHNOLOGY',
  employer: 'Evolvex Technology',
  github: 'https://github.com/AbhiRaj021',
  linkedin: 'https://www.linkedin.com/in/aiviraj-rajput/',
  email: 'abhirajrajput021@gmail.com',
  resume: '/Abhiraj_Rajput_Resume.pdf',
  location: 'Dubai, UAE',
  updated: 'DEC 2026',
}

const gh = (n) => `https://github.com/AbhiRaj021/${n}`

// color = tile background for the monogram icon
export const projects = [
  { id: 'arady', letter: 'A', color: '#0d6b5c', kind: 'Real estate', cat: 'UAE real estate platform', yr: '2026', hl: true,
    out: ['Bilingual English / Arabic (RTL) platform: ', 'Go API with three Next.js apps', '. Off-plan catalog, unit requests, reservations.'], plats: ['Client work', 'Go', 'Next.js'], note: 'Client work' },
  { id: 'propertyfish', letter: 'P', color: '#1384b8', kind: 'Real estate', cat: 'Multi-tenant property platform', yr: '2025',
    out: ['Buyer, Agent, Owner and Developer workflows with ', 'RBAC and subscriptions', ', plus RERA-based verification.'], plats: ['Client work', 'React', 'MySQL'], note: 'Client work' },
  { id: 'studybuddy', letter: 'S', color: '#7a4cd6', kind: 'AI products', cat: 'AI study platform', yr: '2025',
    out: ['Notes, flashcards, quizzes and Q&A generated with ', 'Gemini 2.0', '. Inngest workflows, Clerk auth.'], plats: ['Open source', 'Next.js', 'Gemini'], code: gh('StudyBuddy-AI') },
  { id: 'jira', letter: 'J', color: '#2b5fd9', kind: 'AI products', cat: 'AI sprint planner', yr: '2026',
    out: ['An ', 'AI-assisted planner', ' for Jira-style work. Live on Vercel, built in TypeScript.'], plats: ['Live Web', 'TypeScript', 'React'], live: 'https://jira-ai-planner.vercel.app', code: gh('Jira-AI-Planner') },
  { id: 'gemini', letter: 'G', color: '#4a6bf0', kind: 'AI products', cat: 'Chat interface', yr: '2025',
    out: ['A ', 'Gemini-style chat UI', ' rebuilt from scratch in TypeScript.'], plats: ['Live Web', 'TypeScript', 'React'], live: 'https://gemini-clone-psi-sage.vercel.app', code: gh('Gemini_Clone') },
  { id: 'foodhub', letter: 'F', color: '#d4561a', kind: 'Marketplaces', cat: 'Restaurant store', yr: '2025',
    out: ['A restaurant storefront: ', 'menu, ordering', ' and a clean checkout-style layout.'], plats: ['Live Web', 'Next.js', 'TypeScript'], live: 'https://food-hub-restaurant-store.vercel.app', code: gh('FoodHub-Restaurant-Store') },
  { id: 'codechat', letter: 'C', color: '#1f2937', kind: 'Collaboration', cat: 'Real-time code editor', yr: '2025',
    out: ['Instruct, evaluate and collaborate in a ', 'live code editor', '. C++, Java, Python, JavaScript.'], plats: ['Live Web', 'Socket.io', 'Node'], live: 'https://code-and-chat-app.vercel.app', code: gh('Code-And-Chat-App') },
  { id: 'layout', letter: 'L', color: '#0f8b8d', kind: 'Tools', cat: 'Canvas editor', yr: '2025',
    out: ['Add, move, resize and rotate ', 'shapes and images', ' on a canvas. Next.js, Redux, Konva.'], plats: ['Live Web', 'Next.js', 'Konva'], live: 'https://mini-image-layout-editor-five.vercel.app', code: gh('Mini-Image-Layout-Editor') },
  { id: 'upride', letter: 'U', color: '#121110', kind: 'Marketplaces', cat: 'Ride booking UI', yr: '2025',
    out: ['A ', 'responsive ride-booking UI', ' built in React and TypeScript.'], plats: ['Live Web', 'React', 'TypeScript'], live: 'https://upride-ui-nine.vercel.app', code: gh('upride-ui') },
  { id: 'sales', letter: 'S', color: '#b8300c', kind: 'Assignments', cat: 'Hiring assignment', yr: '2026',
    out: ['Hiring assignment build for ', 'SalesRobot', ', shipped to Vercel.'], plats: ['Live Web', 'React', 'TypeScript'], live: 'https://sales-robot-assignment.vercel.app', code: gh('SalesRobot-Assignment') },
  { id: 'eternity', letter: 'E', color: '#6b4fbb', kind: 'Assignments', cat: 'Hiring assignment', yr: '2026',
    out: ['Hiring assignment build for ', 'Eternity', ', shipped to Vercel.'], plats: ['Live Web', 'React', 'TypeScript'], live: 'https://eternity-assignment.vercel.app', code: gh('Eternity-Assignment') },
  { id: 'feeble', letter: 'F', color: '#8a6d1d', kind: 'Assignments', cat: 'Hiring assignment', yr: '2025',
    out: ['Hiring assignment build for ', 'Feeble', ', shipped to Vercel.'], plats: ['Live Web', 'React', 'TypeScript'], live: 'https://feeble-assignment.vercel.app', code: gh('Feeble-Assignment') },
  { id: 'auth', letter: 'N', color: '#374151', kind: 'Tools', cat: 'Auth starter', yr: '2025',
    out: ['Sign-in and ', 'auth flows', ' on the Next.js app router.'], plats: ['Open source', 'Next.js', 'TypeScript'], code: gh('Next-Authentication') },
  { id: 'voting', letter: 'V', color: '#e08a00', kind: 'Tools', cat: 'Realtime voting', yr: '2024',
    out: ['Voting app on Vite and React with ', 'Firebase Firestore', ' as the realtime database.'], plats: ['Open source', 'React', 'Firebase'], code: gh('Voting-App') },
]
export const kinds = ['All', 'Real estate', 'AI products', 'Marketplaces', 'Collaboration', 'Tools', 'Assignments']
export const FIRST_ROWS = 6

export const withLogos = [
  ['E', '#ff4a1c', 'Evolvex Technology'],
  ['Q', '#0d6b5c', 'Qcentrio'],
  ['C', '#2b5fd9', 'CareerJetty'],
  ['I', '#7a4cd6', 'InterviewCafe'],
]

const S = (name, ...items) => [name, items]
export const tabs = [
  { id: 'frontend', ic: 'globe', title: 'Frontend apps', sub: 'Interfaces people enjoy using', cap: 'Frontend apps',
    h: ['Fast, clean UIs,', 'built to scale.'], plain: 'Next.js and React interfaces in TypeScript that stay quick as the product grows, with the state, data fetching and animation to match.',
    stack: [S('Frameworks', 'React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)'), S('State & data', 'Redux Toolkit', 'Zustand', 'TanStack Query', 'TanStack Router'), S('Styling', 'Tailwind CSS', 'Shadcn/UI', 'Material UI'), S('Also includes', 'Framer Motion', 'Three.js', 'Lazy loading', 'Component architecture', 'Reusable UI')],
    proof: [['Arady', '#0d6b5c', 'Three apps on <strong>Next.js 16 and React 19</strong>: customer app, developer portal, admin panel.', ['Next.js', 'TanStack Query']], ['CareerJetty', '#2b5fd9', 'Recruiter and applicant portals plus an <strong>IDE-like coding playground</strong>.', ['Redux Toolkit', 'MUI']], ['InterviewCafe', '#7a4cd6', '<strong>Type-safe routing</strong> and Redux state across DSA and web-dev learning sheets.', ['TanStack Router']]] },
  { id: 'responsive', ic: 'phone', title: 'Responsive & bilingual', sub: 'Phones, tablets, English and Arabic', cap: 'Responsive & bilingual',
    h: ['Looks right', 'on every screen.'], plain: 'Layouts that work on a phone first, and bilingual interfaces that flip properly for right-to-left languages such as Arabic.',
    stack: [S('Layout', 'Responsive design', 'Mobile-ready views', 'Tailwind CSS', 'Material UI'), S('Languages', 'English', 'Arabic (RTL)'), S('Polish', 'Framer Motion', 'Photo lightbox', 'Accessible forms')],
    proof: [['Arady', '#0d6b5c', 'A <strong>bilingual English / Arabic</strong> platform with RTL layouts across all three apps.', ['RTL', 'Next.js']], ['Developer Portal', '#121110', 'Mobile-ready <strong>Team and Company views</strong> for off-plan developers.', ['Responsive']]] },
  { id: 'backend', ic: 'db', title: 'APIs & databases', sub: 'Where your users and data live', cap: 'APIs & databases',
    h: ['APIs and data', 'that hold up.'], plain: 'REST APIs in Node and Go with proper schemas, migrations, caching and tests, so the product stays fast and correct as usage grows.',
    stack: [S('Server', 'Node.js', 'Express.js', 'Go (Gin)', 'REST APIs', 'WebSockets', 'Microservices'), S('Databases', 'PostgreSQL', 'MySQL', 'MongoDB', 'Firebase'), S('Performance', 'Redis caching', 'Query optimisation', 'Rate limiting'), S('Also includes', 'goose migrations', 'Drizzle ORM', 'Neon Postgres', 'Unit tests', 'Integration tests')],
    proof: [['Qcentrio EHR / PMS', '#0d6b5c', 'Redis caching cut <strong>database load by 70%</strong> and lifted performance by 40%.', ['Redis', 'Node']], ['Arady API', '#1384b8', 'A <strong>Go (Gin) monorepo</strong> with PostgreSQL schema, migrations and tests.', ['Go', 'PostgreSQL']], ['PropertyFish', '#d4561a', 'A <strong>multi-tenant</strong> real estate backend with seller-activity tracking.', ['MySQL', 'Express']]] },
  { id: 'ai', ic: 'spark', title: 'AI features', sub: 'Study tools, planners, chat', cap: 'AI features',
    h: ['AI that does', 'real work.'], plain: 'Language-model features wired into real products, with background workflows so generation is reliable instead of a one-off demo.',
    stack: [S('Models', 'Gemini 2.0', 'LLM APIs'), S('Workflows', 'Inngest', 'Background jobs', 'Chat interfaces'), S('Around it', 'Clerk auth', 'Drizzle ORM', 'Neon Postgres', 'Vercel serverless')],
    proof: [['StudyBuddy AI', '#7a4cd6', 'Notes, flashcards, quizzes and Q&A <strong>generated with Gemini 2.0</strong> through Inngest workflows.', ['Gemini', 'Inngest']], ['Jira AI Planner', '#2b5fd9', 'An <strong>AI-assisted planner</strong> for Jira-style work, live on Vercel.', ['TypeScript']], ['Gemini Clone', '#4a6bf0', 'A <strong>conversational UI</strong> rebuilt from scratch.', ['React']]] },
  { id: 'auth', ic: 'card', title: 'Auth & access', sub: 'Logins, roles, subscriptions', cap: 'Auth & access',
    h: ['The right people', 'see the right things.'], plain: 'Secure sign-in and role-based access for products with several kinds of users, plus the subscription and reservation flows around them.',
    stack: [S('Auth', 'JWT', 'Clerk', 'Role-based access (RBAC)', 'API security'), S('Flows', 'Subscriptions', 'Deposit hold and refund', 'Reservation settlement'), S('Safety', 'Rate limiting', 'Lock-based request caps', 'Payment-failure handling')],
    proof: [['Qcentrio', '#0d6b5c', '<strong>RBAC with JWT</strong> across Admin, Super Admin, Corporate and User modules.', ['RBAC', 'JWT']], ['PropertyFish', '#d4561a', 'Four user types with <strong>subscriptions</strong> and RERA-based verification.', ['Multi-tenant']], ['Arady', '#1384b8', '<strong>5 requests per buyer per project per day</strong>, enforced with lock-based caps.', ['Go']]] },
  { id: 'realtime', ic: 'pin', title: 'Realtime & notifications', sub: 'Live updates, email, WhatsApp', cap: 'Realtime & notifications',
    h: ['Users hear about it', 'when it happens.'], plain: 'WebSocket updates and a notification layer that reaches people by email, WhatsApp and in-app, with retries so nothing gets dropped.',
    stack: [S('Realtime', 'WebSockets', 'Socket.io', 'Live scheduling'), S('Channels', 'Email (SMTP / Resend)', 'WhatsApp via Twilio', 'In-app inbox'), S('Reliability', 'Background workers', 'Scheduled reminders', 'Retries')],
    proof: [['Arady notifications', '#1384b8', 'Email, <strong>WhatsApp via Twilio</strong> and an in-app inbox, with a worker for scheduled deal reminders.', ['Twilio', 'Go']], ['Qcentrio', '#0d6b5c', '<strong>WebSocket</strong> notifications for live appointment and scheduling workflows.', ['WebSockets']], ['Code & Chat App', '#1f2937', 'A <strong>live code editor</strong> where participants collaborate in real time.', ['Socket.io']]] },
  { id: 'launch', ic: 'rocket', title: 'DevOps & launch', sub: 'From repo to live URL', cap: 'DevOps & launch',
    h: ['Live on', 'every push.'], plain: 'Containers, pipelines and hosting so releases are boring: push to GitHub, get a build, see it on a real URL.',
    stack: [S('Delivery', 'Docker', 'GitHub Actions', 'CI/CD pipelines', 'Nginx'), S('Hosting', 'Vercel', 'DigitalOcean'), S('Tools', 'Git', 'GitHub', 'Postman', 'VS Code')],
    proof: [['Qcentrio', '#0d6b5c', 'Services <strong>containerised with Docker</strong> and shipped through GitHub Actions.', ['Docker', 'CI/CD']], ['StudyBuddy AI', '#7a4cd6', 'A clean <strong>serverless setup on Vercel</strong>.', ['Vercel']], ['This portfolio', '#ff4a1c', 'A React and Vite site, <strong>deployed from GitHub</strong> to Vercel.', ['Vite', 'Vercel']]] },
  { id: 'quality', ic: 'wrench', title: 'Performance & testing', sub: 'Fast, correct, maintainable', cap: 'Performance & testing',
    h: ['Fast today,', 'maintainable tomorrow.'], plain: 'Profiling, caching and tests so the product stays quick and changes do not break it, with component and service structure built for reuse.',
    stack: [S('Performance', 'Redis caching', 'Lazy loading', 'Query tuning', 'Core rendering paths'), S('Testing', 'Go unit tests', 'Database integration tests'), S('Practice', 'Agile teams', 'Code review', 'Maintainable architecture')],
    proof: [['Qcentrio', '#0d6b5c', 'Backend and query tuning that improved <strong>scalability and API response times</strong>.', ['Redis', 'SQL']], ['Arady', '#1384b8', 'Rate limiting <strong>covered by Go unit and database integration tests</strong>.', ['Go']], ['CareerJetty', '#2b5fd9', '<strong>Lazy loading</strong> and tighter component structure for rendering speed.', ['Next.js']]] },
]

export const svc = [
  { who: 'For founders', title: 'Launch your web app', p: 'Your idea, designed, built and live on a real URL with a database behind it.', items: ['Product plan up front', 'Weekly builds you can open', 'Login, roles, database', 'Domain and hosting set up', 'Fixes after launch'], price: '~3–6 weeks', unit: 'scoped after a call' },
  { who: 'For businesses', title: 'Add AI that does real work', p: 'Chat interfaces, planners and smart tools wired into your product.', items: ['Gemini and other LLM APIs', 'Background workflows', 'Inside your existing app', 'Auth and usage limits', 'You keep the code and keys'], price: '~2–3 weeks', unit: 'per feature', feat: true },
  { who: 'For platforms', title: 'Portals and admin panels', p: 'Role-based dashboards where your team and your customers manage everything.', items: ['Role-based access (RBAC)', 'Customer, partner and admin views', 'Email and WhatsApp notifications', 'Mobile-ready layouts', 'English and Arabic (RTL)'], price: '~3–6 weeks', unit: 'scoped after a call' },
  { who: 'For growth', title: 'APIs and data backends', p: 'A backend that stays fast: clean APIs, a sound schema, caching and tests.', items: ['REST APIs in Node or Go', 'PostgreSQL, MySQL or MongoDB', 'Redis caching', 'Rate limiting and security', 'Docker and CI/CD'], price: '~2–4 weeks', unit: 'per service', feat: true },
  { who: 'For everyone online', title: 'Websites and landing pages', p: 'A fast, clean site that loads in a blink and looks right on a phone.', items: ['Landing pages and portfolios', 'Domain and DNS', 'SEO basics and analytics', 'Contact forms that work', 'Deploys on every push'], price: '~1–2 weeks', unit: 'fixed price' },
  { who: 'For teams', title: 'Rescue a stuck front end', p: 'Half-built, slow or buggy? I get it over the line.', items: ['Audit and fix list in 3 days', 'Performance fixes', 'Responsive cleanup', 'Tests where they matter', 'Handover notes for your team'], price: '~1–3 weeks', unit: 'after the audit', feat: true },
]

export const journey = [
  ['2018', 'Diploma, Electronics', 'Started in electronics and telecommunication at Narula Institute of Technology (CGPA 8.4).'],
  ['2021', 'B.Tech, Computer Science', 'Moved into software at Shri Ramswaroop Memorial University (CGPA 7.8).'],
  ['2024', 'InterviewCafe', 'Frontend Developer, Hyderabad. Learning sheets from 1D and 2D APIs, Redux and TanStack Router.'],
  ['2024–25', 'CareerJetty', 'Frontend Developer, Noida. Recruiter and applicant portals and an IDE-like playground.'],
  ['2025–26', 'Qcentrio', 'Software Developer, Hyderabad. Multi-tenant EHR and PMS platforms. Redis cut DB load 70%.'],
  ['2026', 'Evolvex Technology', 'Software Developer, Dubai. Full-stack on Arady: Go API and three Next.js apps.'],
]

export const steps = [
  ['check', 'Quick reply', 'I answer by email with the next step, usually within 24 hours.'],
  ['doc', 'Three quick questions', 'Your idea, timeline and budget, so I come prepared.'],
  ['bell', 'A short video call', '20 minutes to agree scope and what to build first.'],
  ['star', 'Your plan in 48 hours', 'After the call: what to build first, how long, what it costs.'],
]

export const explore = {
  long: [
    { name: 'FoodHub', desc: 'Restaurant storefront', url: 'https://food-hub-restaurant-store.vercel.app', g: ['#d4561a', '#f6a35a'] },
    { name: 'Mini Image Layout Editor', desc: 'Canvas editor, Next.js + Konva', url: 'https://mini-image-layout-editor-five.vercel.app', g: ['#0f8b8d', '#7fd1c4'] },
    { name: 'Upride UI', desc: 'Ride-booking interface', url: 'https://upride-ui-nine.vercel.app', g: ['#121110', '#5a5348'] },
  ],
  short: [
    { name: 'Code & Chat App', url: 'https://code-and-chat-app.vercel.app', g: ['#1f2937', '#4b5563'] },
    { name: 'Gemini Clone', url: 'https://gemini-clone-psi-sage.vercel.app', g: ['#4a6bf0', '#9db0ff'] },
    { name: 'Jira AI Planner', url: 'https://jira-ai-planner.vercel.app', g: ['#2b5fd9', '#86a6ff'] },
  ],
}
