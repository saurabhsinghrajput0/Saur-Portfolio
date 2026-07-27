import React, { useState, useEffect } from 'react';
import { userData } from './data';
import './index.css';

function Header({ theme, toggleTheme }) {
  return (
    <header className="header">
      <div className="brand">
        <span className="brand-icon">✦</span> The Archive
      </div>
      <nav className="nav-links">
        <a href="#entrance" className="active">Entrance</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a href="#experience">Experience</a>
        <a href="#distinctions">Distinctions</a>
        <a href="#notes">Notes</a>
        <a href="#contact">Contact</a>
      </nav>
      <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="entrance">
      <div className="hero-content">
        <div className="eyebrow">{userData.title}</div>
        <h1 className="hero-title">{userData.name}</h1>
        <div className="hero-subtitle">The Archive</div>
        <div className="hero-desc">{userData.description}</div>
        <div className="hero-tags">{userData.tags}</div>
        
        <button className="enter-button">
          Taking screenshot... <span className="enter-icon">↓</span>
        </button>
      </div>
    </section>
  );
}

function About() {
  const { indicator, title, subtitle, paragraphs, socials } = userData.aboutSection;
  
  return (
    <section className="section" id="about">
      <div className="ambient-glow-1"></div>
      <div className="ambient-glow-2"></div>
      
      <div className="container">
        <div className="section-indicator">
           <div className="section-indicator-inner">
             <span>III</span> <span>·</span> <span>THE CURATOR</span>
           </div>
        </div>
        
        <div className="about-grid">
          <div className="about-image-wrapper">
            {/* Make sure to place your image as public/profile.jpg */}
            <img 
              src="/profile.jpg" 
              alt="Profile" 
              className="about-image" 
              onError={(e) => {
                // Fallback to a placeholder gradient if image is not found
                e.target.style.background = 'linear-gradient(45deg, #141419, #1d1d25)';
                e.target.src = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'; 
              }}
            />
            <div className="about-image-label">THE CURATOR</div>
          </div>
          
          <div className="about-content-wrapper">
            <h2 className="about-title">{title}</h2>
            <div className="about-subtitle">{subtitle}</div>
            
            <div className="about-text">
              {paragraphs.map((p, index) => (
                <p key={index}>{p}</p>
              ))}
            </div>
            
            <div className="about-socials">
              {socials.map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noreferrer">
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Vault() {
  const { titlePrefix, titleHighlight, subtitle, categories } = userData.vaultSection;
  
  return (
    <section className="section" id="skills">
      <div className="container">
        <div className="vault-header">
          <h2 className="vault-title">
            {titlePrefix} <span className="vault-title-highlight">{titleHighlight}</span>
          </h2>
          <p className="vault-subtitle">{subtitle}</p>
        </div>
        
        <div className="vault-grid">
          {categories.map((category, index) => (
            <div className="vault-card" key={index}>
              <div className="vault-card-header">
                <div className="vault-icon-circle">✦</div>
                <h3 className="vault-card-title">{category.name}</h3>
              </div>
              <div className="vault-pills">
                {category.skills.map((skill, sIndex) => (
                  <span className="vault-pill" key={sIndex}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const { titlePrefix, titleHighlight, subtitle, projects } = userData.projectsSection;
  
  return (
    <section className="section" id="projects">
      <div className="container">
        <div className="vault-header">
          <h2 className="vault-title">
            {titlePrefix} <span className="vault-title-highlight">{titleHighlight}</span>
          </h2>
          <p className="vault-subtitle">{subtitle}</p>
        </div>
        
        <div className="projects-slider">
          {projects.map((project, index) => (
            <div className="vault-card" key={index}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '1rem' }}>
                <h3 className="vault-card-title">{project.title}</h3>
                <span style={{ color: 'var(--gold)', fontSize: '0.85rem', fontFamily: 'var(--font-body)' }}>{project.date}</span>
              </div>
              <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>{project.description}</p>
              <div className="vault-pills" style={{ marginBottom: project.url ? '1.5rem' : '0' }}>
                {project.tags.map((tag, tIndex) => (
                  <span className="vault-pill" key={tIndex}>{tag}</span>
                ))}
              </div>
              {project.url && (
                <a href={project.url} target="_blank" rel="noreferrer" style={{ color: 'var(--gold)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 'bold', display: 'inline-block', marginTop: 'auto' }}>
                  View Project ↗
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Education() {
  const { titlePrefix, titleHighlight, subtitle, education } = userData.educationSection;
  const { certifications } = userData.certificationsSection;
  const { trainings } = userData.trainingSection;
  
  return (
    <section className="section" id="experience">
      <div className="container">
        <div className="vault-header">
          <h2 className="vault-title">
            {titlePrefix} <span className="vault-title-highlight">{titleHighlight}</span>
          </h2>
          <p className="vault-subtitle">{subtitle}</p>
        </div>
        
        <div className="vault-grid">
          {education.map((edu, index) => (
            <div className="vault-card" key={index}>
              <h3 className="vault-card-title" style={{ marginBottom: '0.5rem' }}>{edu.degree}</h3>
              <div style={{ color: 'var(--gold)', fontSize: '0.85rem', marginBottom: '1rem' }}>{edu.date}</div>
              <p style={{ color: 'var(--text)' }}>{edu.institution}</p>
              <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>Score: {edu.score}</p>
            </div>
          ))}
        </div>
        
        <div className="vault-header" style={{ marginTop: '6rem' }}>
          <h2 className="vault-title">
            Verified <span className="vault-title-highlight">Certifications</span>
          </h2>
        </div>
        
        <div className="vault-pills">
           {certifications.map((cert, index) => (
              <span className="vault-pill" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }} key={index}>✦ {cert}</span>
           ))}
        </div>

        <div className="vault-header" style={{ marginTop: '6rem' }}>
          <h2 className="vault-title">
            Professional <span className="vault-title-highlight">Training</span>
          </h2>
        </div>
        
        <div className="vault-pills">
           {trainings.map((training, index) => (
              <span className="vault-pill" style={{ padding: '0.8rem 1.5rem', fontSize: '1rem' }} key={index}>✦ {training}</span>
           ))}
        </div>
      </div>
    </section>
  );
}

function App() {
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div>
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Vault />
        <Projects />
        <Education />
      </main>
    </div>
  );
}

export default App;
