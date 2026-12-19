// Edit this file to change the site's content.
export const CONFIG = {
  name: 'Abhiraj Rajput',
  brand: 'Evolvex Technology',
  github: 'https://github.com/AbhiRaj021',
  linkedin: 'https://www.linkedin.com/in/aiviraj-rajput/', // TODO: add LinkedIn URL
  email: 'abhirajrajput021@gmail.com', // TODO: add public contact email (form falls back to GitHub if empty)
  resume: '/Abhiraj_Rajput_Resume.pdf', // TODO: drop a PDF in /public and set e.g. '/Abhiraj_Rajput_Resume.pdf'
  location: 'Dubai, UAE',
  updated: 'DEC 2026',
}

const gh = (n) => `https://github.com/AbhiRaj021/${n}`

export const projects = [
  { id: 'arady', cat: 'Real estate', year: '2026', name: 'Arady', tag: 'UAE real estate platform', desc: 'Bilingual (English / Arabic, RTL) platform: a Go REST API with Customer App, Developer Portal and Admin Panel. Off-plan catalog, unit requests, reservations and notifications.', stack: ['Go', 'Next.js', 'PostgreSQL', 'Redis'], featured: true, note: 'Client work, private repo' },
  { id: 'propertyfish', cat: 'Real estate', year: '2025', name: 'PropertyFish', tag: 'Multi-tenant property platform', desc: 'Buyer, Agent, Owner and Developer workflows with RBAC, subscriptions, RERA-based verification and seller activity tracking.', stack: ['React', 'TypeScript', 'Node', 'MySQL'], featured: true, note: 'Client work' },
  { id: 'studybuddy', cat: 'AI products', year: '2025', name: 'StudyBuddy AI', tag: 'AI study platform', desc: 'Notes, flashcards, quizzes and Q&A generated with Gemini 2.0, with Inngest workflows, Clerk auth and Neon Postgres via Drizzle.', stack: ['Next.js', 'Gemini', 'Clerk', 'Inngest'], code: gh('StudyBuddy-AI'), featured: true },
  { id: 'jira', cat: 'AI products', year: '2026', name: 'Jira AI Planner', tag: 'AI sprint planning', desc: 'An AI-assisted planner for Jira-style work. Live on Vercel, built in TypeScript.', stack: ['TypeScript', 'React', 'AI'], live: 'https://jira-ai-planner.vercel.app', code: gh('Jira-AI-Planner') },
  { id: 'gemini', cat: 'AI products', year: '2025', name: 'Gemini Clone', tag: 'Chat interface', desc: 'A Gemini-style conversational interface, rebuilt from scratch in TypeScript.', stack: ['TypeScript', 'React', 'Gemini'], live: 'https://gemini-clone-psi-sage.vercel.app', code: gh('Gemini_Clone') },
  { id: 'foodhub', cat: 'Marketplaces', year: '2025', name: 'FoodHub', tag: 'Restaurant store', desc: 'A restaurant store front end: menu, ordering and a clean checkout-style layout.', stack: ['TypeScript', 'Next.js'], live: 'https://food-hub-restaurant-store.vercel.app', code: gh('FoodHub-Restaurant-Store') },
  { id: 'codechat', cat: 'Collaboration', year: '2025', name: 'Code & Chat App', tag: 'Real-time code editor', desc: 'Participants instruct, evaluate and collaborate in a live code editor. Supports C++, Java, Python and JavaScript.', stack: ['JavaScript', 'Socket.io', 'Node'], live: 'https://code-and-chat-app.vercel.app', code: gh('Code-And-Chat-App') },
  { id: 'layout', cat: 'Tools', year: '2025', name: 'Mini Image Layout Editor', tag: 'Canvas editor', desc: 'Add, move, resize and rotate shapes and images on a canvas. Next.js, Redux and Konva.js, with work saved to local storage.', stack: ['Next.js', 'Redux', 'Konva'], live: 'https://mini-image-layout-editor-five.vercel.app', code: gh('Mini-Image-Layout-Editor') },
  { id: 'upride', cat: 'Marketplaces', year: '2025', name: 'Upride UI', tag: 'Ride booking UI', desc: 'A responsive ride-booking UI.', stack: ['TypeScript', 'React'], live: 'https://upride-ui-nine.vercel.app', code: gh('upride-ui') },
  { id: 'sales', cat: 'Assignments', year: '2026', name: 'SalesRobot Assignment', tag: 'Hiring task', desc: 'Hiring assignment build for SalesRobot.', stack: ['TypeScript', 'React'], live: 'https://sales-robot-assignment.vercel.app', code: gh('SalesRobot-Assignment') },
  { id: 'eternity', cat: 'Assignments', year: '2026', name: 'Eternity Assignment', tag: 'Hiring task', desc: 'Hiring assignment build for Eternity.', stack: ['TypeScript', 'React'], live: 'https://eternity-assignment.vercel.app', code: gh('Eternity-Assignment') },
  { id: 'feeble', cat: 'Assignments', year: '2025', name: 'Feeble Assignment', tag: 'Hiring task', desc: 'Hiring assignment build for Feeble.', stack: ['TypeScript', 'React'], live: 'https://feeble-assignment.vercel.app', code: gh('Feeble-Assignment') },
  { id: 'auth', cat: 'Tools', year: '2025', name: 'Next Authentication', tag: 'Auth starter', desc: 'Sign-in and auth flows on the Next.js app router.', stack: ['TypeScript', 'Next.js'], code: gh('Next-Authentication') },
  { id: 'voting', cat: 'Tools', year: '2024', name: 'Voting App', tag: 'Realtime voting', desc: 'A voting app on Vite + React with Firebase Firestore as the realtime database.', stack: ['React', 'Firebase'], code: gh('Voting-App') },
]
export const filters = ['All', 'Real estate', 'AI products', 'Marketplaces', 'Collaboration', 'Tools', 'Assignments']

export const skills = [
  { id: 'frontend', label: 'Frontend', sub: 'Interfaces people enjoy using', headline: 'Fast, responsive UIs.', body: 'Next.js and React interfaces in TypeScript, including bilingual RTL layouts, that stay quick as they grow.', groups: [['Frameworks', ['React.js', 'Next.js', 'TypeScript', 'JavaScript (ES6+)']], ['State and data', ['Redux Toolkit', 'Zustand', 'TanStack Query', 'TanStack Router']], ['Styling', ['Tailwind CSS', 'Shadcn/UI', 'Material UI', 'Framer Motion', 'Three.js']]], proof: [['Arady', 'Three Next.js 16 / React 19 apps.', ['RTL', 'TanStack Query']], ['CareerJetty', 'Recruiter and applicant portals.', ['Redux Toolkit']], ['InterviewCafe', 'Learning sheets with type-safe routing.', ['TanStack Router']]] },
  { id: 'backend', label: 'Backend & data', sub: 'Where your users and data live', headline: 'APIs and data that hold up.', body: 'REST APIs in Node and Go with secure auth, role-based access, caching and tests.', groups: [['Server', ['Node.js', 'Express.js', 'Go (Gin)', 'REST APIs', 'WebSockets', 'Microservices']], ['Security', ['JWT', 'RBAC', 'Rate limiting', 'API security']], ['Data', ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase']]], proof: [['Qcentrio EHR / PMS', 'Multi-tenant healthcare, 70% less DB load with Redis.', ['RBAC', 'JWT']], ['Arady', 'Go API, goose migrations, tests.', ['PostgreSQL']], ['PropertyFish', 'Multi-tenant real estate.', ['MySQL']]] },
  { id: 'ai', label: 'AI features', sub: 'Study tools, planners, chat', headline: 'AI that does real work.', body: 'Language-model features wired into real products with durable background workflows.', groups: [['Models', ['Gemini 2.0', 'OpenAI API']], ['Workflows', ['Inngest', 'Background jobs', 'Chat UIs']], ['Also includes', ['Clerk auth', 'Drizzle ORM', 'Neon Postgres']]], proof: [['StudyBuddy AI', 'Notes, flashcards, quizzes from Gemini.', ['Inngest']], ['Jira AI Planner', 'AI-assisted planning.', ['TypeScript']], ['Gemini Clone', 'Conversational UI.', ['React']]] },
  { id: 'launch', label: 'DevOps & launch', sub: 'From repo to live URL', headline: 'Live on every push.', body: 'Containers, pipelines and hosting so releases are boring.', groups: [['Delivery', ['Docker', 'GitHub Actions', 'CI/CD', 'Nginx']], ['Hosting', ['Vercel', 'DigitalOcean']], ['Tools', ['Git', 'GitHub', 'Postman']]], proof: [['Qcentrio', 'Dockerized services, Actions pipelines.', ['Docker']], ['StudyBuddy AI', 'Serverless on Vercel.', ['Vercel']], ['Arady', 'Notification worker with retries.', ['Twilio', 'SMTP']]] },
]

export const ways = [
  { for: 'For founders', title: 'Launch your web app', desc: 'Your idea, designed, built and live on a real URL.', items: ['Product plan in 48 hours', 'Weekly builds you can open on your phone', 'Auth, payments, database', 'Domain and hosting set up', '30 days of fixes after launch'], time: '~3–6 weeks', unit: 'fixed price' },
  { for: 'For businesses', title: 'Add AI that does real work', desc: 'Chat interfaces, planners and smart assistants inside your product.', items: ['OpenAI and Gemini APIs', 'Answers from your own content', 'Inside your existing app', 'You keep the code and keys'], time: '~2–3 weeks', unit: 'per feature' },
  { for: 'For everyone online', title: 'Website and landing pages', desc: 'A fast, clean site that loads in a blink and looks right on a phone.', items: ['Landing pages and portfolios', 'Domain and DNS', 'SEO basics, analytics', 'Contact forms that work'], time: '~1–2 weeks', unit: 'fixed price' },
  { for: 'For teams', title: 'Rescue a stuck front end', desc: 'Half-built, slow or buggy? I get it over the line.', items: ['Audit and fix list in 3 days', 'Code cleanup', 'Responsive and accessibility fixes', 'Handover notes for your team'], time: '~1–3 weeks', unit: 'after the audit' },
]

export const timeline = [
  ['2024', 'InterviewCafe', 'Frontend Developer, Hyderabad. Rendered DSA and web-dev learning sheets from 1D and 2D APIs, with Redux state and type-safe TanStack Router.'],
  ['2024–25', 'CareerJetty', 'Frontend Developer, Noida. Recruiter and Applicant portals, interview scheduling, and an IDE-like coding playground in Next.js.'],
  ['2025–26', 'Qcentrio', 'Software Developer, Hyderabad. Multi-tenant EHR and PMS platforms with RBAC, JWT, Docker and CI/CD. Redis caching cut database load 70%.'],
  ['2026', 'Evolvex Technology', 'Software Developer, now. Full-stack on Arady: Go API, three Next.js apps, notifications, rate limiting and tests.'],
]

export const steps = [
  ['Instant confirmation', 'A reply with the next step, right away.'],
  ['Three quick questions', 'Your idea, timeline and budget, so I come prepared.'],
  ['A short call', '20 minutes to agree scope and what to build first.'],
  ['Your plan in 48 hours', 'What to build first, how long, what it costs.'],
]
