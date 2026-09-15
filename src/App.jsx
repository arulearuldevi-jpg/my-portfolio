 import "./App.css";

function App() {
  const skills = [
    "Java",
    "C",
    "Python",
    "JavaScript",
    "HTML",
    "CSS",
    "ReactJS",
    "NodeJS",
    "MongoDB",
    "SQL",
    "Git",
    "GitHub",
    "Data Structures",
    "DBMS",
    "Problem Solving",
    "Teamwork",
  ];

  const projects = [
    {
      title: "HireBridge AI",
      description:
        "An AI-powered career and hiring platform with AI interview practice, ATS resume analysis, skill tracking, candidate matching, ranking and internship recommendations.",
      tech: "AI/ML • Python • FastAPI • JavaScript",
    },
    {
      title: "AI-Based PCOD/PCOS Women Health Guide",
      description:
        "An AI-based women health guide designed to provide symptom checking, PCOS severity scoring, BMI calculation, period tracking, diet recommendations, lifestyle guidance and healthcare information.",
      tech: "AI/ML • React • JavaScript",
    },
    
    {
      title: "Farmer-Friendly AI Application",
      description:
        "A farmer-focused application providing crop guidance, market updates, weather information, leaf disease detection, fertilizer recommendations and voice-friendly support.",
      tech: "AI/ML • Python • HTML • CSS • JavaScript",
    },
  ];

  // CERTIFICATIONS
  const certifications = [
    {
      title: "Basics of Data Science",
      platform: "UniAthena",
      year: "2026",
    },
    {
      title: "Web Development",
      platform: "Alison Empower Yourself",
      year: "2026",
    },
    {
      title: "AI for Beginners",
      platform: "HP LIFE",
      year: "2026",
    },
  ];

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">
          ARULDEVI E<span></span>
        </h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">
          <p className="small-text">Hello, I'm</p>

          <h1>
            ARULDEVI E<span></span>
          </h1>

          <h2>Computer Science & Engineering Student</h2>

          <p className="hero-description">
            I am a passionate CSE student interested in software development,
            Full Stack Development.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn primary">
              View My Projects
            </a>

            <a href="#contact" className="btn secondary">
              Contact Me
            </a>

            <a
              href="/Aruldevi-Resume.pdf"
              download
              className="btn secondary"
            >
              ↓ Download Resume
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="profile-circle">
            <img src="/profile.jpeg" alt="Aruldevi E" />
          </div>

          <h3>3rd Year CSE</h3>
          <p>Dhaanish Ahmed Institute of Technology</p>
          <p>Coimbatore, Tamil Nadu</p>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <p className="section-label">ABOUT ME</p>
        <h2 className="section-title">Who I Am</h2>

        <div className="about-content">
          <div>
            <p>
              I am a motivated and adaptable Computer Science and Engineering
              student currently pursuing my B.E. at Dhaanish Ahmed Institute
              of Technology, Coimbatore.
            </p>

            <p>
              I enjoy learning new technologies and developing practical
              applications that solve real-world problems. My interests
              include web development, software development and AI-based
              solutions.
            </p>
          </div>

          <div className="about-box">
            <div>
              <strong>3rd</strong>
              <span>Year CSE</span>
            </div>

            <div>
              <strong>3+</strong>
              <span>Projects</span>
            </div>

            <div>
              <strong>2026</strong>
              <span>Internship</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <p className="section-label">MY SKILLS</p>
        <h2 className="section-title">Technologies I Work With</h2>

        <div className="skills-container">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <p className="section-label">MY WORK</p>
        <h2 className="section-title">Featured Projects</h2>

        <div className="projects-container">
          {projects.map((project, index) => (
            <div className="project-card" key={project.title}>
              <div className="project-number">0{index + 1}</div>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <span className="tech">{project.tech}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section">
        <p className="section-label">CERTIFICATIONS</p>
        <h2 className="section-title">My Certifications</h2>

        <div className="certifications-container">
          {certifications.map((certificate) => (
            <div
              className="certificate-card"
              key={certificate.title}
            >
              <div className="certificate-icon">🏆</div>

              <h3>{certificate.title}</h3>

              <p>{certificate.platform}</p>

              <span>{certificate.year}</span>
            </div>
          ))}
        </div>
      </section>

      {/* INTERNSHIP */}
      <section className="section internship">
        <p className="section-label">EXPERIENCE</p>
        <h2 className="section-title">Internship</h2>

        <div className="timeline-card">
          <div className="timeline-dot"></div>

          <div>
            <h3>Software Development Intern</h3>
            <h4>Viruz Verse Solutions</h4>
            <p>March 2026 – September 2026</p>

            <p>
              Working on software development and gaining practical experience
              in building technology-based solutions.
            </p>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section">
        <p className="section-label">EDUCATION</p>
        <h2 className="section-title">My Academic Journey</h2>

        <div className="education-container">
          <div className="education-card">
            <span>2024 – Present</span>
            <h3>B.E. Computer Science and Engineering</h3>
            <p>Dhaanish Ahmed Institute of Technology</p>
            <p>Coimbatore, Tamil Nadu</p>
          </div>

          <div className="education-card">
            <span>Higher Secondary</span>
            <h3>12th Standard</h3>
            <p>Government Higher Secondary School</p>
            <p>Elandaikudam, Ariyalur,TamilNadu</p>
          </div>

          <div className="education-card">
            <span>High School</span>
            <h3>10th Standard</h3>
            <p>Government High School</p>
            <p>Kandarathitham, Ariyalur,TamilNadu</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <p className="section-label">GET IN TOUCH</p>
        <h2 className="section-title">Let's Connect</h2>

        <p>
          I am open to learning opportunities, internships and software
          development opportunities.
        </p>

        <div className="contact-links">
          <a href="mailto:arulearuldevi@gmail.com">
            📧 Email Me
          </a>

          <a
            href="https://www.linkedin.com/in/aruldevi-e-b04642370/"
            target="_blank"
            rel="noreferrer"
          >
            💼 LinkedIn
          </a>

          <a
            href="https://github.com/arulearuldevi-jpg"
            target="_blank"
            rel="noreferrer"
          >
            💻 GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <p>© 2026 Aruldevi E. All Rights Reserved.</p>
        <p>Built with React</p>
      </footer>
    </div>
  );
}

export default App;