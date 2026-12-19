'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useTheme } from './ThemeProvider';

// Portfolio Data
const experienceData = [
  {
    id: 1,
    company: "DossierNexus",
    role: "Software Development Engineer Intern",
    roleSubtitle: "Backend & AI Analytics Copilot",
    duration: "May 2026 – July 2026 • Remote",
    type: "Internship",
    description: "Built scalable backend services, engineered real-time analytics platforms, and developed an AI-powered Analytics Copilot using Claude AI and LLMs.",
    techStack: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "React", "Claude AI", "SSE", "WebSockets"],
    achievements: [
      "Built scalable backend services and full-stack features using Node.js, Express.js, PostgreSQL, Sequelize, and React, designing production-ready REST APIs with a clean, layered architecture.",
      "Engineered a real-time analytics platform by designing pre-aggregated PostgreSQL schemas and event-driven data pipelines using Server-Sent Events (SSE) and WebSockets for low-latency dashboards.",
      "Developed an AI-powered Analytics Copilot using Claude AI and LLMs, implementing SQL generation, visualization, and business insights through prompt engineering and metadata-driven schema mapping."
    ],
    learnings: [
      "Layered, clean architecture in Node/Express ensures maintainability and scalability when expanding API surfaces.",
      "Pre-aggregating database schemas and streaming real-time updates via SSE/WebSockets significantly reduces query load and dashboard latency.",
      "Leveraging LLMs for natural language to SQL translation requires robust prompt engineering and exact schema mapping metadata to guarantee query safety."
    ],
    badge: "DN"
  },
  {
    id: 2,
    company: "ETHER-X Hackathon",
    role: "AI Engineer",
    roleSubtitle: "AI-Based Web Application Firewall",
    duration: "Feb 2026 • Hackathon Project",
    type: "1st Prize Winner 🏆",
    description: "Built an AI-powered Web Application Firewall using DistilBERT to detect malicious HTTP requests and cyber attacks.",
    techStack: ["Python", "DistilBERT", "Transformers", "Machine Learning", "Cybersecurity"],
    achievements: [
      "Secured First Prize at ETHER-X Hackathon 2026 for building a Transformer-based Web Application Firewall using DistilBERT to detect SQL injection, XSS, and other attacks in real-time HTTP traffic.",
      "Built a transformer-based HTTP anomaly detection system.",
      "Used Masked Language Modeling (MLM) for threat detection.",
      "Detected SQL injection, XSS, and command injection attacks.",
      "Developed real-time request monitoring and scoring pipelines."
    ],
    learnings: [
      "Applying transformer models directly to HTTP request text streams is incredibly fast and powerful.",
      "MLM allows the firewall to generalize threats better than classic signatures or regex rules.",
      "Deploying ML pipelines to real-time network streams requires high-throughput data processing to avoid latency issues."
    ],
    badge: "EX"
  },
  {
    id: 3,
    company: "ReLive",
    role: "Full Stack Developer",
    roleSubtitle: "Digital Memory Journal",
    duration: "Oct 2025 • Remote",
    type: "Project",
    description: "Developed a digital journaling platform where users can save memories using photos, audio, and stories.",
    techStack: ["Next.js", "TypeScript", "Supabase", "Cloudinary", "Tailwind CSS", "Vercel", "Render"],
    achievements: [
      "Built a full-stack digital memory journal featuring a vintage-style timeline, Polaroid-style gallery, and mood tracking with secure authentication and row-level data protection.",
      "Implemented rich media uploads for photos and audio with optimized cloud storage, tag-based organization, location tracking, and an 'On This Day' feature to resurface past memories."
    ],
    learnings: [
      "Integrating multi-media storage requires handling slow uploads with smooth UI loading and optimistic states.",
      "Handling media securely means setting fine-grained security policies on storage buckets.",
      "Creating intuitive journaling logs requires robust local storage caching and state sync."
    ],
    badge: "RL"
  },
  {
    id: 4,
    company: "AgriConnect",
    role: "Full Stack Developer",
    roleSubtitle: "Agricultural Marketplace",
    duration: "July 2025 • Project",
    type: "Project",
    description: "Built a full-stack agricultural marketplace platform connecting farmers and consumers directly.",
    techStack: ["React 19", "TypeScript", "Express.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    achievements: [
      "Built a full-stack agricultural marketplace connecting farmers and consumers directly, implementing JWT + Google OAuth authentication, role-based access control, and scalable REST APIs.",
      "Designed a Supabase PostgreSQL relational database with digital wallet tracking, order lifecycle automation using Node-cron, and interactive React dashboards for analytics and sales."
    ],
    learnings: [
      "Designing robust database schemas with proper foreign keys and triggers is critical for complex transactional platforms.",
      "Integrating Google OAuth alongside local JWT authentication requires clean routing and token validation pipelines.",
      "Cron jobs running in the background are perfect for order lifecycle management and pending balance settlements."
    ],
    badge: "AC"
  },
  {
    id: 5,
    company: "CREATE 2024",
    role: "Embedded & ML Developer",
    roleSubtitle: "Smart Sign Glove",
    duration: "Dec 2024 • National Competition",
    type: "1st Prize Winner 🏆",
    description: "Developed an IoT gesture recognition glove combining Arduino, sensors, and machine learning to translate sign language gestures in real-time.",
    techStack: ["Arduino", "Embedded C", "8051", "Sensors", "Machine Learning"],
    achievements: [
      "Secured First Prize in the 3rd National Level Technical Project Competition-cum-Conference CREATE 2024 for the project 'Smart Sign Glove for Disabled People'.",
      "Developed hardware integration using Arduino, 8051, accelerometers, gyroscopes, and flex sensors.",
      "Built a real-time gesture recognition machine learning pipeline to translate sign gestures to text/speech."
    ],
    learnings: [
      "Combining hardware sensors with software ML requires filtering out raw signal noise using moving average filters.",
      "Low-power microcontrollers (8051) have constrained memory, requiring optimized memory usage in C code.",
      "Collaborating with non-technical users to calibrate gestures is essential for system accuracy and usability."
    ],
    badge: "SG"
  }
];

const achievementsData = [
  {
    title: "1st Prize - ETHER-X Hackathon",
    date: "Feb 2026",
    desc: "Secured First Prize at ETHER-X Hackathon 2026 for building a Transformer-based Web Application Firewall using DistilBERT to detect SQL injection, XSS, and other attacks in real-time HTTP traffic.",
    url: "https://github.com/saran2006psg",
    icon: (
      <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
      </svg>
    )
  },
  {
    title: "First Prize - CREATE 2024",
    date: "Dec 2024",
    desc: "Secured First Prize in the 3rd National Level Technical Project Competition CREATE 2024 for developing a Smart Sign Glove with IoT sensors and real-time gesture recognition ML.",
    url: "#",
    icon: (
      <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 006 18h6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25V4.5m0 15v2.25M4.5 12H2.25m19.5 0h-2.25m-14.85-6.364l1.591 1.591m11.314 11.314l1.591 1.591m-1.591-11.314l-1.591 1.591m-11.314 11.314l-1.591 1.591" />
      </svg>
    )
  },
  {
    title: "Infinitum Helpdesk",
    date: "2025 - 2026",
    desc: "Developed the official helpdesk management system for Infinitum, streamlining participant registration, kit distribution, payment tracking, and real-time operations.",
    url: "#",
    icon: (
      <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.109A11.386 11.386 0 0110.089 21c-2.902 0-5.54-1.088-7.54-2.881M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "CodeNvibe Developer",
    date: "2024 - 2025",
    desc: "Built responsive frontend and admin interfaces, collaborating with cross-functional teams to deliver production-ready user experiences.",
    url: "#",
    icon: (
      <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25M19.5 3H4.5A1.5 1.5 0 003 4.5v10.5A1.5 1.5 0 004.5 16h15a1.5 1.5 0 001.5-1.5V4.5A1.5 1.5 0 0019.5 3z" />
      </svg>
    )
  }
];

const projectsData = [
  {
    title: "AI Contract Risk Scanner",
    category: "AI & Machine Learning",
    desc: "Built a RAG pipeline with SentenceTransformers and Pinecone (9,447 clauses) for risk classification across 12 contract types. Fine-tuned RoBERTa on CUAD using LoRA, deployed on Modal with a contract Q&A chatbot analyzing in under 30s.",
    tech: ["FastAPI", "React/Vite", "Pinecone", "LLaMA-3", "LoRA", "Modal"],
    githubUrl: "https://github.com/saran2006psg/ContractRiskAnalyzer",
    liveUrl: "https://contract-risk-analyzer-sepia.vercel.app/",
    gradient: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
  },
  {
    title: "AgriConnect",
    category: "Full Stack Marketplace",
    desc: "Built a full-stack agricultural marketplace connecting farmers and consumers directly, implementing JWT + Google OAuth authentication, role-based access control, wallet tracking, and cron order lifecycle automation.",
    tech: ["React 19", "TypeScript", "Express.js", "Supabase", "PostgreSQL", "Tailwind CSS"],
    githubUrl: "https://github.com/saran2006psg/aggriconnect",
    liveUrl: "https://aggriconnect.vercel.app",
    gradient: "linear-gradient(135deg, #052e16 0%, #14532d 100%)"
  },
  {
    title: "ReLive – Digital Memory Journal",
    category: "Full Stack Web",
    desc: "Built a full-stack digital memory journal featuring a vintage-style timeline, Polaroid-style gallery, and mood tracking with secure authentication, row-level data protection, and Cloudinary media uploads.",
    tech: ["Next.js", "TypeScript", "Supabase", "Cloudinary", "Vercel", "Render"],
    githubUrl: "https://github.com/saran2006psg/relive-digital-memory-journal",
    liveUrl: "https://relive-digital-memory-journal.vercel.app/",
    gradient: "linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)"
  },
  {
    title: "Smart Sign Glove",
    category: "Embedded Systems & IoT",
    desc: "First Prize-winning gesture recognition system combining IoT sensors (flex sensors, accelerometers, gyroscopes) with machine learning to translate sign language gestures in real-time.",
    tech: ["Arduino", "Embedded C", "8051", "Sensors", "Machine Learning"],
    githubUrl: "",
    liveUrl: "",
    gradient: "linear-gradient(135deg, #3b0764 0%, #581c87 100%)"
  }
];

const email = 'saranpsg2006@gmail.com';

function scrollColumns(container: HTMLDivElement, step: number) {
  const [first, second] = container.querySelectorAll<HTMLElement>('.column');
  container.scrollBy({ left: step * (second.offsetLeft - first.offsetLeft) });
}

export default function NoahPortfolio() {
  const { theme, toggleTheme } = useTheme();
  const [copyStatus, setCopyStatus] = useState('Copy email');
  const resetCopy = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [selectedJob, setSelectedJob] = useState<typeof experienceData[0] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const columnsOuterRef = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => () => clearTimeout(resetCopy.current), []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select email to copy');
    }
    clearTimeout(resetCopy.current);
    resetCopy.current = setTimeout(() => setCopyStatus('Copy email'), 3000);
  };

  useEffect(() => {
    if (selectedJob) dialog.current?.showModal();
  }, [selectedJob]);

  useEffect(() => {
    const container = columnsOuterRef.current!;
    const update = () => {
      const start = container.scrollLeft <= 1;
      const end = container.scrollWidth - container.clientWidth - container.scrollLeft <= 1;
      setEdges(old => old.start === start && old.end === end ? old : { start, end });
    };
    const observer = new ResizeObserver(update);
    observer.observe(container);
    observer.observe(container.firstElementChild!);
    container.addEventListener('scroll', update);
    const onKey = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const step = event.key === 'ArrowLeft' ? -1 : 1;
      if (dialog.current?.open) {
        setSelectedJob(job => job && (experienceData[experienceData.indexOf(job) + step] ?? job));
      } else {
        scrollColumns(container, step);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      observer.disconnect();
      container.removeEventListener('scroll', update);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  return (
    <div id="portfolio-content" className="site">
      {/* Site Header */}
      <header className="site-header border-b border-black/[0.06] dark:border-white/[0.06]">
        <div className="flex items-center gap-3">
          <h1 className="site-title font-mono uppercase tracking-widest text-[#111] dark:text-[#f0f0f0] font-semibold">
            Saran M
          </h1>
          <div className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-[11px] font-mono font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Opportunities</span>
          </div>
        </div>

        {/* Navigation Arrows & Controls */}
        <div className="nav-arrows flex items-center gap-2">
          <a
            href="https://linkedin.com/in/saranpsg"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-arrow !w-auto px-2.5 gap-1.5 text-xs font-mono font-medium"
            aria-label="View LinkedIn profile"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <span className="hidden md:inline">LinkedIn</span>
          </a>

          <button
            className="nav-arrow"
            onClick={toggleTheme}
            aria-label="Dark mode" aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? (
              // Sun
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <line x1="12" y1="1" x2="12" y2="3" />
                <line x1="12" y1="21" x2="12" y2="23" />
                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                <line x1="1" y1="12" x2="3" y2="12" />
                <line x1="21" y1="12" x2="23" y2="12" />
                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
              </svg>
            ) : (
              // Moon
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <button
            className="nav-arrow"
            onClick={() => scrollColumns(columnsOuterRef.current!, -1)}
            disabled={edges.start}
            aria-label="Previous column"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15,18 9,12 15,6" />
            </svg>
          </button>

          <button
            className="nav-arrow"
            onClick={() => scrollColumns(columnsOuterRef.current!, 1)}
            disabled={edges.end}
            aria-label="Next column"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9,18 15,12 9,6" />
            </svg>
          </button>
        </div>
      </header>

      <nav className="section-links" aria-label="Portfolio sections">
        <a href="#about">About</a>
        <a href="#career">Career</a>
        <a href="#projects">Projects</a>
        <a href="#awards">Awards</a>
      </nav>
      <div
        ref={columnsOuterRef}
        className="columns-outer"
      >
        <div className="columns-inner">

          {/* COLUMN 1: About me */}
          <div className="column" tabIndex={-1} id="about">
            <div className="about-card card h-full">
              <div className="card-label">
                <h2 className="col-tab">About me</h2>
              </div>

              <div className="about-scroll">
                <div className="about-body">
                  <div className="about-photo-wrap">
                    <Image
                      src="/projects/saran.jpeg"
                      alt="Saran M"
                      fill
                      sizes="(max-width: 600px) 100vw, 480px"
                      className="about-photo"
                      preload
                    />
                  </div>

                  <h2 className="bio-heading">
                    Hi, I’m Saran. I build AI tools and full-stack apps.
                  </h2>
                  <p className="bio-para">
                    I study computer science with a focus on AI and machine learning.
                    My projects include a contract scanner that flags risky clauses
                    and a glove that translates gestures into speech.
                  </p>

                  <a className="email-link" href={`mailto:${email}`}>{email}</a>
                  <div className="grid grid-cols-3 gap-2 my-4 p-3 rounded-xl bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.06] dark:border-white/[0.06] text-center">
                    <div>
                      <div className="text-sm font-mono font-bold text-foreground">8.59</div>
                      <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mt-0.5">CGPA (AIML)</div>
                    </div>
                    <div className="border-x border-black/[0.06] dark:border-white/[0.06]">
                      <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">2x</div>
                      <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mt-0.5">1st Prize</div>
                    </div>
                    <div>
                      <div className="text-sm font-mono font-bold text-foreground">5+</div>
                      <div className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider mt-0.5">AI Projects</div>
                    </div>
                  </div>

                  {/* Social Buttons Row */}
                  <div className="social-row">
                    <a
                      href="https://github.com/saran2006psg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn social-icon-btn"
                      aria-label="Visit GitHub Profile"
                    >
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
                      </svg>
                    </a>
                    <a
                      href="https://linkedin.com/in/saranpsg"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-btn social-icon-btn"
                      aria-label="Visit LinkedIn Profile"
                    >
                      <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                    <button
                      onClick={handleCopyEmail}
                      className="social-btn font-mono"
                    >
                      <span aria-live="polite">{copyStatus}</span>
                    </button>
                  </div>
                </div>

                {/* About Metadata Rows */}
                <div className="about-meta border-t border-black/[0.06] dark:border-white/[0.06]">
                  <div className="meta-row">
                    <span className="meta-label">Role</span>
                    <span className="meta-val">CS Student (AIML) & Full-Stack Developer</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Focus</span>
                    <span className="meta-val">AI/ML, RAG pipelines, SLM Fine-tuning, Backend APIs</span>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Education</span>
                    <div className="meta-val flex flex-col gap-1.5">
                      <div>
                        <strong className="text-xs font-semibold">PSG College of Technology</strong>
                        <div className="text-[11px] text-muted-foreground leading-normal mt-0.5">
                          B.E. Computer Science (AIML) • CGPA: 8.59<br />
                          Expected 2027 • Coimbatore, India
                        </div>
                      </div>
                      <div className="border-t border-black/[0.03] dark:border-white/[0.03] pt-1">
                        <strong className="text-xs font-semibold">Nachimuthu Polytechnic College</strong>
                        <div className="text-[11px] text-muted-foreground leading-normal mt-0.5">
                          Diploma in Electrical & Electronics Engg. • CGPA: 9.73<br />
                          2021 – 2024 • Tamil Nadu, India
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label font-mono">Skills</span>
                    <div className="meta-val text-xs space-y-1">
                      <div><strong>Languages:</strong> Python, JavaScript, TypeScript</div>
                      <div><strong>Frameworks/Tech:</strong> Node.js, Express.js, React, Next.js, FastAPI, Docker, Git</div>
                      <div><strong>Databases:</strong> PostgreSQL, SQL, Supabase</div>
                      <div><strong>Hardware (Basics):</strong> Arduino, 8051, Sensors</div>
                      <div><strong>Soft Skills:</strong> Problem-Solving, Teamwork, Leadership</div>
                    </div>
                  </div>
                  <div className="meta-row">
                    <span className="meta-label">Location</span>
                    <span className="meta-val">Tamil Nadu, India</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 2: Career Journey (Timeline) */}
          <div className="column" tabIndex={-1} id="career">
            <div className="career-card card h-full" style={{ position: 'relative' }}>
              <div className="card-label">
                <h2 className="col-tab">Career Journey</h2>
              </div>

              <div className="projects-scroll">
                {experienceData.map(job => (
                  <button key={job.id} className="job-card" aria-haspopup="dialog"
                    onClick={() => setSelectedJob(job)}>
                    <span className="job-meta">{job.duration.split('•')[0]} · {job.type}</span>
                    <strong>{job.company}</strong>
                    <span>{job.role}</span>
                    <span className="job-topic">{job.roleSubtitle} ↗</span>
                  </button>
                ))}
              </div>

              <dialog ref={dialog} className="job-modal" aria-labelledby="job-title"
                onClose={() => setSelectedJob(null)}
                onClick={event => {
                  if (event.target === event.currentTarget) dialog.current?.close();
                }}>
                {selectedJob && (
                  <>
                      <div className="job-modal-body" key={selectedJob.id}>
                        <div className="flex items-center gap-3 mb-4">
                          <div className="job-modal-logo flex items-center justify-center font-mono font-bold text-sm text-foreground/80 bg-black/[0.05] dark:bg-white/[0.08] border border-black/[0.06] dark:border-white/[0.08]">
                            {selectedJob.badge}
                          </div>
                          <div>
                            <h3 id="job-title" className="job-modal-title">{selectedJob.role}</h3>
                            <div className="job-modal-meta font-mono tracking-widest text-[#999] dark:text-[#555] text-xs">
                              {selectedJob.company} • {selectedJob.duration}
                            </div>
                          </div>
                        </div>

                        <p className="job-modal-desc font-sans text-[#666] dark:text-[#999] text-sm leading-relaxed mt-4">
                          {selectedJob.description}
                        </p>

                        {/* Tech Stack List */}
                        <div className="job-modal-section mt-4">
                          <h4 className="job-modal-section-title uppercase tracking-widest font-bold text-xs text-[#999] dark:text-[#555] mb-2">
                            Technologies Used
                          </h4>
                          <div className="flex flex-wrap gap-1.5">
                            {selectedJob.techStack.map((tech, i) => (
                              <span
                                key={i}
                                className="font-mono text-[10px] px-2.5 py-1 rounded bg-[#f0f0f0] dark:bg-[#2a2a2c] text-[#111] dark:text-[#f0f0f0]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Achievements / Key Items */}
                        <div className="job-modal-section mt-6">
                          <h4 className="job-modal-section-title uppercase tracking-widest font-bold text-xs text-[#999] dark:text-[#555] mb-3">
                            Key Deliverables & Actions
                          </h4>
                          <ul className="job-modal-list">
                            {selectedJob.achievements.map((ach, i) => (
                              <li key={i}>{ach}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Things Learned Section */}
                        <div className="job-modal-section mt-6">
                          <h4 className="job-modal-section-title uppercase tracking-widest font-bold text-xs text-[#999] dark:text-[#555] mb-3">
                            Things I Learned
                          </h4>
                          <ul className="job-modal-list">
                            {selectedJob.learnings.map((learn, i) => (
                              <li key={i} className="italic text-[#666] dark:text-[#999]">{learn}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* Modal Footer Controls */}
                      <footer className="job-modal-nav border-t border-black/[0.06] dark:border-white/[0.06]">
                        <button
                          className="job-modal-nav-btn"
                          onClick={() => setSelectedJob(experienceData[experienceData.indexOf(selectedJob) - 1])}
                          disabled={experienceData.findIndex(j => j.id === selectedJob.id) === 0}
                          aria-label="Previous job"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="15,18 9,12 15,6" />
                          </svg>
                        </button>

                        <button className="job-modal-close uppercase" onClick={() => dialog.current?.close()}>
                          Close
                        </button>

                        <button
                          className="job-modal-nav-btn"
                          onClick={() => setSelectedJob(experienceData[experienceData.indexOf(selectedJob) + 1])}
                          disabled={experienceData.findIndex(j => j.id === selectedJob.id) === experienceData.length - 1}
                          aria-label="Next job"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="9,18 15,12 9,6" />
                          </svg>
                        </button>
                      </footer>
                  </>
                )}
              </dialog>
            </div>
          </div>

          {/* COLUMN 3: Featured Projects */}
          <div className="column" tabIndex={-1} id="projects">
            <div className="col-outer card h-full">
              <div className="card-label">
                <h2 className="col-tab">Featured Projects</h2>
              </div>

              {/* Projects card grid layout */}
              <div className="projects-card-scroll">
                <div className="flex flex-col gap-3">
                  {projectsData.map((project, index) => (
                    <div
                      key={index}
                      className="proj-card"
                    >
                      {/* Premium aesthetic card mockup gradient placeholder */}
                      <div className="proj-card-media-wrap" style={{ background: project.gradient, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <div className="p-4 text-center">
                          <span className="text-white/90 uppercase tracking-widest text-[9px] font-mono block mb-1">
                            {project.category}
                          </span>
                        </div>
                      </div>

                      <div className="proj-card-body">
                        <div className="proj-card-text">
                          <h3 className="proj-card-title text-black dark:text-[#f0f0f0]">{project.title}</h3>
                          <p className="proj-card-desc text-xs text-[#666] dark:text-[#999]">
                            {project.desc}
                          </p>
                        </div>

                        <div className="flex flex-wrap gap-1 my-1">
                          {project.tech.slice(0, 4).map((tech, i) => (
                            <span
                              key={i}
                              className="font-mono text-[9px] px-1.5 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.04] text-[#666] dark:text-[#999] border border-black/[0.05] dark:border-white/[0.05]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="proj-card-meta flex justify-between items-center mt-2 border-t border-black/[0.06] dark:border-white/[0.06] pt-2">
                          <div className="flex gap-2">
                            {project.githubUrl && (
                              <a
                                href={project.githubUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded bg-black/[0.04] dark:bg-white/[0.06] hover:bg-black/[0.08] dark:hover:bg-white/[0.12] transition-colors border border-black/[0.06] dark:border-white/[0.06]"
                              >
                                <span>GITHUB</span>
                                <span>↗</span>
                              </a>
                            )}
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10.5px] font-mono font-semibold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors border border-emerald-500/20"
                              >
                                <span>LIVE DEMO</span>
                                <span>↗</span>
                              </a>
                            )}
                            {!project.githubUrl && !project.liveUrl && (
                              <span className="text-[10.5px] font-mono font-semibold text-muted-foreground px-2 py-0.5">
                                COMPLETED
                              </span>
                            )}
                          </div>
                          <span className="proj-card-arrow">↗</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* COLUMN 4: Hackathons & Open Source Achievements */}
          <div className="column" tabIndex={-1} id="awards">
            <div className="col-outer card h-full">
              <div className="card-label">
                <h2 className="col-tab">Achievements & Releases</h2>
              </div>

              {/* Scrollable list matching Noah's Open Source */}
              <div className="projects-scroll">
                <div className="projects-list projects-list--top mt-4">
                  {achievementsData.map((item, index) => (
                    <a
                      key={index}
                      href={item.url === '#' ? undefined : item.url}
                      target={item.url === '#' ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className="project-row"
                    >
                      <div className="project-row-left">
                        <div className="project-icon bg-black/[0.03] dark:bg-white/[0.03] border border-black/[0.05] dark:border-white/[0.05] flex items-center justify-center">
                          {item.icon}
                        </div>
                      </div>

                      <div className="project-row-body">
                        <div className="project-row-header">
                          <h3 className="project-title font-semibold text-black dark:text-[#f0f0f0]">
                            {item.title}
                          </h3>
                          <span className="project-date font-mono">{item.date}</span>
                        </div>
                        <p className="project-desc font-sans text-xs text-[#666] dark:text-[#999] leading-relaxed">
                          {item.desc}
                        </p>
                        {item.url !== '#' && (
                          <p className="project-url font-mono text-[9.5px] text-[#999] tracking-wider mt-1">
                            {item.url.replace("https://", "")}
                          </p>
                        )}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
