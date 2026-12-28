import React, { useEffect, useState } from "react";
import {
  FiArrowDown,
  FiArrowDownRight,
  FiArrowRight,
  FiArrowUpRight,
  FiCode,
  FiDatabase,
  FiDownload,
  FiExternalLink,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMenu,
  FiMoon,
  FiPhone,
  FiServer,
  FiSun,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import projects from "./data/projects.js";

const profileLinks = {
  github: "https://github.com/vicky848",
  githubSecondary: "https://github.com/vickytech7-stack",
  linkedin: "https://www.linkedin.com/in/vicky-kumar-52aa55419/",
  email: "vickykumar.tech7@gmail.com",
  phone: "+918252699990",
  phoneDisplay: "+91 8252699990",
  whatsapp: "https://wa.me/918252699990",
  portfolio: "https://vwk.ccbp.tech",
};

const skillGroups = [
  {
    title: "Frontend",
    icon: FiCode,
    skills: ["JavaScript", "React.js", "HTML", "CSS", "Bootstrap"],
  },
  {
    title: "Backend",
    icon: FiServer,
    skills: ["Node.js", "Express.js", "REST APIs", "Python"],
  },
  {
    title: "Data & tools",
    icon: FiDatabase,
    skills: ["MongoDB", "PostgreSQL", "SQL", "Git", "GitHub"],
  },
];

function useReveal(dependency) {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [dependency]);
}

function SectionTitle({ eyebrow, title, description, id }) {
  return (
    <div className="section-title" data-reveal>
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id}>{title}</h2>
      </div>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header({ theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = [
    ["About", "#about"],
    ["Work", "#work"],
    ["Experience", "#experience"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="site-header">
      <nav className="container nav-shell" aria-label="Main navigation">
        <a className="wordmark" href="#home" aria-label="Vicky Kumar Chowrasia, home">
          vkc<span>.</span>
        </a>
        <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a className="nav-connect" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
          >
            {theme === "dark" ? <FiSun /> : <FiMoon />}
          </button>
          <button
            className="icon-button menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function ProfilePortrait({ variant, alt }) {
  const [imageAvailable, setImageAvailable] = useState(true);

  return (
    <div className={`profile-portrait ${variant}`}>
      {imageAvailable ? (
        <img
          src="/images/vicky.png"
          alt={alt}
          onError={() => setImageAvailable(false)}
        />
      ) : (
        <span className="portrait-fallback" role="img" aria-label={`${alt} is not available yet`}>
          VK
        </span>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="availability"><span /> FULL STACK DEVELOPMENT</div>
          <p className="hero-kicker">Hello, I&apos;m</p>
          <h1>
            Vicky Kumar
            <br />
            <span>Chowrasia.</span>
          </h1>
          <p className="hero-intro">
            I build thoughtful digital experiences, bringing ideas to life
            across the frontend and backend.
          </p>
          <div className="hero-actions">
            <a className="button-primary" href="#work">
              Explore my work <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="text-link" href="#contact">
              Get in touch <FiArrowDownRight aria-hidden="true" />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a href={profileLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <FiGithub />
            </a>
            <a href={profileLinks.githubSecondary} target="_blank" rel="noreferrer" aria-label="GitHub vickytech7-stack">
              <FiGithub />
            </a>
            <a href={profileLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin />
            </a>
            <span className="social-divider" />
            <span className="social-note">Find me online</span>
          </div>
        </div>
        <div className="hero-art">
          <div className="portrait-aura" />
          <div className="portrait-ring portrait-ring-outer" />
          <div className="portrait-ring portrait-ring-inner" />
          <ProfilePortrait
            variant="portrait-hero"
            alt="Vicky Kumar Chowrasia"
          />
          <div className="portrait-stamp">VKC <span>·</span> FULL STACK</div>
          <div className="portrait-caption">
            <span className="portrait-caption-mark"><FiCode /></span>
            <span><small>BUILDING FOR THE WEB</small><strong>Vicky Kumar Chowrasia</strong></span>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span>Scroll to explore</span><FiArrowDown /></a>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionTitle
          eyebrow="A little about me"
          title={<>Building with <span>purpose.</span></>}
          description="Curious by nature. Thoughtful in execution."
        />
        <div className="about-grid">
          <div className="about-lead" data-reveal>
            <span className="about-mark">01 <i /> ABOUT</span>
            <ProfilePortrait
              variant="portrait-about"
              alt="Vicky Kumar Chowrasia"
            />
            <h3>Good software should feel as considered as it is capable.</h3>
          </div>
          <div className="about-copy" data-reveal>
            <p>
              I&apos;m Vicky, a Full Stack Developer who enjoys turning ideas
              into clear, useful web experiences. I work across the stack—from
              crafting responsive interfaces to building the logic and data
              behind them.
            </p>
            <p>
              I value clean code, continuous learning, and the small details
              that make a product easier to use. My portfolio brings together
              projects I&apos;ve worked on and the technologies I use to build.
            </p>
            <a className="inline-link" href={profileLinks.portfolio} target="_blank" rel="noreferrer">
              Visit my portfolio <FiExternalLink aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="principle-row" data-reveal>
          <div><span>01</span><p>Curiosity first</p></div>
          <div><span>02</span><p>Build with intention</p></div>
          <div><span>03</span><p>Keep getting better</p></div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionTitle
          eyebrow="Tools of the trade"
          title={<>My technical <span>toolkit.</span></>}
          description="A versatile set of technologies for building across the stack."
        />
        <div className="skill-grid">
          {skillGroups.map(({ title, icon: Icon, skills }, index) => (
            <article className="skill-card" data-reveal key={title}>
              <div className="skill-card-head">
                <span className="skill-icon"><Icon /></span>
                <span className="skill-count">0{index + 1}</span>
              </div>
              <h3>{title}</h3>
              <div className="skill-tags">
                {skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project }) {
  const hasExternalLinks = Boolean(project.liveUrl || project.githubUrl);

  return (
    <article className={`project-card${project.featured ? " project-card-featured" : ""}`} data-reveal>
      <div className="project-visual">
        <img
          className="project-image"
          src={project.image}
          alt={
            project.imageKind === "screenshot"
              ? `Screenshot of ${project.name}`
              : `Illustrative project artwork for ${project.name}`
          }
        />
        <span className="project-index">
          {project.number} / {String(projects.length).padStart(2, "0")}
        </span>
        <span className="project-image-kind">
          {project.imageKind === "screenshot" ? "Screenshot" : "Illustration"}
        </span>
        <span className="project-visual-type">{project.category}</span>
        {project.featured && <span className="project-featured-label">Featured</span>}
      </div>
      <div className="project-info">
        <div>
          <span className="project-category">{project.category}</span>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </div>
      </div>
      <div className="project-details">
        <div className="project-detail-group">
          <span className="project-detail-label">Technology stack</span>
          {project.technologies.length ? (
            <div className="project-tags">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          ) : (
            <p className="project-detail-empty">Not provided</p>
          )}
        </div>
        <div className="project-detail-group">
          <span className="project-detail-label">Key features</span>
          {project.features.length ? (
            <ul className="project-feature-list">
              {project.features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          ) : (
            <p className="project-detail-empty">Not provided</p>
          )}
        </div>
      </div>
      <div className="project-actions" aria-hidden={!hasExternalLinks}>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer">
            Live Demo <FiExternalLink aria-hidden="true" />
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" rel="noreferrer">
            GitHub <FiGithub aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const categories = ["All", ...new Set(projects.map((project) => project.category))];
  const visibleProjects = activeCategory === "All"
    ? projects
    : projects.filter((project) => project.category === activeCategory);
  useReveal(activeCategory);

  return (
    <section className="section work-section" id="work">
      <div className="container">
        <SectionTitle
          eyebrow="Featured projects"
          title={<>A closer look at <span>my work.</span></>}
          description="Screenshots and illustrations, verified project details, and links where available."
        />
        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {categories.map((category) => (
            <button
              className={activeCategory === category ? "is-active" : ""}
              type="button"
              key={category}
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
            >
              {category}
              {category === "All" && <span>{projects.length}</span>}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <a className="all-work-link" href={profileLinks.github} target="_blank" rel="noreferrer">
          View All Projects <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <div className="container">
        <SectionTitle
          eyebrow="The journey so far"
          title={<>Experience &amp; <span>learning.</span></>}
          description="A snapshot of what I’m building toward."
        />
        <div className="journey-list">
          <article className="journey-item" data-reveal>
            <div className="journey-date"><span>01</span><i /></div>
            <div className="journey-content">
              <span className="eyebrow">PROJECT WORK</span>
              <h3>Learning by building</h3>
              <p>
                Developing practical web projects to explore frontend
                experiences, backend fundamentals, and full-stack workflows.
              </p>
            </div>
            <span className="journey-label">Independent projects</span>
          </article>
          <article className="journey-item" data-reveal>
            <div className="journey-date"><span>02</span><i /></div>
            <div className="journey-content">
              <span className="eyebrow">CONTINUOUS LEARNING</span>
              <h3>Growing across the stack</h3>
              <p>
                Strengthening my skills in modern JavaScript, React, APIs, and
                databases through ongoing practice.
              </p>
            </div>
            <span className="journey-label">Always in progress</span>
          </article>
        </div>
        <p className="experience-note">
          Professional roles and formal training are not listed here; this
          section reflects project work and ongoing learning.
        </p>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    ["01", "Frontend development", "Responsive interfaces built to feel clear, fast, and intuitive."],
    ["02", "Full-stack web apps", "End-to-end web application development across UI, APIs, and data."],
    ["03", "API & database work", "Practical integration of REST APIs and relational or document databases."],
  ];
  return (
    <section className="section services-section" id="services">
      <div className="container services-layout">
        <div className="services-intro" data-reveal>
          <span className="eyebrow">How I can help</span>
          <h2>From first idea<br />to <span>finished build.</span></h2>
          <p>
            Thoughtful development for products that need a reliable,
            user-focused web presence.
          </p>
          <a className="inline-link" href="#contact">Start a conversation <FiArrowRight /></a>
        </div>
        <div className="services-list">
          {services.map(([number, title, description]) => (
            <article className="service-item" data-reveal key={number}>
              <span>{number}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
              <FiArrowUpRight aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Connect() {
  return (
    <section className="section connect-section" id="connect">
      <div className="container">
        <div className="connect-card" data-reveal>
          <div className="connect-copy">
            <span className="eyebrow">Around the web</span>
            <h2>Let&apos;s connect<br /><span>and build.</span></h2>
            <p>Find my projects and professional profile on these platforms.</p>
          </div>
          <div className="connect-links">
            <a href={profileLinks.github} target="_blank" rel="noreferrer">
              <span className="connect-icon"><FiGithub /></span>
              <span><small>CODE &amp; PROJECTS</small><strong>GitHub · vicky848</strong></span>
              <FiArrowUpRight />
            </a>
            <a href={profileLinks.githubSecondary} target="_blank" rel="noreferrer">
              <span className="connect-icon"><FiGithub /></span>
              <span><small>CODE &amp; PROJECTS</small><strong>GitHub · vickytech7-stack</strong></span>
              <FiArrowUpRight />
            </a>
            <a href={profileLinks.linkedin} target="_blank" rel="noreferrer">
              <span className="connect-icon"><FiLinkedin /></span>
              <span><small>PROFESSIONAL PROFILE</small><strong>LinkedIn</strong></span>
              <FiArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Resume() {
  return (
    <section className="resume-section">
      <div className="container resume-row" data-reveal>
        <div className="resume-icon"><FiDownload /></div>
        <div>
          <span className="eyebrow">Resume</span>
          <h2>Want the full picture?</h2>
          <p>A downloadable resume has not been provided yet. Connect on LinkedIn for now.</p>
        </div>
        <a className="button-outline" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
          View LinkedIn <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [draftUrl, setDraftUrl] = useState("");
  const updateField = (event) => {
    setDraftUrl("");
    setForm({ ...form, [event.target.name]: event.target.value });
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    setDraftUrl(
      `mailto:${profileLinks.email}?subject=${encodeURIComponent(form.subject)}&body=${body}`,
    );
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-layout">
        <div className="contact-intro" data-reveal>
          <span className="eyebrow">Have a project in mind?</span>
          <h2>Let&apos;s make<br /><span>something useful.</span></h2>
          <p>Choose the way that works best for you, or leave a message below.</p>
          <div className="contact-methods">
            <a className="contact-method" href={`mailto:${profileLinks.email}`}>
              <span className="contact-method-icon"><FiMail /></span>
              <span><small>EMAIL</small><strong>{profileLinks.email}</strong></span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="contact-method" href={`tel:${profileLinks.phone}`}>
              <span className="contact-method-icon"><FiPhone /></span>
              <span><small>PHONE</small><strong>{profileLinks.phoneDisplay}</strong></span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <a
            className="whatsapp-button"
            href={profileLinks.whatsapp}
            target="_blank"
            rel="noreferrer"
          >
            <FaWhatsapp aria-hidden="true" /> Message on WhatsApp <FiArrowUpRight aria-hidden="true" />
          </a>
          <a className="contact-social" href={profileLinks.linkedin} target="_blank" rel="noreferrer">
            <FiLinkedin /> Connect on LinkedIn <FiArrowUpRight />
          </a>
          <a className="contact-social" href={profileLinks.github} target="_blank" rel="noreferrer">
            <FiGithub /> GitHub · vicky848 <FiArrowUpRight />
          </a>
          <a className="contact-social" href={profileLinks.githubSecondary} target="_blank" rel="noreferrer">
            <FiGithub /> GitHub · vickytech7-stack <FiArrowUpRight />
          </a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} data-reveal>
          <label>
            <span>Your name</span>
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={updateField}
              placeholder="Jane Smith"
              autoComplete="name"
              required
            />
          </label>
          <label>
            <span>Email address</span>
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={updateField}
              placeholder="jane@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            <span>Subject</span>
            <input
              name="subject"
              type="text"
              value={form.subject}
              onChange={updateField}
              placeholder="What would you like to discuss?"
              required
            />
          </label>
          <label>
            <span>Your message</span>
            <textarea
              name="message"
              value={form.message}
              onChange={updateField}
              placeholder="Tell me a little about what you have in mind..."
              rows="4"
              required
            />
          </label>
          <button className="button-primary submit-button" type="submit">
            Prepare email <FiArrowUpRight aria-hidden="true" />
          </button>
          {draftUrl && (
            <>
            <p className="form-note" role="status">
              Your draft is ready. Open it in your email app to send your message.
            </p>
            <a className="button-outline email-draft-link" href={draftUrl}>
              Open email draft <FiMail aria-hidden="true" />
            </a>
            </>
          )}
          {!draftUrl && (
            <p className="form-helper">
              Submitting prepares an email draft in your email app; this site does not store or send messages.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href="#home">vkc<span>.</span></a>
        <p>Designed &amp; built with care by Vicky Kumar Chowrasia.</p>
        <a className="back-top" href="#home">Back to top <FiArrowUpRight /></a>
        <span className="copyright">© {new Date().getFullYear()} VKC</span>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState("dark");
  useReveal();

  return (
    <div className="app-shell" data-theme={theme}>
      <Header theme={theme} setTheme={setTheme} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Services />
        <Connect />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <a className="floating-mail" href="#contact" aria-label="Go to contact form"><FiMail /></a>
    </div>
  );
}
