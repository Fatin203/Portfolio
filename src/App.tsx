import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Layers,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  Truck,
  Users,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PIPELINE_STEPS,
  PROFILE,
  REFERENCE,
} from './data/portfolio';
import { SuperstoreLab } from './components/SuperstoreLab';
import { SupplyChainScene } from './components/SupplyChainScene';

type ProjectFilter = 'All' | 'Data Analytics' | 'Web & Product' | 'Leadership' | 'Research';
type ThemeMode = 'dark' | 'light';

interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectFilter, 'All'>;
  year: string;
  summary: string;
  highlights: string[];
  tags: string[];
  href?: string;
  linkLabel?: string;
  image?: string;
  hasLab?: boolean;
  featured?: boolean;
}

const PROJECTS: ProjectItem[] = [
  {
    id: 'superstore',
    title: 'US Superstore Retail Profit & Operations Analytics',
    category: 'Data Analytics',
    year: 'Dec 2026',
    summary:
      'End-to-end Python exploratory data analysis and 5-page interactive Streamlit & Plotly dashboard uncovering discount-driven margin erosion and shipping lead times.',
    highlights: [
      'Analyzed 9,994 order line items (5,009 orders) identifying -$135.4K net loss from >20% discounting vs. 34.0% avg margin on zero-discount orders.',
      'Benchmarked fulfillment lead times across Standard (5.0d), First Class (2.18d), and Same Day (0.04d) modes.',
      'Built 13 interactive visualizations plus a searchable CSV data explorer.',
    ],
    tags: ['Python', 'Pandas', 'Plotly', 'Streamlit', 'EDA'],
    href: 'https://github.com/Fatin203/superstore-retail-profit-analytics',
    linkLabel: 'View GitHub Repo',
    hasLab: true,
    featured: true,
  },
  {
    id: 'dorkar365',
    title: 'Dorkar365.com — Domestic Travel & Marketplace Platform',
    category: 'Web & Product',
    year: 'Dec 2026',
    summary:
      'Built and launched a multi-vertical web platform for Cox’s Bazar, Bandarban, and domestic travel marketplace services in Bangladesh.',
    highlights: [
      '610+ verified properties with 45–60 minute front-desk room verification and bKash/Nagad checkout flow.',
      'Live coastal tide (Joar-Bhata) and weather telemetry integrated into the landing experience.',
      'Applied structured UX architecture and mobile-first customer journey design.',
    ],
    tags: ['Web Design', 'UX Architecture', 'Digital Strategy', 'Marketplace'],
    href: 'https://dorkar365.com',
    linkLabel: 'Visit dorkar365.com',
    image: './images/dorkar365-home.png',
    featured: true,
  },
  {
    id: 'beehunt',
    title: 'BEE HUNT — Multi-Stage Recruitment & Evaluation Pipeline',
    category: 'Leadership',
    year: '2023 – 2025',
    summary:
      'Designed and led the structured talent selection process for BRAC University Business Club (BIZ BEE) alongside 17+ flagship campus events.',
    highlights: [
      'Built a repeatable evaluation pipeline spanning written exams, panel interviews, and onboarding.',
      'Mentored incoming student cohorts on corporate norms, skill development, and career mapping.',
      'Coordinated logistics & stakeholders for HSBC Business Case Competition 2025 and Biz Verse 2024.',
    ],
    tags: ['Operations', 'Recruitment Design', 'Event Logistics', 'Mentorship'],
  },
  {
    id: 'entrova',
    title: '“The Ethics of AI in Business” — Entrova Edition 1.0',
    category: 'Research',
    year: '2024',
    summary:
      'Authored the lead editorial feature on balancing AI progress with corporate responsibility and co-published Entrova Edition 1.0 for BUEDF.',
    highlights: [
      'Examined governance, accountability, and responsible AI adoption in modern enterprises.',
      'Collaborated across editorial, research, and in-house design teams to ship the print magazine.',
      'Managed digital copywriting and promotional assets for BUEDF event campaigns.',
    ],
    tags: ['AI Ethics', 'Research & Publication', 'Editorial', 'Campaign Design'],
  },
];

const GALLERY_ITEMS = [
  {
    src: './images/event-shorttour.jpg',
    title: 'BIZ BEE Short Tour 2025',
    caption: 'Full organizing committee retreat — the team behind 17+ university events.',
    span: 'large',
  },
  {
    src: './images/event-bizverse.jpg',
    title: 'Biz Verse 2024 — Committee Stage',
    caption: 'National Business Communication Competition logistics & committee wrap-up.',
    span: 'normal',
  },
  {
    src: './images/dorkar365-home.png',
    title: 'Dorkar365.com Live Homepage',
    caption: 'Live Cox’s Bazar & Bandarban travel marketplace with 610+ verified stays.',
    span: 'normal',
  },
];

const KEY_EVENTS = [
  'HSBC Business Case Competition 2025 — Organizing & Logistics (BIZ BEE)',
  'Bank Asia Presents Biz Verse 2024 — Committee Operations & Stakeholder Coordination',
  'Brainics 2023 — Flagship Case Competition Logistics (BIZ BEE)',
  'Uddomi Ami 2023–2024 — Entrepreneurship Event Execution',
  'BEE HUNT Recruitment — Multi-Stage Evaluation & Onboarding Lead',
  'Entrova Edition 1.0 — Lead Feature Author & Co-Publisher (BUEDF)',
];

const SKILL_CARDS = [
  {
    title: 'Supply Chain & Operations',
    icon: Truck,
    items: [
      'Supply Chain Management',
      'Procurement Basics',
      'Lean Six Sigma (White Belt)',
      'Process Improvement',
      'Fulfillment Lead-Time Analysis',
      'Event & Vendor Logistics',
    ],
  },
  {
    title: 'Data Analytics & BI',
    icon: BarChart3,
    items: [
      'Python (Pandas, NumPy)',
      'Plotly & Streamlit',
      'Microsoft Excel (Expert)',
      'Pivot Tables & Dashboards',
      'DBeaver & Data Studio',
      'Exploratory Data Analysis',
    ],
  },
  {
    title: 'Web & Digital Strategy',
    icon: Globe,
    items: [
      'Website Architecture',
      'Marketplace UX Design',
      'Customer Journey Mapping',
      'Digital Marketing',
      'Campaign Copywriting',
      'Poster & Visual Design',
    ],
  },
  {
    title: 'Leadership & Languages',
    icon: Users,
    items: [
      'Cross-Functional Leadership',
      'Team Mentorship',
      'Research & Publication',
      'Bangla (Native)',
      'English (Fluent)',
      'Hindi (Conversational)',
    ],
  },
];

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'involvement', label: 'Involvement' },
  { id: 'skills', label: 'Skills' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('fatin-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return 'dark';
  });

  const [activeNav, setActiveNav] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [lightbox, setLightbox] = useState<{ src: string; title: string; caption: string } | null>(
    null
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('fatin-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Clean scroll-spy for navbar active underline
  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveNav(NAV_ITEMS[i].id);
          return;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((prev) => (prev === msg ? null : prev)), 2600);
  };

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`Copied ${label}: ${value}`);
    } catch {
      showToast(`${label}: ${value}`);
    }
  };

  const visibleProjects =
    projectFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === projectFilter);

  return (
    <div className="site-root">
      {/* Subtle architectural blueprint grid + restrained 3D supply chain network */}
      <div className="bg-blueprint" aria-hidden="true" />
      <SupplyChainScene theme={theme} />

      {/* ================= STICKY NAVBAR ================= */}
      <nav className="site-nav" aria-label="Main navigation">
        <div className="nav-inner">
          <div className="nav-left">
            <a href="#top" className="nav-brand">
              Fatin Ishtihad
            </a>
            <span className="avail-pill">
              <span className="avail-dot" />
              Available for Roles
            </span>
          </div>

          <div className={`nav-right ${mobileMenuOpen ? 'open' : ''}`}>
            <div className="nav-links">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={activeNav === item.id ? 'active' : ''}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="nav-controls">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="icon-btn mono"
                aria-label="LinkedIn"
                title="LinkedIn"
              >
                in
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="icon-btn mono"
                aria-label="GitHub"
                title="GitHub"
              >
                gh
              </a>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
              </button>
              <a href={PROFILE.cvPdf} download className="nav-resume-btn">
                <Download size={14} />
                Resume
              </a>
            </div>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <header id="top" className="hero">
        <div className="hero-inner">
          <div className="hero-copy">
            <div className="hero-kicker">
              <MapPin size={13} />
              <span>DHAKA, BANGLADESH · SCM &amp; MIS</span>
            </div>

            <h1>Fatin Ishtihad</h1>

            <p className="hero-bio">
              Supply Chain Management undergraduate &amp; MIS minor at BRAC University. I combine
              Python data analytics, live web product building, and hands-on club operations to turn
              messy workflows into measurable business impact.
            </p>

            <div className="hero-metrics">
              <div>
                <strong>81/130</strong>
                <span>BBA CREDITS COMPLETED</span>
              </div>
              <div>
                <strong>9,994</strong>
                <span>RETAIL ORDERS ANALYZED</span>
              </div>
              <div>
                <strong>17+</strong>
                <span>FLAGSHIP EVENTS RUN</span>
              </div>
            </div>

            <div className="hero-cta-row">
              <a href={PROFILE.cvPdf} download className="btn-accent">
                <Download size={15} /> Download Resume
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-linkedin"
              >
                <span className="mono" style={{ fontWeight: 700 }}>in</span> LinkedIn
              </a>
              <a href="#contact" className="btn-neutral">
                <Mail size={15} /> Get in Touch
              </a>
            </div>
          </div>

          <div className="hero-portrait-col">
            <div className="portrait-frame">
              <img src={PROFILE.portrait} alt="Fatin Ishtihad" />
              <span className="portrait-tag">DHAKA · SCM &amp; DATA ANALYTICS</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* ================= ABOUT + OPERATING PIPELINE ================= */}
        <section id="about" className="section">
          <div className="section-head">
            <span className="section-kicker">BACKGROUND &amp; APPROACH</span>
            <h2>About Me</h2>
          </div>

          <div className="about-card">
            <p>
              I’m an analytical BBA undergraduate at <strong>BRAC University</strong> majoring in{' '}
              <strong>Supply Chain Management</strong> with a minor in{' '}
              <strong>Management Information Systems (MIS)</strong>. I’m interested in the bridge
              between operational reality and clean data—whether that means uncovering{' '}
              <strong>-$135.4K in discount-driven margin erosion</strong> in Python, shipping a live
              domestic travel marketplace at <strong>Dorkar365.com</strong>, or managing logistics
              for flagship university competitions.
            </p>
            <p>
              Over nearly three years with <strong>BIZ BEE</strong> (Assistant Director of
              Organizing &amp; Management) and <strong>BUEDF</strong> (Senior Executive of Research
              &amp; Publication), I’ve learned to lead cross-functional teams under pressure while
              keeping documentation, communication, and execution tight. I’m currently seeking
              internships or entry-level roles (onsite in Dhaka or remote) in{' '}
              <strong>Supply Chain Analytics, Operations, Procurement, or Data Analysis</strong>.
            </p>

            <div className="about-actions">
              <a href={PROFILE.cvPdf} target="_blank" rel="noreferrer" className="btn-subtle">
                <Download size={14} /> View Full Resume (PDF)
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn-link"
              >
                Explore GitHub <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Grounded 4-Step Supply Chain Operating Pipeline */}
          <div className="pipeline-subhead">
            <Layers size={15} />
            <span>HOW I WORK — DATA TO EXECUTION PIPELINE</span>
          </div>
          <div className="pipeline-grid">
            {PIPELINE_STEPS.map((p) => (
              <div key={p.step} className="pipeline-card">
                <div className="pipe-step mono">
                  {p.step} · {p.code}
                </div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="pipe-tool mono">{p.tool}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= EXPERIENCE & EDUCATION ================= */}
        <section id="experience" className="section">
          <div className="section-head">
            <span className="section-kicker">LEADERSHIP &amp; OPERATIONS</span>
            <h2>Experience &amp; Leadership</h2>
          </div>

          <div className="stack-list">
            {EXPERIENCE.map((exp) => (
              <article key={exp.org} className="entry-card">
                <div className="entry-top">
                  <div>
                    <h3>{exp.role}</h3>
                    <div className="entry-org">
                      {exp.org} · <span>{exp.location}</span>
                    </div>
                  </div>
                  <span className="date-pill mono">{exp.period}</span>
                </div>
                <p className="entry-summary">{exp.summary}</p>
                <ul className="entry-bullets">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="section-head" style={{ marginTop: '3.5rem' }}>
            <span className="section-kicker">ACADEMIC FOUNDATION</span>
            <h2>Education</h2>
          </div>

          <div className="stack-list">
            {EDUCATION.map((edu) => (
              <article key={edu.school} className="entry-card">
                <div className="entry-top">
                  <div>
                    <h3>{edu.degree}</h3>
                    <div className="entry-org">{edu.school}</div>
                  </div>
                  <span className="date-pill mono">{edu.period}</span>
                </div>
                <p className="entry-summary">
                  {edu.focus} — <strong>{edu.badge}</strong>
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ================= FEATURED PROJECTS & INITIATIVES ================= */}
        <section id="projects" className="section">
          <div className="section-head">
            <span className="section-kicker">ANALYTICS, WEB &amp; INITIATIVES</span>
            <h2>Featured Projects &amp; Work</h2>
          </div>

          <div className="filter-bar" role="tablist" aria-label="Filter projects by category">
            {(['All', 'Data Analytics', 'Web & Product', 'Leadership', 'Research'] as ProjectFilter[]).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === cat}
                  className={`filter-pill ${projectFilter === cat ? 'active' : ''}`}
                  onClick={() => setProjectFilter(cat)}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((proj) => (
              <article
                key={proj.id}
                className={`project-card ${proj.hasLab ? 'full-span' : ''} ${
                  proj.featured ? 'featured-card' : ''
                }`}
              >
                {proj.image && (
                  <button
                    type="button"
                    className="project-banner-btn"
                    onClick={() =>
                      setLightbox({
                        src: proj.image!,
                        title: proj.title,
                        caption: proj.summary,
                      })
                    }
                    aria-label={`Inspect ${proj.title} screenshot`}
                  >
                    <img src={proj.image} alt={proj.title} loading="lazy" />
                    <span className="banner-hint mono">Click to expand</span>
                  </button>
                )}

                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-cat">{proj.category}</span>
                    <span className="mono project-year">{proj.year}</span>
                  </div>

                  <div className="project-title-row">
                    <h3>{proj.title}</h3>
                    {proj.href && (
                      <a
                        href={proj.href}
                        target="_blank"
                        rel="noreferrer"
                        className="project-ext-link"
                      >
                        {proj.linkLabel} <ExternalLink size={14} />
                      </a>
                    )}
                  </div>

                  <p className="project-summary">{proj.summary}</p>

                  <ul className="project-highlights">
                    {proj.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  {proj.hasLab && (
                    <div style={{ marginTop: '1.25rem' }}>
                      <SuperstoreLab />
                    </div>
                  )}

                  <div className="tag-row">
                    {proj.tags.map((t) => (
                      <span key={t} className="tag-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================= INVOLVEMENT & GALLERY ================= */}
        <section id="involvement" className="section">
          <div className="section-head">
            <span className="section-kicker">GALLERY &amp; COMMUNITY</span>
            <h2>Field Proof &amp; Campus Involvement</h2>
          </div>

          <div className="photo-grid">
            {GALLERY_ITEMS.map((item) => (
              <button
                type="button"
                key={item.title}
                className={`photo-tile ${item.span === 'large' ? 'photo-large' : ''}`}
                onClick={() => setLightbox(item)}
              >
                <img src={item.src} alt={item.title} loading="lazy" />
                <div className="photo-overlay">
                  <strong>{item.title}</strong>
                  <span>{item.caption}</span>
                </div>
                <span className="photo-hint mono">Click to expand</span>
              </button>
            ))}
          </div>

          <div className="events-subblock">
            <h3>
              <BookOpen size={17} /> Key Flagship Events &amp; Publications
            </h3>
            <ul className="event-list">
              {KEY_EVENTS.map((ev) => (
                <li key={ev}>{ev}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* ================= SKILLS & COMPETENCIES ================= */}
        <section id="skills" className="section">
          <div className="section-head">
            <span className="section-kicker">CAPABILITIES</span>
            <h2>Skills &amp; Competencies</h2>
          </div>

          <div className="skills-grid">
            {SKILL_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.title} className="skill-card">
                  <div className="skill-card-head">
                    <span className="skill-icon">
                      <Icon size={18} />
                    </span>
                    <h3>{card.title}</h3>
                  </div>
                  <div className="skill-pills">
                    {card.items.map((s) => (
                      <span key={s} className="skill-pill">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= CREDENTIALS & CERTIFICATIONS ================= */}
        <section id="credentials" className="section">
          <div className="section-head">
            <span className="section-kicker">PROFESSIONAL VALIDATION</span>
            <h2>Credentials &amp; Certifications</h2>
          </div>

          <div className="stack-list">
            {CERTIFICATIONS.map((c) => (
              <div key={c.title} className="credential-card">
                <div>
                  <h3>{c.title}</h3>
                  <div className="cred-issuer">{c.issuer}</div>
                  <div className="cred-meta mono">
                    {c.meta}
                    {c.credentialId ? ` · Credential ID: ${c.credentialId}` : ''}
                  </div>
                </div>
                <span className="verified-pill">
                  <Award size={13} /> Certified
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CONTACT ================= */}
        <section id="contact" className="section">
          <div className="section-head">
            <span className="section-kicker">GET IN TOUCH</span>
            <h2>Let’s Work Together</h2>
          </div>

          <div className="contact-card">
            <div className="contact-left">
              <h3>Direct Communication</h3>
              <p>
                Open to internships and entry-level roles (onsite in Dhaka or remote) in Supply
                Chain Analytics, Operations, Procurement, and Data Analysis.
              </p>

              <div className="channel-list">
                <div className="channel-row">
                  <div>
                    <span className="channel-label">Email Address</span>
                    <strong>{PROFILE.email}</strong>
                  </div>
                  <div className="channel-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleCopy('Email', PROFILE.email)}
                      aria-label="Copy email"
                      title="Copy email"
                    >
                      <Copy size={14} />
                    </button>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="icon-btn"
                      aria-label="Send email"
                      title="Open mail client"
                    >
                      <Mail size={14} />
                    </a>
                  </div>
                </div>

                <div className="channel-row">
                  <div>
                    <span className="channel-label">Phone / WhatsApp</span>
                    <strong>{PROFILE.phone}</strong>
                  </div>
                  <div className="channel-actions">
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={() => handleCopy('Phone', PROFILE.phone)}
                      aria-label="Copy phone"
                      title="Copy phone"
                    >
                      <Copy size={14} />
                    </button>
                    <a
                      href={PROFILE.phoneHref}
                      className="icon-btn"
                      aria-label="Call phone"
                      title="Call"
                    >
                      <Phone size={14} />
                    </a>
                  </div>
                </div>

                <div className="channel-row">
                  <div>
                    <span className="channel-label">LinkedIn &amp; GitHub</span>
                    <strong>{PROFILE.linkedinLabel} · {PROFILE.githubLabel}</strong>
                  </div>
                  <div className="channel-actions">
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-btn mono"
                      title="LinkedIn"
                    >
                      in
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-btn mono"
                      title="GitHub"
                    >
                      gh
                    </a>
                  </div>
                </div>

                <div className="channel-row">
                  <div>
                    <span className="channel-label">Location</span>
                    <strong>{PROFILE.location}</strong>
                  </div>
                  <span className="channel-badge mono">GMT+6</span>
                </div>
              </div>
            </div>

            <div className="contact-right">
              <div className="ref-card">
                <span className="section-kicker">PROFESSIONAL REFERENCE</span>
                <h4>{REFERENCE.name}</h4>
                <p className="ref-role">
                  {REFERENCE.title}
                  <br />
                  <strong>{REFERENCE.company}</strong>
                </p>
                <div className="ref-links mono">
                  <a href={`tel:${REFERENCE.phone.replace(/\s+/g, '')}`}>{REFERENCE.phone}</a>
                  <a href={`mailto:${REFERENCE.email}`}>{REFERENCE.email}</a>
                </div>
              </div>

              <div className="resume-callout">
                <p>Prefer a 1-page printable summary?</p>
                <a href={PROFILE.cvPdf} download className="btn-accent" style={{ width: '100%', justifyContent: 'center' }}>
                  <Download size={15} /> Download Fatin_Ishtihad_CV.pdf
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-links">
            <a href="#top">Back to top ↑</a>
            <a href="#about">About</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href={PROFILE.cvPdf} download>
              Resume
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          </div>
          <p className="footer-copy">
            © 2026 Fatin Ishtihad · Supply Chain Management &amp; Data Analytics · Built for GitHub
            Pages
          </p>
        </div>
      </footer>

      {/* ================= LIGHTBOX ================= */}
      {lightbox && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-box" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            <img src={lightbox.src} alt={lightbox.title} />
            <div className="lightbox-cap">
              <strong>{lightbox.title}</strong>
              <p>{lightbox.caption}</p>
            </div>
          </div>
        </div>
      )}

      {/* ================= TOAST ================= */}
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Check size={15} className="toast-icon" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
