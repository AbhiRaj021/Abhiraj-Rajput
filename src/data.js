// Edit this file to change the site's content.
export const CONFIG = {
  name: 'Abhiraj Rajput',
  brand: 'CareerJetty',
  github: 'https://github.com/AbhiRaj021',
  linkedin: 'https://www.linkedin.com/in/aiviraj-rajput/', // TODO: add LinkedIn URL
  email: '', // TODO: add public contact email (form falls back to GitHub if empty)
  resume: '', // TODO: drop a PDF in /public and set e.g. '/Abhiraj_Rajput_Resume.pdf'
  location: 'Lucknow, India',
  updated: 'DEC 2026',
}

const gh = (n) => `https://github.com/AbhiRaj021/${n}`

export const projects = [
  { id: 'jira', cat: 'AI products', year: '2026', name: 'Jira AI Planner', tag: 'AI sprint planning', desc: 'An AI-assisted planner for Jira-style work. Live on Vercel, built in TypeScript.', stack: ['TypeScript', 'React', 'AI'], live: 'https://jira-ai-planner.vercel.app', code: gh('Jira-AI-Planner'), featured: true },
  { id: 'gemini', cat: 'AI products', year: '2025', name: 'Gemini Clone', tag: 'Chat interface', desc: 'A Gemini-style conversational interface, rebuilt from scratch in TypeScript.', stack: ['TypeScript', 'React', 'Gemini'], live: 'https://gemini-clone-psi-sage.vercel.app', code: gh('Gemini_Clone'), featured: true },
  { id: 'foodhub', cat: 'Marketplaces', year: '2025', name: 'FoodHub', tag: 'Restaurant store', desc: 'A restaurant store front end: menu, ordering and a clean checkout-style layout.', stack: ['TypeScript', 'Next.js'], live: 'https://food-hub-restaurant-store.vercel.app', code: gh('FoodHub-Restaurant-Store'), featured: true },
  { id: 'codechat', cat: 'Collaboration', year: '2025', name: 'Code & Chat App', tag: 'Real-time code editor', desc: 'Participants instruct, evaluate and collaborate in a live code editor. Supports C++, Java, Python and JavaScript.', stack: ['JavaScript', 'Socket.io', 'Node'], live: 'https://code-and-chat-app.vercel.app', code: gh('Code-And-Chat-App'), featured: true },
  { id: 'layout', cat: 'Tools', year: '2025', name: 'Mini Image Layout Editor', tag: 'Canvas editor', desc: 'Add, move, resize and rotate shapes and images on a canvas. Next.js, Redux and Konva.js, with work saved to local storage.', stack: ['Next.js', 'Redux', 'Konva'], live: 'https://mini-image-layout-editor-five.vercel.app', code: gh('Mini-Image-Layout-Editor') },
  { id: 'upride', cat: 'Marketplaces', year: '2025', name: 'Upride UI', tag: 'Ride booking UI', desc: 'A responsive ride-booking UI.', stack: ['TypeScript', 'React'], live: 'https://upride-ui-nine.vercel.app', code: gh('upride-ui') },
  { id: 'sales', cat: 'Assignments', year: '2026', name: 'SalesRobot Assignment', tag: 'Hiring task', desc: 'Hiring assignment build for SalesRobot.', stack: ['TypeScript', 'React'], live: 'https://sales-robot-assignment.vercel.app', code: gh('SalesRobot-Assignment') },
  { id: 'eternity', cat: 'Assignments', year: '2026', name: 'Eternity Assignment', tag: 'Hiring task', desc: 'Hiring assignment build for Eternity.', stack: ['TypeScript', 'React'], live: 'https://eternity-assignment.vercel.app', code: gh('Eternity-Assignment') },
  { id: 'feeble', cat: 'Assignments', year: '2025', name: 'Feeble Assignment', tag: 'Hiring task', desc: 'Hiring assignment build for Feeble.', stack: ['TypeScript', 'React'], live: 'https://feeble-assignment.vercel.app', code: gh('Feeble-Assignment') },
  { id: 'studybuddy', cat: 'AI products', year: '2025', name: 'StudyBuddy AI', tag: 'AI study helper', desc: 'An AI-assisted study companion.', stack: ['TypeScript'], code: gh('StudyBuddy-AI') },
  { id: 'auth', cat: 'Tools', year: '2025', name: 'Next Authentication', tag: 'Auth starter', desc: 'Sign-in and auth flows on the Next.js app router.', stack: ['TypeScript', 'Next.js'], code: gh('Next-Authentication') },
  { id: 'voting', cat: 'Tools', year: '2024', name: 'Voting App', tag: 'Realtime voting', desc: 'A voting app on Vite + React with Firebase Firestore as the realtime database.', stack: ['React', 'Firebase'], code: gh('Voting-App') },
]
export const filters = ['All', 'AI products', 'Marketplaces', 'Collaboration', 'Tools', 'Assignments']

export const skills = [
  { id: 'frontend', label: 'Frontend', sub: 'Interfaces people enjoy using', headline: 'Fast, responsive UIs.', body: 'Pixel-accurate React and Next.js interfaces, built from a design or from a conversation, that work on every screen.', groups: [['Frameworks', ['React', 'Next.js', 'Vite', 'TypeScript', 'JavaScript']], ['Styling', ['CSS', 'Tailwind', 'Chakra UI', 'Mantine', 'Responsive design']], ['Also includes', ['Accessibility', 'State management', 'Forms and validation', 'Animations']]], proof: [['Jira AI Planner', 'AI-assisted planning, live on Vercel.', ['TypeScript', 'React']], ['Gemini Clone', 'Conversational AI interface.', ['React', 'UI']], ['Upride UI', 'Responsive ride-booking UI.', ['Responsive']]] },
  { id: 'backend', label: 'Backend & data', sub: 'Where your users and data live', headline: 'APIs and data that hold up.', body: 'Node services, auth, and databases wired to the front end, with realtime features where they matter.', groups: [['Server', ['Node.js', 'Express', 'REST APIs', 'Socket.io']], ['Data', ['MongoDB', 'Firebase', 'Firestore']], ['Also includes', ['Authentication', 'Realtime sync', 'Env and secrets']]], proof: [['Code & Chat App', 'Realtime collaborative editor.', ['Socket.io']], ['Voting App', 'Realtime votes on Firestore.', ['Firebase']], ['Next Authentication', 'Sign-in flows.', ['Next.js']]] },
  { id: 'ai', label: 'AI features', sub: 'Chatbots, planners, smart tools', headline: 'AI that does real work.', body: 'Language-model features inside real products: planning, chat and study tools.', groups: [['Models', ['Gemini', 'OpenAI API']], ['Patterns', ['Chat UIs', 'Prompt design', 'Structured output']], ['Also includes', ['Building with AI tools', 'Claude Code']]], proof: [['Jira AI Planner', 'AI-assisted planning.', ['AI']], ['Gemini Clone', 'Conversational UI.', ['Gemini']], ['StudyBuddy AI', 'AI study helper.', ['AI']]] },
  { id: 'launch', label: 'Launch & hosting', sub: 'From repo to live URL', headline: 'Live on every push.', body: 'Every project here is on its own URL with deploys on every commit.', groups: [['Hosting', ['Vercel', 'GitHub', 'CI/CD']], ['Tooling', ['Git', 'npm', 'Vite build']], ['Also includes', ['Custom domains', 'SSL', 'Environment config']]], proof: [['This site', 'React on Vercel.', ['Vercel']], ['FoodHub', 'Storefront, live.', ['Next.js']], ['Mini Image Layout Editor', 'Tool, live.', ['React']]] },
]

export const ways = [
  { for: 'For founders', title: 'Launch your web app', desc: 'Your idea, designed, built and live on a real URL.', items: ['Product plan in 48 hours', 'Weekly builds you can open on your phone', 'Auth, payments, database', 'Domain and hosting set up', '30 days of fixes after launch'], time: '~3–6 weeks', unit: 'fixed price' },
  { for: 'For businesses', title: 'Add AI that does real work', desc: 'Chat interfaces, planners and smart assistants inside your product.', items: ['OpenAI and Gemini APIs', 'Answers from your own content', 'Inside your existing app', 'You keep the code and keys'], time: '~2–3 weeks', unit: 'per feature' },
  { for: 'For everyone online', title: 'Website and landing pages', desc: 'A fast, clean site that loads in a blink and looks right on a phone.', items: ['Landing pages and portfolios', 'Domain and DNS', 'SEO basics, analytics', 'Contact forms that work'], time: '~1–2 weeks', unit: 'fixed price' },
  { for: 'For teams', title: 'Rescue a stuck front end', desc: 'Half-built, slow or buggy? I get it over the line.', items: ['Audit and fix list in 3 days', 'Code cleanup', 'Responsive and accessibility fixes', 'Handover notes for your team'], time: '~1–3 weeks', unit: 'after the audit' },
]

export const timeline = [
  ['2023', 'First commits', 'Started shipping: quiz, music player, landing pages, weather app in HTML, CSS and JavaScript.'],
  ['2024', 'Full-stack with React', 'Moved to React, Node and Firebase: voting app, realtime chat, URL shortener, collaborative code editor.'],
  ['2025', 'TypeScript and Next.js', 'Component libraries (Chakra, Mantine), Next.js auth, Gemini Clone, FoodHub, Upride, image layout editor.'],
  ['2026', 'CareerJetty and AI', 'Building at CareerJetty, shipping AI planning tools and front-end builds for hiring assignments.'],
]

export const steps = [
  ['Instant confirmation', 'A reply with the next step, right away.'],
  ['Three quick questions', 'Your idea, timeline and budget, so I come prepared.'],
  ['A short call', '20 minutes to agree scope and what to build first.'],
  ['Your plan in 48 hours', 'What to build first, how long, what it costs.'],
]
