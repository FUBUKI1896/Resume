import {
  ArrowUpRight,
  BriefcaseBusiness,
  Download,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Moon,
  Phone,
  Sparkles,
  Sun,
} from 'lucide-react';
import React from 'react';
import { resume } from './resumeData.js';

const SectionTitle = ({ eyebrow, title, children }) => (
  <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {children ? <p>{children}</p> : null}
  </div>
);

const SkillGroup = ({ title, items }) => (
  <div className="skill-group">
    <h3>{title}</h3>
    <div className="skill-tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  </div>
);

const ExperienceItem = ({ item }) => (
  <article className="timeline-item">
    <div className="timeline-marker" aria-hidden="true" />
    <div className="experience-card">
      <div className="d-flex flex-column flex-lg-row justify-content-between gap-3">
        <div>
          <p className="company">{item.company}</p>
          <h3>{item.title}</h3>
          <div className="meta-row">
            <span>{item.period}</span>
            <span>{item.type}</span>
            <span>{item.location}</span>
          </div>
        </div>
      </div>
      <ul>
        {item.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </div>
  </article>
);

const getInitialTheme = () => {
  if (typeof window === 'undefined') {
    return 'light';
  }

  const savedTheme = window.localStorage.getItem('resume-theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

function App() {
  const [theme, setTheme] = React.useState(getInitialTheme);
  const isDark = theme === 'dark';

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    window.localStorage.setItem('resume-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <main>
      <nav className="navbar navbar-expand-lg fixed-top resume-nav">
        <div className="container">
          <a className="navbar-brand" href="#top" aria-label="Saurabh Sananse home">
            <span>SS</span>
            Saurabh Sananse
          </a>
          <div className="nav-actions">
            <a className="nav-link d-none d-md-inline" href="#experience">
              Experience
            </a>
            <a className="nav-link d-none d-md-inline" href="#skills">
              Skills
            </a>
            <button
              className="theme-toggle"
              type="button"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Light theme' : 'Dark theme'}
              onClick={toggleTheme}
            >
              {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
            <a className="btn btn-sm btn-primary" href="/Saurabh-Sananse-Resume.pdf" download>
              <Download size={16} aria-hidden="true" />
              Resume
            </a>
          </div>
        </div>
      </nav>

      <header id="top" className="hero-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-7">
              <span className="hero-kicker">
                <Sparkles size={18} aria-hidden="true" />
                Frontend specialist building reliable product interfaces
              </span>
              <h1>{resume.name}</h1>
              <p className="lead">{resume.summary}</p>
              <div className="hero-actions">
                <a className="btn btn-primary btn-lg" href={`mailto:${resume.email}`}>
                  <Mail size={19} aria-hidden="true" />
                  Contact Me
                </a>
                <a
                  className="btn btn-outline-dark btn-lg"
                  href={resume.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin size={19} aria-hidden="true" />
                  LinkedIn
                </a>
              </div>
              <div className="contact-strip" aria-label="Contact details">
                <a href={`tel:${resume.phone}`}>
                  <Phone size={17} aria-hidden="true" />
                  {resume.phone}
                </a>
                <a href={`mailto:${resume.email}`}>
                  <Mail size={17} aria-hidden="true" />
                  {resume.email}
                </a>
                <span>
                  <MapPin size={17} aria-hidden="true" />
                  {resume.location}
                </span>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="profile-panel">
                <div className="profile-portrait" aria-hidden="true">
                  <span>SS</span>
                </div>
                <div>
                  <p className="profile-role">{resume.role}</p>
                  <h2>React, Angular, Redux, Bootstrap, accessibility, and build performance.</h2>
                </div>
                <div className="stat-grid">
                  {resume.stats.map((stat) => (
                    <div className="stat-card" key={stat.label}>
                      <strong>{stat.value}</strong>
                      <span>{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="experience" className="section-block">
        <div className="container">
          <SectionTitle eyebrow="Experience" title="Recent Work">
            Product UI, component systems, release ownership, accessibility support, and measurable performance wins.
          </SectionTitle>
          <div className="timeline">
            {resume.experience.map((item) => (
              <ExperienceItem key={`${item.company}-${item.period}`} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="section-block section-muted">
        <div className="container">
          <div className="row g-4 align-items-start">
            <div className="col-lg-4">
              <SectionTitle eyebrow="Capabilities" title="Technical Stack" />
            </div>
            <div className="col-lg-8">
              <div className="skills-grid">
                {resume.skills.map((group) => (
                  <SkillGroup key={group.title} {...group} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="row g-4">
            <div className="col-lg-5">
              <SectionTitle eyebrow="Education" title="Academic Background" />
              <div className="education-list">
                {resume.education.map((item) => (
                  <article key={item.degree} className="education-item">
                    <GraduationCap size={22} aria-hidden="true" />
                    <div>
                      <h3>{item.degree}</h3>
                      <p>{item.university}</p>
                      <span>{item.years}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div className="col-lg-7">
              <SectionTitle eyebrow="Recognition" title="Achievements & Certifications" />
              <div className="achievement-list">
                {resume.achievements.map((item) => (
                  <article key={item}>
                    <BriefcaseBusiness size={20} aria-hidden="true" />
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer-band">
        <div className="container">
          <div>
            <h2>Let’s build useful, polished frontend systems.</h2>
            <p>{resume.location}</p>
          </div>
          <div className="footer-actions">
            <a className="btn btn-light" href={`mailto:${resume.email}`}>
              <Mail size={18} aria-hidden="true" />
              Email
            </a>
            <a className="btn btn-outline-light" href={resume.linkedin} target="_blank" rel="noreferrer">
              <ArrowUpRight size={18} aria-hidden="true" />
              Profile
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}

export default App;
