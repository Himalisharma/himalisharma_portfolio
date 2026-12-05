// ============================================================
//  EDIT YOUR CONTENT HERE. Every page reads from this file.
//  ✏️ EDIT marks placeholders (links, photo, hobbies, your own voice).
//  Rule used throughout: only claims you can defend in an interview.
// ============================================================

export const profile = {
  name: 'Himali Sharma',
  first: 'HIMALI',
  last: 'SHARMA',
  college: 'VIT Vellore',
  batch: '2023 – 2027',
  cgpa: '8.16',
  email: 'himaliisharma@gmail.com',
  site: 'your-portfolio-link.com', // ✏️ EDIT (shown on the resume header)
  location: 'Vellore, India',
  availability: 'Open to full-time roles & internships · graduating 2027',
}

export const socials = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/himali-sharma/', short: 'in' },
  { label: 'GitHub', href: 'https://github.com/Himalisharma', short: 'gh' },
  { label: 'Instagram', href: 'https://www.instagram.com/himaliii_/', short: 'ig' },
]

// ✏️ EDIT: rename the personal page here (shown in the nav and as the page title)
export const OTHER_TAB = 'About Me'

export const nav = [
  { to: '/', label: 'Home' },
  { to: '/me', label: OTHER_TAB },
  { to: '/journey', label: 'Journey' },
  { to: '/projects', label: 'Projects' },
  { to: '/certifications', label: 'Certs' },
  { to: '/contact', label: 'Contact' },
]

// ---------- HOME INTRO ----------
export const intro = [
  "Hi! I'm Himali, a 21-year-old Computer Science student, occasional overthinker and enthusiastic people-person. I spend my time building projects, experimenting with ideas and turning problems into solutions.",
  "My work so far: an LLM tool that turned a 4-hour document review into 15 minutes, a Django system used in a real pilot, and graph ML for fraud and threat detection. I'm open to full-time roles and internships.",
]

// shown as stickers on the notebook page in the hero
export const companies = [
  { name: 'Alethe Labs', sub: 'Data Analyst Intern · 2026', style: 'st1', r: '-5deg' },
  { name: 'Sudofire', sub: 'Backend Intern · 2025', style: 'st2', r: '4deg' },
  { name: 'Riviera 2025', sub: 'Publicity & Marketing', style: 'st3', r: '-3deg' },
  { name: 'VIT Vellore', sub: 'B.Tech CSE · 2027', style: 'st4', r: '6deg' },
]

// ---------- THE ONE RESUME ----------
export const resume = {
  title: 'Software Engineer · AI, Data & Backend',
  summary:
    'Final-year B.Tech CSE student (VIT Vellore, CGPA 8.16) who builds applied-AI and backend systems end to end. Shipped an LLM document-extraction tool that cut review time ~90%+ and a Django REST system piloted by 20+ users. Strong in Python, LLMs/RAG, REST APIs and SQL/NoSQL. Comfortable with data, users and outreach.',
  projects: ['tender', 'threatgraph', 'graphguard'],
}

// ---------- SKILLS ----------
// Only things you can defend in an interview. Edit freely.
export const skills = [
  { group: 'Languages', items: ['Python', 'Java', 'C++', 'JavaScript', 'TypeScript', 'SQL', 'HTML', 'CSS'] },
  { group: 'AI & GenAI', items: ['LLMs', 'RAG', 'GraphRAG', 'Prompt Engineering', 'NLP', 'Machine Learning', 'Graph Neural Networks', 'Anomaly Detection', 'LangChain', 'FAISS / ChromaDB', 'Ollama', 'Groq / Gemini APIs'] },
  { group: 'Web & Backend', items: ['Django', 'FastAPI', 'React', 'REST APIs', 'Streamlit', 'OTP / Auth flows', 'Postman'] },
  { group: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Neo4j', 'Redis', 'Qdrant', 'DBMS'] },
  { group: 'Data & Analytics', items: ['Power BI', 'Tableau', 'Excel', 'Data analysis', 'Dashboards', 'Risk heatmaps'] },
  { group: 'Cloud & Tools', items: ['AWS (S3, Rekognition, API Gateway)', 'OCI Generative AI', 'Git', 'GitHub', 'Linux'] },
  { group: 'Security', items: ['Cybersecurity fundamentals', 'Network security', 'IAM', 'Firewalls', 'SentinelOne', 'VirusTotal API', 'Threat intelligence'] },
  { group: 'CS core', items: ['Data structures & algorithms', 'OOP', 'Operating systems', 'Computer networks', 'Embedded systems', 'Microcontrollers'] },
  { group: 'Product & process', items: ['Product strategy', 'Roadmapping', 'Prioritization', 'User stories', 'Agile', 'Market research', 'Competitive analysis'] },
  { group: 'People & creative', items: ['Social media', 'Student outreach', 'Query management', 'Content creation', 'Drawing & sketching', 'Communication'] },
]
export const education = [
  { school: 'Vellore Institute of Technology', detail: 'B.Tech, Computer Science Engineering', when: '2023 – 2027', note: 'CGPA 8.16' },
  { school: 'Silver Bells High School, Gwalior', detail: 'Class XII', when: '', note: '72%' },
  { school: 'RLPKD Senior Secondary School, Mathura', detail: 'Class X', when: '', note: '87%' },
]

// ---------- EXPERIENCE ----------
export const experience = [
  {
    id: 'alethe',
    company: 'Alethe Labs India Pvt. Ltd.',
    role: 'Data Analyst Intern',
    when: 'May – June 2026',
    color: 'red',
    problem: 'Analysts spent 4–5 hours reading each tender document by hand.',
    build: 'An LLM extraction tool (Python, Streamlit) with a universal dynamic template, a retrieval chatbot and a Power BI risk heatmap.',
    result: '50+ fields per document. Review time 4–5 h → under 15 min (~90%+). Validated on 10+ tenders.',
    stack: ['Python', 'Streamlit', 'LLMs', 'Power BI', 'Excel'],
    bullets: [
        'Built an LLM-based Tender Document Analysis Tool (Python, Streamlit) extracting 50+ fields per document; review time dropped from 4–5 hours to under 15 minutes (~90%+).',
        'Benchmarked Groq, Gemini and Sambanova on accuracy and cost; handled API rate limits and token budgets with keyword-based snippet extraction.',
        'Re-architected a fixed agriculture-specific Excel template into a universal dynamic extraction pipeline; validated on 10+ tenders across sectors.',
        'Added a retrieval-based chatbot for natural-language queries and a Power BI risk heatmap dashboard.',
      ],
  },
  {
    id: 'sudofire',
    company: 'Sudofire Technologies LLP',
    role: 'Backend Intern',
    when: 'May – June 2025',
    color: 'cyan',
    problem: "When a car blocks you, there's no easy way to reach the owner.",
    build: 'A cloud-based Django system: owners register once and get a unique QR; anyone can scan it to reach them. REST APIs with OTP auth on PostgreSQL.',
    result: '20+ testers in a multi-week pilot. Reporting 25% faster. Avg response time down 30%.',
    stack: ['Django', 'REST APIs', 'PostgreSQL', 'QR / OTP'],
    bullets: [
        'Built a cloud-based Django wrong-parking reporting system used by 20+ testers in a multi-week pilot.',
        'Designed REST APIs with QR-based identification and OTP authentication, making incident reporting 25% faster.',
        'Optimised PostgreSQL queries, cutting average response time by 30%.',
      ],
  },
]

export const volunteering = [
  {
    id: 'riviera',
    org: "Riviera 2025 · VIT's cultural fest",
    role: 'Publicity & Marketing Team',
    when: '2025',
    color: 'yellow',
    problem: 'A huge cultural fest needs students to hear about it, show up and get answers fast.',
    build: 'Social media content, student outreach and query management for the fest.',
    result: 'Hands-on practice talking to a very large audience and answering every student clearly.',
    bullets: [
      "Handled social media for VIT's cultural fest.",
      'Ran student outreach to drive awareness and participation.',
      'Managed incoming student queries quickly and clearly.',
    ],
  },
]

// ---------- CERTIFICATIONS ----------
export const certifications = [
  {
    title: 'OCI Generative AI Professional',
    issuer: 'Oracle Cloud Infrastructure',
    color: 'red',
    text: 'Certified in building and deploying generative AI solutions on OCI: LLMs, prompt engineering and RAG.',
    link: '#', // ✏️ EDIT: credential URL
  },
  // ✏️ EDIT: add more certificates here
]
export const alsoStudied = ['AWS cloud (S3, Rekognition, API Gateway)', 'Cybersecurity fundamentals · firewalls · SentinelOne', 'NLP · TF-IDF retrieval · Neo4j knowledge graph', 'Embedded systems · microcontrollers']

// ---------- PROJECTS ----------
export const projects = [
  {
    id: 'tender', title: 'Tender Document Analysis Tool', tag: ['AI', 'Data'], color: 'red', status: 'Built at Alethe Labs',
    problem: 'Reviewing a single tender document by hand took analysts 4–5 hours.',
    build: 'LLM extraction pipeline in Python and Streamlit. It started as a fixed agriculture Excel template and was rebuilt into a universal dynamic extractor. Keyword-based snippet extraction keeps prompts inside token limits, and a retrieval chatbot sits on top.',
    impact: '50+ fields per document. Review time from 4–5 hours to under 15 minutes (~90%+). Validated on 10+ tenders and used by the internal review team.',
    stack: ['Python', 'Streamlit', 'Groq', 'Gemini', 'Sambanova'], link: '#',
    bullets: ['LLM tool that extracts 50+ fields per tender PDF, cutting review time from 4–5 hours to under 15 minutes (~90%+).', 'Benchmarked Groq, Gemini and Sambanova on accuracy and cost; validated on 10+ tenders across sectors.'],
  },
  {
    id: 'threatgraph', title: 'ThreatGraph: GraphRAG Threat Intel', tag: ['AI', 'Security'], color: 'cyan', status: 'New build',
    problem: 'Threat analysts jump between tools to connect related indicators and reports.',
    build: 'GraphRAG pipeline combining graph traversal and semantic retrieval with a locally hosted LLM (Ollama). Neo4j holds relationships, MongoDB reports, Redis time-based IOC blocklists and Qdrant semantic search. FastAPI + React front end.',
    impact: 'Evidence-backed answers with citation validation, role-based TLP access control and audit logging. Performance-tested.',
    stack: ['FastAPI', 'React', 'Neo4j', 'MongoDB', 'Redis', 'Qdrant', 'Ollama'], link: '#',
    bullets: ['GraphRAG threat-intel platform combining graph traversal and semantic search with a locally hosted LLM (FastAPI, React, Neo4j, MongoDB, Redis, Qdrant).', 'Added citation validation, role-based TLP access control, audit logging and performance testing.'],
  },
  {
    id: 'graphguard', title: 'GraphGuard', tag: ['AI', 'Security'], color: 'yellow', status: 'Academic project',
    problem: 'Fraud is not only single bad transactions. Rings of linked accounts and devices hide in the graph.',
    build: 'An explainable graph neural network that scores individual transactions and flags suspicious rings from relationships between transactions, accounts, devices and other entities.',
    impact: 'Detects both individual fraud and fraud rings, with explanations for why something was flagged.',
    stack: ['GNNs', 'Python', 'Explainable AI'], link: '#',
    bullets: ['Explainable GNN that detects fraudulent transactions and suspicious fraud rings from relationships between transactions, accounts and devices.', 'Focused on explainability so flagged cases can be justified to analysts.'],
  },
  {
    id: 'parking', title: 'Parking / Vehicle QR Contact System', tag: ['Backend', 'Product'], color: 'red', status: 'Built at Sudofire',
    problem: "When a car blocks you, there's no way to reach the owner.",
    build: 'Django app: owners register contact details and get a unique QR to display on the vehicle; anyone can scan to reach them. REST APIs with OTP auth, PostgreSQL tuned for response time.',
    impact: '20+ testers in a multi-week pilot. Reporting 25% faster. Average response time down 30%.',
    stack: ['Django', 'PostgreSQL', 'REST', 'QR', 'OTP'], link: '#',
    bullets: ['Cloud-based Django wrong-parking reporting system with QR identification and OTP auth, piloted by 20+ testers.', 'Made incident reporting 25% faster and cut average response time 30% via PostgreSQL optimisation.'],
  },
  {
    id: 'triage', title: 'URL Threat Triage', tag: ['Security', 'Automation'], color: 'cyan', status: 'Python automation',
    problem: 'Checking long URL lists for threats by hand is slow and inconsistent.',
    build: 'Python tool that normalises URLs, queries the VirusTotal API, extracts detections and categories, scores each HIGH / MEDIUM / LOW / UNKNOWN and recommends an action. Handles auth, HTTP errors and rate limits, then exports a CSV.',
    impact: 'Turns a raw URL list into a prioritised triage report.',
    stack: ['Python', 'VirusTotal API'], link: '#',
    bullets: ['Python automation that scans URL lists via the VirusTotal API and risk-scores each HIGH / MEDIUM / LOW / UNKNOWN with a recommended action.', 'Handles auth, HTTP errors and rate limits; exports a CSV report.'],
  },
  {
    id: 'outfit', title: 'AWS Outfit Recommendation System', tag: ['AI', 'Cloud'], color: 'yellow', status: 'Portfolio project',
    problem: 'Picking an outfit for the occasion, the weather and your colour taste.',
    build: 'Inputs: gender, occasion, weather and preferred colour. Compares Logistic Regression, Categorical Naive Bayes, Decision Tree, KNN and Random Forest, with AWS Rekognition, S3 and API Gateway.',
    impact: 'A five-model comparison to choose the best classifier.',
    stack: ['AWS Rekognition', 'S3', 'API Gateway', 'scikit-learn'], link: 'https://github.com/husnain-code-cmd/Outfit-Recomendation-System',
    bullets: ['Outfit recommender using AWS Rekognition, S3 and API Gateway.', 'Compared five classifiers (Logistic Regression, Categorical NB, Decision Tree, KNN, Random Forest).'],
  },
  {
    id: 'auditor', title: 'Code Review & Test Auditor', tag: ['AI', 'Dev tools'], color: 'red', status: 'In progress',
    problem: 'Reviewing code and test health by hand is slow.',
    build: '8-module CLI: reads repo history with GitPython, runs PyTest with coverage, asks an LLM (Groq, llama-3.3-70b) to explain failures, and writes Markdown, HTML and PDF reports.',
    impact: 'In progress.',
    stack: ['Python', 'GitPython', 'Groq', 'PyTest'], link: '#',
    bullets: ['8-module CLI that audits a repo, runs PyTest with coverage and uses an LLM to explain failures.', 'Outputs Markdown, HTML and PDF reports.'],
  },
  {
    // ✏️ EDIT: add your stack, a one-line impact and the GitHub link when you're ready
    id: 'cinescope', title: 'CineScope', tag: ['AI'], color: 'cyan', status: 'Movie recommender',
    problem: 'Finding something good to watch.',
    build: 'A movie recommendation system that suggests what to watch next.',
    impact: '',
    stack: [], link: '#',
    bullets: [],
  },
]

// ---------- PHOTOS ----------
// Drop your pictures into  public/photos/  using these names (jpg, jpeg, png or webp all work).
// Missing photos show a tasteful placeholder, so the site never looks broken.
export const photos = {
  hero: 'photos/himali',        // main portrait (home page + contact)
  me: 'photos/himali-2',        // second photo (home "about" + The Other Tab)
  gallery: ['photos/gallery-1', 'photos/gallery-2', 'photos/gallery-3', 'photos/gallery-4', 'photos/gallery-5', 'photos/gallery-6', 'photos/gallery-7', 'photos/gallery-8', 'photos/gallery-9'],
}

// ---------- TECH JOURNEY (home + journey page) ----------
export const journey = [
  { when: '2023', kind: 'Learning', title: 'Started at VIT', text: 'Joined B.Tech CSE and wrote my first real Python in semester one.' },
  { when: '2023 – 25', kind: 'Learning', title: 'Built the base', text: 'C++, DBMS, OS and networks. Studied embedded systems and cybersecurity fundamentals along the way.' },
  { when: '2025', kind: 'Internship', title: 'Backend Intern · Sudofire', text: 'Shipped a Django parking-reporting system for a real pilot. REST APIs, OTP auth, PostgreSQL tuning.' },
  { when: '2025', kind: 'Community', title: 'Riviera publicity & marketing', text: "Social media, student outreach and query handling for VIT's cultural fest." },
  { when: '2026', kind: 'Internship', title: 'Data Analyst Intern · Alethe Labs', text: 'Spotted a 4–5 hour manual review and built the LLM tool that does it in under 15 minutes.' },
  { when: 'Certified', kind: 'Credential', title: 'OCI Generative AI Professional', text: 'Formal grounding in LLMs, prompt engineering and RAG to match the hands-on work.' },
  { when: 'Now', kind: 'Building', title: 'ThreatGraph, GraphGuard & more', text: 'GraphRAG and graph ML for security, plus a code-review auditor.' },
  { when: '2027', kind: 'Next', title: 'Graduating, ready to own things', text: 'Looking for a startup where I can spot the problem, build the fix and put it in front of users.' },
]

// ---------- THE REAL HIMALI (the personal page) ----------
// Your own words. Edit anything.
export const person = {
  kicker: "Hey, I'm Himali!",
  facts: [
    { k: 'Age', v: '21' },
    { k: 'Studying', v: 'B.Tech CSE · VIT' },
    { k: 'Based in', v: 'Vellore, India' },
  ],
  open: [
    "A 21-year-old Computer Science student, occasional overthinker, and enthusiastic people-person.",
    "If you're reading my portfolio, you probably know me as someone who spends her time working on tech, building projects, experimenting with ideas, and trying to turn problems into solutions. Maybe you're here because you're considering me for a role, or perhaps you just stumbled upon my little corner of the internet.",
  ],
  pivot: 'But the real Himali is a little more than just her degree, projects, and GitHub repositories.',
  notes: [
    { icon: '🎨', title: 'Draws. Goes out. Meets people.', text: "She's someone who loves to draw, go out, meet new people, and somehow always ends up making room for more friends in her life.", color: 'pink' },
    { icon: '📞', title: 'The friend on the call', text: "She loves being there for the people she cares about, whether it's listening to a long rant, offering unsolicited advice, or simply being on a call while doing absolutely nothing.", color: 'yellow' },
    { icon: '🎧', title: 'Music in, calls out', text: 'Her mornings usually begin with music, and her days end with long phone calls to family or friends, narrating every little detail of what happened that day.', color: 'blue' },
    { icon: '🎟️', title: 'Collector of tiny things', text: "She's also a collector of the most random things. Tickets, little notes, pretty wrappers, random photographs, and tiny objects that probably mean nothing to anyone else. She calls them memories and carefully sticks them into her journal because, apparently, throwing away a tiny piece of paper is emotionally unacceptable.", color: 'green', wide: true },
    { icon: '🐾', title: 'Animal lover (from a distance)', text: "She loves animals too, although there's a slight contradiction there: she'll happily admire them from a distance, but the moment one decides to approach her, all that love turns into a strategic retreat.", color: 'orange' },
  ],
  why: [
    'And somewhere between all these little things is the person who genuinely loves solving problems.',
    "I've always enjoyed finding ways to make things easier, whether it's helping a friend figure something out or working on a challenging problem in a project. That's one of the reasons I chose Computer Science. I love the idea that something you learn, build, or create can actually make a difference in someone's life.",
    "For me, technology isn't just about writing code or learning another framework. It's about understanding problems, exploring possibilities, experimenting with ideas, and using what I know to build something meaningful.",
  ],
  still: [
    'I want to keep creating, keep meeting interesting people, keep learning new things, and hopefully build things that make someone\'s life a little easier.',
  ],
  closing: 'So, that\'s me.',
  closingChips: ['a little bit of tech', 'a little bit of art', 'a lot of music', 'an unreasonable attachment to random memories', 'a whole lot of curiosity'],
  thanks: 'Glad you stopped by! ♡',
}
