import "./App.css";

const skills = [
  ["HTML5", "🌐", "Frontend"],
  ["CSS3", "🎨", "Frontend"],
  ["JavaScript", "JS", "Frontend"],
  ["React", "⚛", "Frontend"],
  ["Node.js", "🟢", "Backend"],
  ["Express.js", "🚀", "Backend"],
  ["MongoDB", "🍃", "Database"],
  ["Git & GitHub", "⌘", "Tools"],
];

const projects = [
  {
    number: "01",
    name: "Personal Portfolio",
    description:
      "A modern and responsive personal portfolio website showcasing my skills and development journey.",
    tech: ["React", "CSS", "JavaScript"],
    status: "Completed",
    link: "",
    github: "https://github.com/shihad-forge",
  },
  {
    number: "02",
    name: "SREESHH - Luxury E-Commerce",
    description:
      "A premium full-stack e-commerce platform featuring product collections, shopping cart, wishlist, virtual try-on, checkout and admin dashboard.",
    tech: ["React", "Node.js", "Express.js", "MongoDB"],
    status: "Completed",
    link: "https://sreeshh-store.vercel.app/",
    github: "https://github.com/shihad-forge/sreeshh-store",
  },
  {
    number: "03",
    name: "NOBODY",
    description:
      "A real-time chat application featuring user authentication, messaging and a modern communication interface. Currently under development.",
    tech: ["React", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    status: "In Progress",
    link: "",
    github: "https://github.com/shihad-forge",
  },
];

function App() {
  return (
    <div className="portfolio">
      <aside className="sidebar">
        <a href="#home" className="logo">
          S<span>.</span>
          <small> SHIHAD DEV</small>
        </a>

        <div className="sidebar-intro">
          <span className="eyebrow">WELCOME TO MY WORLD</span>
          <h2>Building Digital Experiences.</h2>
          <p>
            Passionate developer focused on creating
            beautiful and functional web applications.
          </p>
        </div>

        <div className="sidebar-features">
          <p>✦ Modern UI Design</p>
          <p>✦ Responsive Websites</p>
          <p>✦ Clean Code</p>
          <p>✦ Creative Solutions</p>
        </div>

        <div className="availability">
          <span></span> Available for opportunities
        </div>
      </aside>

      <main className="main-content">
        <nav className="navbar">
          <span className="nav-logo">&lt;/&gt;</span>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <section className="hero star-bg" id="home">
          <div className="hero-content">
            <span className="tag">✦ FULL STACK DEVELOPER</span>

            <h1>
              Turning Ideas Into
              <span> Digital Reality.</span>
            </h1>

            <p className="hero-description">
              Hi, I'm Shihad. A passionate developer
              who loves building modern, responsive
              and user-friendly web applications.
            </p>

            <div className="tech-tags">
              <span>JavaScript</span>
              <span>React</span>
              <span>Node.js</span>
              <span>MongoDB</span>
            </div>

            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">
                Let's Work Together ↗
              </a>

              <a href="#projects" className="btn-secondary">
                View My Work
              </a>
            </div>
          </div>

          <div className="terminal">
            <div className="terminal-header">
              <div className="terminal-dots">
                <i></i>
                <i></i>
                <i></i>
              </div>
              shihad@portfolio ~
            </div>

            <div className="terminal-body">
              <p><span>$</span> whoami</p>
              <p className="purple">FullStackDeveloper</p>
              <p><span>$</span> ls skills/</p>
              <p className="terminal-indent">frontend_frameworks</p>
              <p className="terminal-indent">backend_technologies</p>
              <p className="terminal-indent">database_management</p>
              <p className="terminal-indent">problem_solving</p>
              <p><span>$</span> <b className="cursor">▌</b></p>
            </div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <h2>03<span>+</span></h2>
            <p>Featured Projects</p>
          </div>

          <div className="stat-card">
            <h2>08<span>+</span></h2>
            <p>Technologies</p>
          </div>

          <div className="stat-card">
            <h2>100<span>%</span></h2>
            <p>Passion to Learn</p>
          </div>
        </section>

        <section className="panel" id="skills">
          <div className="section-heading">
            <span>01 / MY EXPERTISE</span>
            <h2>Tech Stack & Skills</h2>
            <p>Technologies I use to build digital products.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => (
              <div className="skill-card" key={skill[0]}>
                <div className="skill-icon">{skill[1]}</div>
                <h3>{skill[0]}</h3>
                <p>{skill[2]}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel projects-panel" id="projects">
          <div className="section-heading">
            <span>02 / SELECTED WORK</span>
            <h2>Featured Projects</h2>
            <p>Projects I have built and currently developing.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-number">
                  {project.number}
                </div>

                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <p className="project-status">
                  {project.status === "Completed" ? "✓ " : "◷ "}
                  {project.status}
                </p>

                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo ↗
                  </a>
                )}

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="bottom-grid" id="about">
          <div className="panel">
            <span className="section-label">03 / WHO I AM</span>
            <h2>About Me</h2>

            <p>
              I'm an aspiring Full Stack Developer
              passionate about technology, creative
              problem solving and building useful
              web experiences.
            </p>

            <p>
              Currently improving my skills in the
              MERN stack and working on real-world projects.
            </p>
          </div>

          <div className="panel">
            <span className="section-label">04 / MY JOURNEY</span>
            <h2>Learning & Growing</h2>

            <div className="journey-item">
              <span className="journey-dot"></span>
              <div>
                <h3>Frontend Development</h3>
                <p>HTML, CSS, JavaScript & React</p>
              </div>
            </div>

            <div className="journey-item">
              <span className="journey-dot"></span>
              <div>
                <h3>Backend Development</h3>
                <p>Node.js, Express & MongoDB</p>
              </div>
            </div>

            <div className="journey-item">
              <span className="journey-dot"></span>
              <div>
                <h3>Building Projects</h3>
                <p>Learning through practical work</p>
              </div>
            </div>
          </div>

          <div className="panel contact-panel" id="contact">
            <span className="section-label">05 / GET IN TOUCH</span>
            <h2>Let's Connect</h2>

            <p>Have an opportunity or project in mind?</p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=shihadiqbal50@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              ✉ Email Me ↗
            </a>

            <a
              href="https://github.com/shihad-forge"
              target="_blank"
              rel="noopener noreferrer"
            >
              ⌘ GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/mohammed-shihad-a17820378/"
              target="_blank"
              rel="noopener noreferrer"
            >
              in LinkedIn ↗
            </a>
          </div>
        </section>

        <footer>
          <p>© 2027 Shihad. Designed & Built with ♥</p>
          <a href="#home">Back to Top ↑</a>
        </footer>
      </main>
    </div>
  );
}

export default App;