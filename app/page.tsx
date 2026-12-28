"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Braces, Check, Code2, Database, Download,
  Github, Linkedin, Mail, Menu, Server, Sparkles, Terminal, X, Zap,
  GraduationCap, BriefcaseBusiness, Layers3
} from "lucide-react";

const profile = {
  name: "Abir Mondal",
  email: "abirmondal7864@gmail.com",
  github: "https://github.com/abirmondal7864",
  linkedin: "https://www.linkedin.com/in/abirmondal7864/",
  location: "West Bengal, India",
  graduation: "B.Tech CSE · 2027",
};

const nav = [
  { label: "About", href: "#about" },
  { label: "Stack", href: "#stack" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
];

const capabilities = [
  {
    number: "01",
    icon: Braces,
    title: "Full-stack development",
    description: "Building responsive interfaces and connecting them to reliable APIs, authentication flows and data models.",
    tags: ["React", "Node.js", "Express", "TypeScript"],
  },
  {
    number: "02",
    icon: Server,
    title: "Backend engineering",
    description: "Designing REST APIs, working with relational and document databases, and shipping services to production.",
    tags: ["FastAPI", "PostgreSQL", "MongoDB", "JWT"],
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Applied AI",
    description: "Integrating LLM capabilities into useful applications, with a focus on practical workflows and user outcomes.",
    tags: ["Gemini API", "LLM integration", "Python"],
  },
];

const stackGroups = [
  { title: "Languages", icon: Code2, items: ["Java · DSA", "Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frontend", icon: Braces, items: ["React", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", icon: Server, items: ["Node.js", "Express.js", "FastAPI", "REST APIs", "JWT"] },
  { title: "Databases", icon: Database, items: ["PostgreSQL", "MongoDB", "SQLAlchemy", "Mongoose", "Alembic"] },
  { title: "Tools & delivery", icon: Terminal, items: ["Git", "GitHub Actions", "Docker", "Postman", "Vercel", "Render"] },
];

const projects = [
  {
    number: "01",
    category: "APPLIED AI · FULL STACK",
    name: "AI Career Copilot",
    description: "An AI-powered career assistant that analyzes resumes, identifies skill gaps and turns career goals into actionable next steps.",
    highlights: [
      "Resume parsing and AI-powered analysis",
      "Career readiness scoring and skill-gap insights",
      "Personalized recommendations and learning roadmap",
      "JWT authentication and persistent user data",
    ],
    stack: ["React", "FastAPI", "PostgreSQL", "SQLAlchemy", "Gemini API", "Docker"],
    repo: "https://github.com/abirmondal7864/ai-career-copilot",
    demo: "https://ai-career-copilot-six-plum.vercel.app/",
    featured: true,
    visual: "career",
  },
  {
    number: "02",
    category: "MERN · FINTECH",
    name: "Expense Tracker",
    description: "A full-stack expense management app for tracking transactions, organizing spending and understanding financial activity through analytics.",
    highlights: [
      "JWT-based authentication",
      "Create, update and delete transactions",
      "Category-based summaries and interactive charts",
      "Search, filter and sort transactions",
    ],
    stack: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Chart.js"],
    repo: "https://github.com/abirmondal7864/expense-tracker",
    demo: "https://expense-tracker-xi-blue-21.vercel.app/",
    featured: false,
    visual: "expense",
  },
];

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.75 45L19.25 19L26.75 45" stroke="#e6dcff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M14.5 36.5H24" stroke="#b49aff" strokeWidth="4.2" strokeLinecap="round"/>
        <path d="M34.75 45V19L43.5 35L52.25 19V45" stroke="#e6dcff" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </span>
  );
}

function SectionHeading({ number, eyebrow, title, note }: { number: string; eyebrow: string; title: string; note: string }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow">{number} / {eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <p>{note}</p>
    </div>
  );
}

function ProjectVisual({ kind }: { kind: string }) {
  const career = kind === "career";
  return (
    <div className={`project-screen ${career ? "career-screen" : "expense-screen"}`} aria-label={career ? "Illustrative career dashboard preview" : "Illustrative expense dashboard preview"}>
      <div className="screen-bar">
        <span className="screen-dots"><i/><i/><i/></span>
        <span>{career ? "career-copilot / overview" : "expense-tracker / dashboard"}</span>
        <span className="screen-avatar">A</span>
      </div>
      {career ? (
        <div className="screen-content">
          <div className="screen-sidebar"><b>◈</b><i/><i/><i/><i/></div>
          <div className="screen-main">
            <small>CAREER OVERVIEW</small>
            <h4>Your next move, made clearer.</h4>
            <div className="screen-metrics">
              <div><span>Readiness</span><strong>82<em>/100</em></strong><i className="progress"><b/></i></div>
              <div><span>Skills identified</span><strong>14</strong><label>Across 4 categories</label></div>
            </div>
            <div className="screen-bottom">
              <div><small>SKILL ALIGNMENT</small><p>Frontend <i><b style={{width:"82%"}}/></i></p><p>Backend <i><b style={{width:"68%"}}/></i></p><p>AI / ML <i><b style={{width:"48%"}}/></i></p></div>
              <div><small>RECOMMENDED NEXT STEP</small><strong>Build with intent.</strong><label>Turn a gap into a project.</label></div>
            </div>
          </div>
        </div>
      ) : (
        <div className="expense-preview">
          <small>YOUR FINANCES</small>
          <h4>Monthly overview</h4>
          <div className="balance-card"><span>Tracked balance</span><strong>₹ 24,580</strong><label>Sample dashboard preview</label></div>
          <div className="preview-chart"><div className="chart-head"><span>ACTIVITY</span><span>LAST 6 MONTHS</span></div><div className="preview-bars">{[38,60,47,75,54,88,62,72,46,90,68,80].map((height,index)=><i key={index} style={{height:`${height}%`}}/>)}</div><div className="chart-foot"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span></div></div>
        </div>
      )}
      <span className="screen-caption">CONCEPTUAL UI PREVIEW</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="background-grid" aria-hidden="true"/>
      <div className="ambient ambient-one" aria-hidden="true"/>
      <div className="ambient ambient-two" aria-hidden="true"/>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Abir Mondal home"><BrandMark/><span>ABIR MONDAL</span></a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {nav.map(item => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s connect <ArrowUpRight size={14}/></a>
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero section-wrap" id="top">
        <motion.div className="hero-copy" initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{duration:.65}}>
          <div className="availability"><span/> OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES</div>
          <p className="hero-kicker">Hello, I'm {profile.name.split(" ")[0]}.</p>
          <h1>I build for the<br/><span className="gradient-text">real world<span className="period">.</span></span></h1>
          <p className="hero-description">Full-stack developer exploring applied AI. I turn ideas into useful products by combining thoughtful interfaces, dependable backend systems and practical problem-solving.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore projects <ArrowDownRight size={17}/></a>
            <a className="button button-secondary" href="/resume.pdf" target="_blank" rel="noreferrer">View resume <Download size={16}/></a>
          </div>
          <div className="hero-meta"><span>{profile.location}</span><i/><span>{profile.graduation}</span></div>
        </motion.div>

        <motion.div className="hero-visual" initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.8,delay:.12}}>
          <div className="visual-grid"/>
          <div className="visual-ring ring-one"/><div className="visual-ring ring-two"/>
          <div className="hero-monogram"><span>AM</span><small>BUILD · LEARN · SHIP</small></div>
          <div className="floating-card card-code"><Code2 size={16}/><span><b>Full-stack</b><small>Product development</small></span></div>
          <div className="floating-card card-ai"><Sparkles size={16}/><span><b>Applied AI</b><small>LLM-powered workflows</small></span></div>
          <div className="floating-card card-api"><Server size={16}/><span><b>Backend</b><small>APIs & data systems</small></span></div>
          <div className="visual-index">PORTFOLIO / 2026</div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO DISCOVER</span><ArrowDownRight size={14}/></a>
      </section>

      <section className="quick-facts section-wrap" aria-label="Profile highlights">
        <div><span>01</span><strong>2027</strong><small>Graduating</small></div>
        <div><span>02</span><strong>Full-stack</strong><small>Development focus</small></div>
        <div><span>03</span><strong>Applied AI</strong><small>Area of exploration</small></div>
        <div><span>04</span><strong>200+</strong><small>LeetCode problems</small></div>
      </section>

      <section className="about-section section-wrap" id="about">
        <SectionHeading number="01" eyebrow="ABOUT ME" title="Curious about how things work." note="A computer science student who learns by building, debugging and improving real applications."/>
        <div className="about-grid">
          <div className="about-copy">
            <p>I'm pursuing a <strong>B.Tech in Computer Science and Engineering</strong> at Kalyani Government Engineering College, graduating in 2027.</p>
            <p>I enjoy working across the stack — shaping a user experience, designing the API behind it, modelling data and getting the application deployed. Lately, I've also been exploring how AI can make everyday software more useful.</p>
            <p>My goal is simple: keep strengthening my engineering fundamentals and build software that solves clear problems.</p>
          </div>
          <div className="about-details">
            <div><span><GraduationCap size={15}/> EDUCATION</span><strong>Kalyani Government Engineering College</strong><small>B.Tech · Computer Science & Engineering</small></div>
            <div><span><BriefcaseBusiness size={15}/> CURRENT EXPERIENCE</span><strong>Software Engineer Intern</strong><small>Cinque Network Private Limited</small></div>
            <div><span><Layers3 size={15}/> INTERESTS</span><strong>Full-stack · Backend · Applied AI</strong><small>Systems thinking and product development</small></div>
          </div>
        </div>
      </section>

      <section className="capabilities-section section-wrap" id="stack">
        <SectionHeading number="02" eyebrow="WHAT I WORK ON" title="Engineering, end to end." note="The areas I have explored through projects, internship learning and hands-on practice."/>
        <div className="capability-grid">
          {capabilities.map((item,index) => { const Icon = item.icon; return (
            <motion.article className="capability-card" key={item.number} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.2}} transition={{delay:index*.07}}>
              <div className="capability-top"><span>{item.number}</span><Icon size={19}/></div>
              <h3>{item.title}</h3><p>{item.description}</p>
              <div className="tag-list">{item.tags.map(tag=><span key={tag}>{tag}</span>)}</div>
            </motion.article>
          )})}
        </div>
        <div className="stack-panel">
          <div className="stack-intro"><span className="eyebrow">TECHNICAL TOOLKIT</span><h3>Tools behind the work.</h3><p>Technologies I've used in projects and practical learning.</p></div>
          <div className="stack-groups">
            {stackGroups.map((group,index) => { const Icon = group.icon; return (
              <div className="stack-row" key={group.title}><div className="stack-label"><Icon size={16}/><strong>{group.title}</strong><span>0{index+1}</span></div><div className="stack-items">{group.items.map(item=><span key={item}>{item}</span>)}</div></div>
            )})}
          </div>
        </div>
      </section>

      <section className="projects-section section-wrap" id="work">
        <SectionHeading number="03" eyebrow="SELECTED PROJECTS" title="Built to solve real problems." note="A closer look at two full-stack applications — from the user-facing experience to the backend."/>
        <div className="projects-list">
          {projects.map((project,index) => (
            <motion.article className={`project-card ${project.featured ? "featured" : ""}`} key={project.number} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.55,delay:index*.08}}>
              <div className="project-visual"><ProjectVisual kind={project.visual}/></div>
              <div className="project-info">
                <div className="project-topline"><span>{project.category}</span>{project.featured && <span className="featured-label"><Sparkles size={12}/> FEATURED</span>}</div>
                <h3>{project.name}</h3><p>{project.description}</p>
                <ul className="project-highlights">{project.highlights.map(point=><li key={point}><Check size={14}/>{point}</li>)}</ul>
                <div className="project-stack">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
                <div className="project-links"><a href={project.repo} target="_blank" rel="noreferrer">Source code <Github size={15}/></a><a href={project.demo} target="_blank" rel="noreferrer">Live application <ArrowUpRight size={15}/></a></div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="journey-section section-wrap" id="journey">
        <SectionHeading number="04" eyebrow="EXPERIENCE & LEARNING" title="Progress through practice." note="A few milestones from my academic journey, internships and community contributions."/>
        <div className="timeline">
          <article className="timeline-item current"><span className="timeline-dot"/><div className="timeline-date">DEC 2026 — PRESENT</div><div className="timeline-content"><div className="timeline-title"><h3>Software Engineer Intern</h3><span>CURRENT</span></div><p>Cinque Network Private Limited</p><small>Exploring Qt application development, understanding application structure and building a small project as part of the learning assignment.</small></div></article>
          <article className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">AUG 2025 — SEP 2025</div><div className="timeline-content"><h3>Java Developer Intern</h3><p>Pinnacle Labs</p><small>Built Flight Booking and Library Management command-line applications using Core Java, file I/O, CSV persistence, CRUD workflows and OOP principles.</small></div></article>
          <article className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">JUL 2025 — AUG 2025</div><div className="timeline-content"><h3>Open Source Contributor</h3><p>Open Source Connect India · NotesVault</p><small>Fixed a dashboard UI overflow issue with a CSS layout correction. Contributed merged Pull Request #869.</small></div></article>
          <article className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">CERTIFICATIONS & LEARNING</div><div className="timeline-content"><h3>AI Agent Development</h3><p>Google Skills · IBM</p><small>Engineer AI Agents with Agent Development Kit (ADK) — Google Skills; Build an AI Agent — IBM.</small></div></article>
          <article className="timeline-item"><span className="timeline-dot"/><div className="timeline-date">2023 — 2027</div><div className="timeline-content"><h3>B.Tech — Computer Science & Engineering</h3><p>Kalyani Government Engineering College</p><small>CGPA: 7.6 / 10.0 · Coursework includes DSA, OOP, DBMS, Operating Systems and Computer Networks.</small></div></article>
        </div>
        <div className="learning-strip"><div><Zap size={16}/><strong>Problem solving</strong></div><span>200+ problems solved on LeetCode</span><a href="https://leetcode.com/" target="_blank" rel="noreferrer">Practice profile <ArrowUpRight size={13}/></a></div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel">
          <div className="contact-orb"/>
          <div className="contact-content"><span className="eyebrow">05 / GET IN TOUCH</span><h2>Let's build something<br/><span className="gradient-text">meaningful.</span></h2><p>I'm interested in software engineering opportunities, collaborative projects and conversations about building useful technology.</p>
            <div className="hero-actions"><a className="button button-primary" href={`mailto:${profile.email}`}>Say hello <Mail size={16}/></a><a className="button button-secondary" href={profile.linkedin} target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={16}/></a></div>
          </div>
          <div className="contact-mark"><span>AM</span><small>OPEN TO WHAT'S NEXT</small></div>
        </div>
      </section>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#top"><BrandMark/><span>ABIR MONDAL</span></a>
        <span className="footer-note">Designed & built with intent.</span>
        <div className="footer-links"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={17}/></a></div>
        <span className="copyright">© {new Date().getFullYear()} Abir Mondal</span>
      </footer>
    </main>
  );
}
