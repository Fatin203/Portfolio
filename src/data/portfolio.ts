export const PROFILE = {
  name: 'Fatin Ishtihad',
  firstName: 'FATIN',
  lastName: 'ISHTIHAD',
  roleLine: 'Supply Chain Analytics · MIS · Digital Strategy',
  tagline:
    'I turn messy operational data, logistics bottlenecks, and ambitious ideas into measurable business systems.',
  location: 'Dhaka, Bangladesh',
  coordinates: '23.8103° N · 90.4125° E',
  email: 'fatin.ishti2000@gmail.com',
  phone: '+880 1303-143504',
  phoneHref: 'tel:+8801303143504',
  linkedin: 'https://linkedin.com/in/fatin-ishtihad-b5375b1b2',
  linkedinLabel: 'linkedin.com/in/fatin-ishtihad',
  github: 'https://github.com/Fatin203',
  githubLabel: 'github.com/Fatin203',
  cvPdf: './Fatin_Ishtihad_CV.pdf',
  availability: 'Open to internships & entry-level roles (Onsite / Remote)',
  portrait: './images/portrait-outdoor.jpg',
};

export const HERO_STATS = [
  { value: '9,994', label: 'Order Lines Analyzed', detail: 'Retail Profit & Margin Study' },
  { value: '17+', label: 'Events Orchestrated', detail: 'BIZ BEE Organizing Lead' },
  { value: '1', label: 'Live Platform Shipped', detail: 'Dorkar365.com Marketplace' },
  { value: '4', label: 'Verified Certifications', detail: 'Six Sigma · AI · Excel · Web' },
];

export const PIPELINE_STEPS = [
  {
    step: '01',
    code: 'INGEST',
    title: 'Data Collection & QA',
    desc: 'Cleaning raw ERP, CSV, and operational datasets in Python & Excel to surface clean baselines.',
    tool: 'Pandas · Excel · DBeaver',
  },
  {
    step: '02',
    code: 'DIAGNOSE',
    title: 'Margin & Flow Analysis',
    desc: 'Identifying discount leakage, fulfillment bottlenecks, and cost drivers using EDA and Six Sigma thinking.',
    tool: 'EDA · Lean Six Sigma',
  },
  {
    step: '03',
    code: 'DEPLOY',
    title: 'Dashboards & Web Build',
    desc: 'Shipping interactive BI views (Plotly/Streamlit) and customer-facing web platforms like Dorkar365.com.',
    tool: 'Streamlit · UX · Web',
  },
  {
    step: '04',
    code: 'EXECUTE',
    title: 'Leadership & Logistics',
    desc: 'Coordinating teams, recruitment pipelines, vendors, and live flagship events from plan to wrap-up.',
    tool: 'BIZ BEE · BUEDF',
  },
];

export const MARQUEE_ITEMS = [
  'HSBC Business Case Competition 2025',
  'Biz Verse 2024',
  'Brainics 2023',
  'Uddomi Ami 2023–24',
  'Bee Hunt Recruitment',
  'Entrova Edition 1.0',
  'Dorkar365.com',
  'Lean Six Sigma White Belt',
  'Python · Plotly · Streamlit',
];

export const PERSONA_PILLARS = [
  {
    id: 'operator',
    index: '01',
    title: 'The Operator',
    headline: 'Calm inside fast-moving logistics.',
    body: 'As Assistant Director of Organizing & Management at BIZ BEE, I ran logistics, stakeholder coordination, and multi-stage recruitment (Bee Hunt) across 17+ flagship events — including the HSBC Business Case Competition 2025 and Biz Verse 2024.',
    tags: ['Procurement', 'Event Logistics', 'Lean Six Sigma'],
  },
  {
    id: 'analyst',
    index: '02',
    title: 'The Analyst',
    headline: 'Finding margin hiding in spreadsheets.',
    body: 'With an MIS minor and hands-on Python, Pandas, Plotly, and Expert Excel experience, I care less about pretty charts and more about the decision a chart unlocks — like exposing -$135.4K in discount-driven losses across 9,994 retail order lines.',
    tags: ['Python', 'Pandas & Plotly', 'Excel Dashboards'],
  },
  {
    id: 'builder',
    index: '03',
    title: 'The Builder',
    headline: 'Shipping products & writing about what matters.',
    body: 'I launched Dorkar365.com for domestic travel in Cox’s Bazar, designed event campaigns at BUEDF, and authored "The Ethics of AI in Business: Balancing Progress with Responsibility" for Entrova Edition 1.0.',
    tags: ['Dorkar365.com', 'UX & Digital Strategy', 'AI Ethics Writing'],
  },
];

export const SUPERSTORE_DISCOUNT_DATA = [
  { tier: '0% (None)', profit: 320988, margin: 34.0, items: 4798, positive: true, note: 'Core profit engine' },
  { tier: '1%–20%', profit: 100785, margin: 17.4, items: 3803, positive: true, note: 'Healthy promotional band' },
  { tier: '21%–40%', profit: -35817, margin: -16.8, items: 851, positive: false, note: 'Margin erosion zone' },
  { tier: '>40% Heavy', profit: -99559, margin: -78.2, items: 542, positive: false, note: 'Severe net financial loss' },
];

export const SUPERSTORE_SHIPPING_DATA = [
  { mode: 'Standard Class', days: 5.0, volume: 5968, profit: 164089, pct: 60 },
  { mode: 'Second Class', days: 3.2, volume: 1945, profit: 57447, pct: 19 },
  { mode: 'First Class', days: 2.18, volume: 1538, profit: 48970, pct: 15 },
  { mode: 'Same Day', days: 0.04, volume: 543, profit: 15892, pct: 6 },
];

export const LOSS_SUBCATEGORIES = [
  { name: 'Tables', value: '-$17.7K', discount: '26.1% avg discount' },
  { name: 'Bookcases', value: '-$3.5K', discount: '21.1% avg discount' },
  { name: 'Supplies', value: '-$1.2K', discount: 'Over-discounted' },
];

export const TOP_SUBCATEGORIES = [
  { name: 'Copiers', value: '+$55.6K', note: 'Highest profit driver' },
  { name: 'Phones', value: '+$44.5K', note: 'Strong volume + margin' },
  { name: 'Accessories', value: '+$41.9K', note: 'Low discount erosion' },
];

export const EXPERIENCE = [
  {
    period: 'Feb 2023 — Nov 2025',
    duration: '2 yrs 9 mos',
    role: 'Assistant Director, Organizing & Management',
    org: 'BRAC University Business Club (BIZ BEE)',
    location: 'Dhaka, Bangladesh',
    summary:
      'Directed end-to-end event logistics, cross-functional committee operations, and structured talent recruitment for one of BRAC University’s largest business clubs.',
    bullets: [
      'Designed and executed "BEE HUNT," a multi-stage recruitment evaluation combining structured interviews and analytical exams.',
      'Mentored incoming cohorts on corporate norms, skill development, and practical career mapping ahead of their first professional roles.',
      'Orchestrated logistics and stakeholder networking across 17+ flagship university events, including HSBC Business Case Competition 2025, Biz Verse 2024, Brainics 2023, and Uddomi Ami 2023–2024.',
    ],
  },
  {
    period: 'Feb 2023 — Dec 2024',
    duration: '1 yr 10 mos',
    role: 'Senior Executive, Research & Publication',
    org: 'BRAC University Entrepreneurship Development Forum (BUEDF)',
    location: 'Dhaka, Bangladesh',
    summary:
      'Bridged editorial research, visual communication, and AI discourse across print magazine publications and digital event campaigns.',
    bullets: [
      'Authored the lead feature "The Ethics of AI in Business: Balancing Progress with Responsibility" and co-published Entrova Edition 1.0 magazine.',
      'Managed social media copywriting and messaging strategy across major BUEDF event campaigns.',
      'Designed promotional posters and campaign assets as part of the forum’s in-house creative team.',
    ],
  },
];

export const FIELD_PHOTOS = [
  {
    src: './images/event-shorttour.jpg',
    title: 'Short Tour 2025',
    org: 'BIZ BEE Committee',
    caption: 'Full organizing committee retreat — the team behind 17+ university events.',
    tag: 'FIELD / 2025',
  },
  {
    src: './images/event-bizverse.jpg',
    title: 'Biz Verse 2024',
    org: 'National Business Communication Competition',
    caption: 'Committee stage wrap-up after orchestrating logistics, judges, and participants for Bank Asia presents Biz Verse 2024.',
    tag: 'STAGE / 2024',
  },
];

export const EDUCATION = [
  {
    school: 'BRAC University',
    degree: 'Bachelor of Business Administration (BBA)',
    focus: 'Major in Supply Chain Management · Minor in Management Information Systems (MIS)',
    period: 'Expected 2027',
    badge: '81 / 130 Credits',
  },
  {
    school: 'Rajuk Uttara Model College (RUMC)',
    degree: 'Higher Secondary Certificate (HSC)',
    focus: 'Academic Distinction',
    period: '2018 – 2022',
    badge: 'GPA 5.00',
  },
];

export const CERTIFICATIONS = [
  {
    issuer: 'Council for Six Sigma Certification (CSSC)',
    title: 'Six Sigma White Belt Certification',
    meta: 'Dec 2026',
    credentialId: 'ru42SjPIIS',
  },
  {
    issuer: 'HP LIFE',
    title: 'Effective Business Websites',
    meta: 'Dec 2026',
    credentialId: 'b3f82b9f-716d-49b3-aeba-1234d78c7cd5',
  },
  {
    issuer: 'GP Academy',
    title: 'AI & Machine Learning Fundamentals',
    meta: 'Python · Data Analysis',
    credentialId: null,
  },
  {
    issuer: 'GP Academy',
    title: 'Project-Based Excel & Career with AI',
    meta: 'Pivot Tables · Dashboards · Complex Formulas',
    credentialId: null,
  },
];

export type SkillCategory = 'all' | 'technical' | 'operations' | 'languages';

export const SKILLS: { name: string; category: Exclude<SkillCategory, 'all'>; level: string }[] = [
  { name: 'Python', category: 'technical', level: 'Pandas · NumPy' },
  { name: 'Plotly & Streamlit', category: 'technical', level: 'Interactive Dashboards' },
  { name: 'Microsoft Excel', category: 'technical', level: 'Expert · Pivots & Modeling' },
  { name: 'Data Analysis & Viz', category: 'technical', level: 'EDA · KPI Design' },
  { name: 'DBeaver & Data Studio', category: 'technical', level: 'Querying & Reporting' },
  { name: 'Digital Marketing & UX', category: 'technical', level: 'Web & Campaigns' },
  { name: 'Supply Chain & Procurement', category: 'operations', level: 'Core Major' },
  { name: 'Lean Six Sigma', category: 'operations', level: 'White Belt Certified' },
  { name: 'Process Improvement', category: 'operations', level: 'Workflows & QA' },
  { name: 'Event Logistics', category: 'operations', level: '17+ Events Delivered' },
  { name: 'Cross-Functional Leadership', category: 'operations', level: 'Team & Mentorship' },
  { name: 'Editorial & AI Ethics', category: 'operations', level: 'Research & Publication' },
  { name: 'Bangla', category: 'languages', level: 'Native' },
  { name: 'English', category: 'languages', level: 'Fluent' },
  { name: 'Hindi', category: 'languages', level: 'Conversational' },
];

export const REFERENCE = {
  name: 'Sharhat Ahammed Kabir',
  title: 'Deputy Manager, Supply Chain Management',
  company: 'Meghna Group',
  phone: '+880 1847-348426',
  email: 'sharhat@mohammadandsons.com',
};
