import React, { useEffect, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Download,
  Github, Linkedin, Mail, MapPin, Menu, Moon, Sun, X, GraduationCap,
  ExternalLink, Heart, Layers3, Database, Terminal, Award
} from "lucide-react";

const profile = {
  name: "Sandhya Chappidi",
  role: "Java Full Stack Developer",
  email: "chappidisandhyareddy@gmail.com",
  phone: "+91 7013069679",
  location: "Andhra Pradesh, India",
  linkedin: "https://linkedin.com/in/sandhya-reddy-c29",
  github: "https://github.com/Chappidi-Sandhya-29"
};

const skillGroups = [
  { title: "Programming", icon: Terminal, items: ["Java"] },
  { title: "Frontend", icon: Code2, items: ["HTML", "CSS", "JavaScript", "React.js"] },
  { title: "Backend & Frameworks", icon: Layers3, items: ["Spring Boot", "Hibernate", "Microservices", "REST APIs"] },
  { title: "Database", icon: Database, items: ["MySQL"] },
  { title: "Tools", icon: BriefcaseBusiness, items: ["IntelliJ IDEA", "Eclipse", "VS Code", "Git", "GitHub", "Jira", "Figma", "Antigravity"] }
];

const projects = [
  {
    number: "01",
    title: "Hospital Management System",
    type: "Full Stack Application",
    description: "A full-stack application designed to streamline hospital operations and manage patients, doctors, appointments, and medical records.",
    details: [
      "Built and integrated RESTful APIs between a React.js frontend and Spring Boot backend.",
      "Implemented CRUD operations with MySQL for reliable data management.",
      "Tested and debugged APIs for data retrieval, submission, updates, and deletion."
    ],
    stack: ["Java", "Spring Boot", "React.js", "REST APIs", "MySQL"],
    icon: "✚"
  },
  {
    number: "02",
    title: "Expense Tracker",
    type: "Financial Management Application",
    description: "A financial management application to track income and expenses with category-based data management and an interactive dashboard.",
    details: [
      "Created backend REST APIs using Java and Spring Boot.",
      "Integrated MySQL through Spring Data JPA and Hibernate.",
      "Built a dashboard displaying balance, income, expenses, and budget information."
    ],
    stack: ["Spring Boot", "Spring Data JPA", "Hibernate", "MySQL", "HTML", "CSS", "JavaScript"],
    icon: "₹"
  }
];

const navItems = ["Home", "About", "Skills", "Projects", "Experience", "Contact"];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id.charAt(0).toUpperCase() + entry.target.id.slice(1));
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Sandhya home">
          <span className="brand-mark">S<span>.</span></span>
          <span className="brand-name">SANDHYA<span> / PORTFOLIO</span></span>
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <a key={item} className={active === item ? "nav-link active" : "nav-link"}
              href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
        </nav>
        <div className="top-actions">
          <button className="icon-btn theme-btn" onClick={() => setDark(!dark)} aria-label="Toggle theme">
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a className="nav-cta" href={`mailto:${profile.email}`}>Let's talk <ArrowUpRight size={15} /></a>
          <button className="icon-btn menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> OPEN TO OPPORTUNITIES</div>
            <h1>Building digital<br /><span className="gradient-text">experiences</span> with<br />purpose.</h1>
            <p className="hero-intro">Hi, I'm <strong>Sandhya Chappidi</strong> — a Java Full Stack Developer who enjoys creating useful web applications, from clean user interfaces to dependable backend systems.</p>
            <div className="hero-actions">
              <a className="primary-btn" href="#projects">Explore my work <ArrowRight size={17} /></a>
              <a className="secondary-btn" href="/Sandhya_Chappidi_Resume.pdf" target="_blank" rel="noreferrer"><Download size={16} /> View resume</a>
            </div>
            <div className="social-row">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
            <div className="code-card">
              <div className="code-top"><div className="window-dots"><i /><i /><i /></div><span>developer.java</span><span className="code-live">● LIVE</span></div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="syntax-purple">public class</span> <span className="syntax-blue">Developer</span> {"{"}</div>
                <div><span className="line-no">02</span>&nbsp;&nbsp;<span className="syntax-purple">String</span> name = <span className="syntax-green">"Sandhya"</span>;</div>
                <div><span className="line-no">03</span>&nbsp;&nbsp;<span className="syntax-purple">String</span> role = <span className="syntax-green">"Full Stack"</span>;</div>
                <div><span className="line-no">04</span>&nbsp;&nbsp;<span className="syntax-purple">boolean</span> learning = <span className="syntax-orange">true</span>;</div>
                <div className="code-gap"><span className="line-no">05</span></div>
                <div><span className="line-no">06</span>&nbsp;&nbsp;<span className="syntax-purple">void</span> <span className="syntax-blue">build</span>() {"{"}</div>
                <div><span className="line-no">07</span>&nbsp;&nbsp;&nbsp;&nbsp;create(<span className="syntax-green">"impactful apps"</span>);</div>
                <div><span className="line-no">08</span>&nbsp;&nbsp;{"}"}</div>
                <div><span className="line-no">09</span>{"}"}</div>
              </div>
              <div className="code-footer"><span><span className="status-dot" /> Java</span><span>UTF-8</span><span>Ln 09, Col 1</span></div>
            </div>
            <div className="floating-chip chip-top"><Code2 size={16} /> Frontend + Backend</div>
            <div className="floating-chip chip-bottom"><span className="chip-spark">✦</span> Always learning</div>
            <div className="hero-caption">Turning ideas into working applications.</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading kicker="A LITTLE ABOUT ME" title={<>Curious mind.<br /><span className="muted-title">Practical builder.</span></>} />
          <div className="about-grid">
            <div className="about-lead"><span className="quote-mark">“</span><p>I enjoy bringing ideas to life through code — connecting thoughtful frontend experiences with backend functionality that works reliably.</p></div>
            <div className="about-details">
              <p className="body-copy">I'm a B.Tech graduate in Information Technology with a strong interest in Java Full Stack Development. I work with Java, Spring Boot, React.js, JavaScript, and MySQL, and enjoy learning by building real-world applications.</p>
              <p className="body-copy">I completed a Java Programming internship at VaultofCodes, where I strengthened my Core Java, OOP, problem-solving, and debugging skills through hands-on assignments.</p>
              <div className="quick-facts">
                <div><MapPin size={16} /><span>{profile.location}</span></div>
                <div><GraduationCap size={17} /><span>B.Tech — Information Technology</span></div>
                <div><Mail size={16} /><a href={`mailto:${profile.email}`}>{profile.email}</a></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <SectionHeading kicker="WHAT I WORK WITH" title={<>My technical <span className="muted-title">toolkit.</span></>} />
          <p className="section-description">The technologies and tools I use to design, develop, and improve applications.</p>
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return <article className="skill-card" key={group.title}>
                <div className="skill-card-top"><span className="skill-icon"><Icon size={19} /></span><span className="skill-index">0{index + 1}</span></div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div>
              </article>;
            })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading kicker="SELECTED WORK" title={<>Projects that turn<br /><span className="muted-title">ideas into action.</span></>} />
          <p className="section-description">A look at applications I've developed and the problems they are designed to solve.</p>
          <div className="projects-list">
            {projects.map((project) => <article className="project-card" key={project.number}>
              <div className="project-visual">
                <span className="project-number">{project.number} / 02</span>
                <div className="project-symbol">{project.icon}</div>
                <div className="project-visual-label">{project.type}</div>
                <div className="project-grid-lines" />
              </div>
              <div className="project-info">
                <div className="project-kicker">FEATURED PROJECT · {project.number}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul>{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                <div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
              </div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading kicker="THE JOURNEY SO FAR" title={<>Learning by <span className="muted-title">doing.</span></>} />
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-content">
                <div className="timeline-meta"><span>INTERNSHIP</span><span>JUNE 2025 — AUGUST 2025</span></div>
                <h3>Java Programming Intern</h3><h4>VaultofCodes</h4>
                <ul><li>Completed a two-month internship focused on Java programming and application development.</li><li>Applied Core Java and Object-Oriented Programming concepts to programming tasks and projects.</li><li>Developed Java-based solutions and strengthened problem-solving and debugging skills through hands-on assignments.</li></ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"><GraduationCap size={18} /></div>
              <div className="timeline-content">
                <div className="timeline-meta"><span>EDUCATION</span><span>2022 — 2026</span></div>
                <h3>Bachelor of Technology (B.Tech)</h3><h4>Information Technology</h4>
                <p>Sri Venkateswara College of Engineering and Technology, Chittoor, Andhra Pradesh.</p>
              </div>
            </div>
          </div>
          <div className="certifications">
            <div className="cert-heading"><Award size={19} /><span>CERTIFICATIONS</span></div>
            <div className="cert-item"><span>L&T UI and UX Developer Certificate</span><ArrowUpRight size={16} /></div>
            <div className="cert-item"><span>VaultOfCodes Java Programming Certificate</span><ArrowUpRight size={16} /></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="eyebrow"><span className="status-dot" /> HAVE A PROJECT IN MIND?</div>
            <h2>Let's build something<br /><span className="gradient-text">meaningful.</span></h2>
            <p>I'm interested in opportunities where I can contribute, keep learning, and grow as a developer. Feel free to reach out.</p>
            <a className="primary-btn contact-btn" href={`mailto:${profile.email}?subject=Let's%20connect`}>Get in touch <ArrowUpRight size={17} /></a>
            <div className="contact-links">
              <a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn <ExternalLink size={13} /></a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17} />GitHub <ExternalLink size={13} /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span className="brand-name">SANDHYA<span> / PORTFOLIO</span></span></a>
        <p>Designed & built with <Heart size={13} /> by Sandhya Chappidi</p>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

function SectionHeading({ kicker, title }) {
  return <div className="section-heading"><div className="eyebrow">{kicker}</div><h2>{title}</h2></div>;
}

export default App;