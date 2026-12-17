
import { useState } from "react";
import "./App.css";
import { motion } from "framer-motion";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);


  return (
    
    <div className="portfolio">

      
{/* Navbar */}
<nav className="navbar">

  <div className="logo">
    Abhishek<span>.</span>
  </div>

  <button
    className="menu-toggle"
    onClick={() => setMenuOpen(!menuOpen)}
    aria-label="Toggle navigation menu"
    aria-expanded={menuOpen}
  >
    {menuOpen ? "✕" : "☰"}
  </button>

  <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
    <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
    <li><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
    <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
    <li><a href="#education" onClick={() => setMenuOpen(false)}>Education</a></li>
    <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
  </ul>

  <a href="#contact" className="nav-button">
    Let's Talk
  </a>

</nav>


      {/* Hero Section */}
      <section id="home" className="hero">

        {/* Left Content */}
      <motion.div
  className="hero-content"
  initial={{ opacity: 0, x: -50 }}
  whileInView={{ opacity: 1, x: 0 }}
  exit={{ opacity: 0, x: 50 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: false, amount: 0.6 }}
>

          <p className="hero-greeting">
            HELLO, I'M
          </p>

          <h1>
            Abhishek <span>Meena</span>
          </h1>

          <h2>
            Software Engineer
          </h2>

          <p className="hero-description">
            I am a Computer Science student and aspiring
            Software Developer passionate about building
            scalable applications and solving real-world problems.
            I work with Java, Spring Boot and React.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
            </a>

            <a
              href="https://github.com/AbhishekMeena01-1"
              target="_blank"
              rel="noreferrer"
              className="secondary-btn"
            >
              GitHub Profile
            </a>
          </div>
         
          
<div className="hero-social">
  <a
    href="https://github.com/AbhishekMeena01-1"
    target="_blank"
    rel="noreferrer"
  >
    GitHub ↗
  </a>

  <a
    href="https://www.linkedin.com/in/abhishek-meena12/"
    target="_blank"
    rel="noreferrer"
  >
    LinkedIn ↗
  </a>

  <a
    href="https://leetcode.com/u/Abhimeena/"
    target="_blank"
    rel="noreferrer"
  >
    LeetCode ↗
  </a>
</div>

        </motion.div>

        {/* Right Profile Image */}
        <motion.div
  className="hero-image"
  initial={{ opacity: 0, scale: 0.7 }}
  whileInView={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 0.3 }}
  viewport={{ once: false, amount: 0.3 }}
>
  <div className="image-circle">
    <img
      src="https://github.com/AbhishekMeena01-1.png"
      alt="Abhishek Meena"
    />
  </div>

  <div className="image-glow"></div>
</motion.div>

      </section>


{/* ABOUT SECTION */}
<section id="about" className="about">

  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <p>GET TO KNOW ME</p>
    <h2>About <span>Me</span></h2>
  </motion.div>

  <div className="about-container">

    <motion.div
      className="about-content"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <h3>Building Ideas Into Reality</h3>

      <p>
        I am Abhishek Meena, a Computer Science Engineering
        student at Bansal Institute of Science and Technology,
        Bhopal, graduating in 2027.
      </p>

      <p>
        I am passionate about software development, problem
        solving and building practical applications. My primary
        technical interests include Java, Spring Boot, React
        and database management.
      </p>

      <p>
        I enjoy learning new technologies, working in teams
        and developing solutions that solve real-world problems.
      </p>

      <a href="#contact" className="primary-btn">
        Contact Me
      </a>
    </motion.div>

    <motion.div
      className="about-cards"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      viewport={{ once: false, amount: 0.3 }}
    >

      <div className="about-card">
        <h3>2027</h3>
        <p>Graduation Year</p>
      </div>

      <div className="about-card">
        <h3>CSE</h3>
        <p>Engineering Branch</p>
      </div>

      <div className="about-card">
        <h3>Java</h3>
        <p>Primary Language</p>
      </div>

      <div className="about-card">
        <h3>NCC</h3>
        <p>Petty Officer</p>
      </div>

    </motion.div>

  </div>
</section>



{/* SKILLS SECTION */}
<section id="skills" className="skills">

  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <p>MY EXPERTISE</p>
    <h2>Technical <span>Skills</span></h2>
  </motion.div>

  <div className="skills-container">

    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <div className="skill-icon">☕</div>
      <h3>Programming</h3>
      <ul>
        <li>Java</li>
        <li>JavaScript</li>
      </ul>
    </motion.div>

    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <div className="skill-icon">🌐</div>
      <h3>Frontend Development</h3>
      <ul>
        <li>HTML & CSS</li>
        <li>javaScript</li>
        <li>React.js</li>
        <li>Bootstrap</li>
        <li>Tailwind CSS</li>
      </ul>
    </motion.div>

    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <div className="skill-icon">🗄️</div>
      <h3>Database</h3>
      <ul>
        <li>MySQL</li>
        <li>PostgreSql</li>
      </ul>
    </motion.div>

    <motion.div
      className="skill-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <div className="skill-icon">⚙️</div>
      <h3>Core CS & Tools</h3>
      <ul>
        <li>DSA</li>
        <li>DBMS</li>
        <li>OOPS</li>
        <li>Operating Systems</li>
        <li>Computer Networks</li>
        <li>Git & GitHub</li>
        <li>JUnit</li>
      </ul>
    </motion.div>

  </div>
</section>


{/* PROJECTS SECTION */}
<section id="projects" className="projects">

  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <p>MY RECENT WORK</p>
    <h2>Featured <span>Projects</span></h2>
  </motion.div>

  <div className="projects-container">

    {/* Project 1 - Park2Earn */}
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className="project-number">01</div>

      <div className="project-info">
        <p className="project-category">FULL STACK DEVELOPMENT</p>
        <h3>Park2Earn</h3>
        <h4>Major Project</h4>

        <p className="project-description">
          A smart vehicle rental platform that allows vehicle
          owners to monetize their idle vehicles through
          secure time-slot based rentals.
        </p>

        <div className="project-tech">
          <span>React.js</span>
          <span>Spring Boot</span>
          <span>Java</span>
          <span>MySQL</span>
          <span>REST APIs</span>
        </div>

        <a href="https://park2earn-frontend.vercel.app/" target="_blank" rel="noreferrer" className="project-link">
          Live Demo ↗
        </a>
      </div>
    </motion.div>

    {/* Project 2 - RoleBoard */}
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className="project-number">02</div>

      <div className="project-info">
        <p className="project-category">FRONTEND DEVELOPMENT</p>
        <h3>RoleBoard</h3>
        <h4>Minor Project</h4>

        <p className="project-description">
          A responsive job portal that helps users discover
          job opportunities with search, job type and experience
          filters, detailed job views and save/apply features.
        </p>

        <div className="project-tech">
          <span>React.js</span>
          <span>JavaScript</span>
          <span>Vite</span>
          <span>REST API</span>
          <span>CSS</span>
        </div>

        <a href="https://github.com/AbhishekMeena01-1" target="_blank" rel="noreferrer" className="project-link">
          GitHub Repository ↗
        </a>
      </div>
    </motion.div>

    {/* Project 3 - 12 Gallery Effect */}
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className="project-number">03</div>

      <div className="project-info">
        <p className="project-category">WEB DEVELOPMENT</p>
        <h3>12 Gallery Effect</h3>
        <h4>Minor Project</h4>

        <p className="project-description">
          An interactive gallery website featuring creative
          visual presentation and engaging gallery effects.
        </p>

        <div className="project-tech">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
        </div>

        <a href="https://12-gallery-effect-beta.vercel.app/" target="_blank" rel="noreferrer" className="project-link">
          Live Demo ↗
        </a>
      </div>
    </motion.div>

    {/* Project 4 - Notes App */}
    <motion.div
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      viewport={{ once: false, amount: 0.2 }}
    >
      <div className="project-number">04</div>

      <div className="project-info">
        <p className="project-category">WEB DEVELOPMENT</p>
        <h3>Notes App</h3>
        <h4>Minor Project</h4>

        <p className="project-description">
          A web-based notes application that helps users
          create, manage and organize their notes through
          a simple and user-friendly interface.
        </p>

        <div className="project-tech">
          <span>JavaScript</span>
          <span>HTML</span>
          <span>CSS</span>
        </div>

        <a href="https://notes-app-pi-liart.vercel.app/" target="_blank" rel="noreferrer" className="project-link">
          Live Demo ↗
        </a>
      </div>
    </motion.div>

  </div>
</section>



{/* EDUCATION SECTION */}
<section id="education" className="education">

  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <p>MY ACADEMIC JOURNEY</p>
    <h2>Education & <span>Achievements</span></h2>
  </motion.div>

  <div className="education-container">

    <motion.div
      className="education-card"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <span className="education-year">2023 - 2027</span>
      <h3>Bansal Institute of Science and Technology</h3>
      <p>Computer Science Engineering</p>
      <p className="education-detail">CGPA: 7.72 in 6th Semester</p>
    </motion.div>

    <motion.div
      className="education-card"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.1 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <span className="education-year">2022 - 2023</span>
      <h3>Government Higher Secondary School, Binaganj</h3>
      <p>Class XII | MP Board</p>
      <p className="education-detail">Percentage: 76.5%</p>
    </motion.div>

    <motion.div
      className="education-card"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.2 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <span className="education-year">2020 - 2021</span>
      <h3>Government High School, Penchi</h3>
      <p>Class X | MP Board</p>
      <p className="education-detail">Percentage: 79%</p>
    </motion.div>

  </div>

  <motion.div
    className="certification-area"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <h3>Certifications</h3>

    <div className="certification-list">

      <div className="certification-card">
        <span>🏅</span>
        <p>JavaScript Essentials 1</p>
        <small>Cisco Networking Academy</small>
      </div>

      <div className="certification-card">
        <span>🏅</span>
        <p>MySQL Basic</p>
        <small>HackerRank</small>
      </div>

      <div className="certification-card">
        <span>🏅</span>
        <p>Introduction to IoT and Digital Transformation</p>
        <small>Cisco</small>
      </div>

    </div>
  </motion.div>

  <motion.div
    className="ncc-card"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 0.2 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <span className="education-year">JAN 2024 - DEC 2026</span>
    <h3>National Cadet Corps</h3>
    <h4>C-Certificate holder / Rank-Petty Officer</h4>

    <p>
      Led and managed cadets, coordinated team activities
      and participated in NCC camps, earning certificates
      and medals.
    </p>
  </motion.div>

</section>



{/* CONTACT SECTION */}
<section id="contact" className="contact">

  <motion.div
    className="section-heading"
    initial={{ opacity: 0, y: -30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.7 }}
    viewport={{ once: false, amount: 0.3 }}
  >
    <p>LET'S CONNECT</p>
    <h2>Get In <span>Touch</span></h2>
  </motion.div>

  <div className="contact-container">

    <motion.div
      className="contact-content"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: false, amount: 0.3 }}
    >
      <h3>Have a project or opportunity?</h3>

      <p>
        I am always open to discussing new opportunities,
        software development projects and collaborations.
        Feel free to reach out!
      </p>

      <div className="contact-details">

        <div className="contact-item">
          <span>✉️</span>
          <div>
            <small>Email</small>
            <p>meeaabhishek49@gmail.com</p>
          </div>
        </div>

        <div className="contact-item">
          <span>💻</span>
          <div>
            <small>GitHub</small>
            <p>AbhishekMeena01-1</p>
          </div>
        </div>

        <div className="contact-item">
          <span>🔗</span>
          <div>
            <small>LinkedIn</small>
            <p>
              <a
                href="https://www.linkedin.com/in/abhishek-meena12/"
                target="_blank"
                rel="noreferrer"
              >
                linkedin.com/in/abhishek-meena12
              </a>
            </p>
          </div>
        </div>

        <div className="contact-item">
          <span>💻</span>
          <div>
            <small>LeetCode</small>
            <p>
              <a
                href="https://leetcode.com/u/Abhimeena/"
                target="_blank"
                rel="noreferrer"
              >
                leetcode.com/u/Abhimeena
              </a>
            </p>
          </div>
        </div>

      </div>

      <a
        href="mailto:meeaabhishek49@gmail.com"
        className="primary-btn"
      >
        Send Me an Email ↗
      </a>

      <a
        href="https://github.com/AbhishekMeena01-1"
        target="_blank"
        rel="noreferrer"
        className="secondary-btn contact-github"
      >
        Visit GitHub ↗
      </a>

    </motion.div>

  </div>

</section>




{/* FOOTER */}
<motion.footer
  className="footer"
  initial={{ opacity: 0, y: 30 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: false, amount: 0.3 }}
>
  <h3>Abhishek<span>.</span></h3>
  <p>Designed & Built by Engineer Abhishek Meena</p>
  <p>© 2026 All Rights Reserved.</p>
</motion.footer>
    </div>
  );
}

export default App;