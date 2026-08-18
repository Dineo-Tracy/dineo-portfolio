import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Palette,
  Send,
  Sparkles,
  Sun,
  X,
  Award,
  ExternalLink,
  Download,
} from "lucide-react";

const skills = {
  "Data & Analytics": [
    "Python",
    "SQL",
    "Power BI",
    "R",
    "Pandas",
    "Data Cleaning",
    "ETL",
    "Data Visualisation",
  ],
  Development: [
    "Java",
    "JavaScript",
    "TypeScript",
    "PHP",
    "React",
    "HTML",
    "CSS",
  ],
  "Cloud & Tools": [
    "Microsoft Azure",
    "Git",
    "GitHub",
    "VS Code",
    "PostgreSQL",
    "MySQL",
  ],
};

const projects = [
  {
    id: 1,
    category: "Data",
    number: "01",
    title: "CMD Dashboard",
    description:
      "A data and revenue analytics solution combining data cleaning, transformation, SQL, R and Power BI to turn operational information into useful business insights.",
    technologies: ["R", "SQL", "Power BI", "ETL"],
    icon: BarChart3,
  },
];

const certifications = [
  {
    title: "Azure Fundamentals",
    code: "AZ-900",
    description: "Microsoft Azure fundamentals and cloud concepts.",
  },
  {
    title: "Azure Virtual Desktop",
    code: "AZ-140",
    description: "Azure Virtual Desktop deployment and management.",
  },
  {
    title: "Azure Administrator",
    code: "AZ-104",
    description: "Azure administration, infrastructure and services.",
  },
];

const navItems = [
  ["about", "About"],
  ["skills", "Skills"],
  ["experience", "Experience"],
  ["work", "Projects"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
  });

  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -100]);

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const closeMobile = () => setMobileOpen(false);

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const message = form.get("message");

    const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:dineomalungane8@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main className={`site ${darkMode ? "dark" : ""}`}>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />

      <div className="noise" />

      <div className="background-shape shape-one" />
      <div className="background-shape shape-two" />
      <div className="background-shape shape-three" />

      {/* NAVIGATION */}
      <nav className="nav">
        <a className="logo" href="#home" onClick={closeMobile}>
          DT<span>.</span>
        </a>

        <div className={`nav-links ${mobileOpen ? "mobile-active" : ""}`}>
          {navItems.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={closeMobile}>
              {label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          <a className="contact-pill desktop-contact" href="#contact">
            Let's talk <ArrowUpRight size={16} />
          </a>

          <button
            className="mobile-menu"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <motion.div
          className="hero-glow"
          animate={{
            scale: [1, 1.08, 1],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="hero-content"
          style={{ y: heroY }}
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
        >
          <motion.div
            className="eyebrow"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <span className="status-dot" />
            Available for opportunities
            <Sparkles size={13} />
          </motion.div>

          <motion.p
            className="intro"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            Hi, I'm Dineo Tracy.
          </motion.p>

          <motion.h1
            variants={{
              hidden: {
                opacity: 0,
                y: 50,
                filter: "blur(12px)",
              },
              show: {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              },
            }}
            transition={{ duration: 1 }}
          >
            DATA
            <span>ANALYST.</span>
          </motion.h1>

          <motion.p
            className="hero-copy"
            variants={{
              hidden: { opacity: 0, y: 25 },
              show: { opacity: 1, y: 0 },
            }}
          >
            I turn data into insights and ideas into digital experiences.
            With a background in systems development, I enjoy building
            solutions that sit at the intersection of data, technology and
            design.
          </motion.p>

          <motion.div
            className="hero-actions"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0 },
            }}
          >
            <a href="#work" className="primary-btn">
              Explore my work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="text-btn">
              Let's connect <ArrowDown size={17} />
            </a>
          </motion.div>

          <motion.div
            className="social-row"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1 },
            }}
          >
            <a
              href="https://github.com/Dineo-Tracy"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>

            <a
              href="https://www.linkedin.com/in/dineo-malungane-0b97872aa/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>

            <a
              href="mailto:dineomalungane8@gmail.com"
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
          </motion.div>
        </motion.div>

        {/* FLOATING CARDS */}
        <motion.div
          className="floating-stack"
          animate={{
            y: [0, -15, 0],
            rotate: [-2, 2, -2],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <motion.div
            className="stack-card card-data"
            whileHover={{ x: -12, scale: 1.03 }}
          >
            <div className="card-icon">
              <Database size={21} />
            </div>
            <div>
              <strong>DATA</strong>
              <small>Analyse · Visualise · Decide</small>
            </div>
          </motion.div>

          <motion.div
            className="stack-card card-code"
            whileHover={{ x: 12, scale: 1.03 }}
          >
            <div className="card-icon">
              <Code2 size={21} />
            </div>
            <div>
              <strong>SOFTWARE</strong>
              <small>Build · Automate · Solve</small>
            </div>
          </motion.div>

          <motion.div
            className="stack-card card-design"
            whileHover={{ x: -10, scale: 1.03 }}
          >
            <div className="card-icon">
              <Palette size={21} />
            </div>
            <div>
              <strong>WEB</strong>
              <small>Design · Develop · Create</small>
            </div>
          </motion.div>
        </motion.div>

        <div className="scroll-cue">
          <span>Scroll to explore</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <p className="section-label">01 — ABOUT ME</p>

        <div className="about-grid">
          <motion.div
            className="about-heading"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <span className="small-kicker">A little about me</span>

            <h2>
              More than a
              <em> data person.</em>
            </h2>
          </motion.div>

          <motion.div
            className="about-copy"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <p>
              I'm a Systems Development graduate with a growing focus on data
              analytics, business intelligence and technology-driven
              problem-solving.
            </p>

            <p>
              I enjoy the entire journey behind a useful solution — from
              understanding raw data and cleaning it, to transforming it,
              analysing it and presenting the results in a way that people can
              actually use.
            </p>

            <p>
              My development background also allows me to think beyond
              dashboards. I enjoy building websites, applications and digital
              experiences that are functional, thoughtful and visually
              engaging.
            </p>

            <div className="about-stats">
              <div>
                <strong>01</strong>
                <span>Systems Development</span>
              </div>

              <div>
                <strong>02</strong>
                <span>Data & Analytics</span>
              </div>

              <div>
                <strong>03</strong>
                <span>Web & Software</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <p className="section-label">02 — TOOLKIT</p>

        <div className="section-heading-row">
          <h2>
            Things I like to
            <em> build with.</em>
          </h2>

          <p>
            A growing toolkit spanning analytics, software development,
            cloud and modern web technologies.
          </p>
        </div>

        <div className="skill-groups">
          {Object.entries(skills).map(([category, items], groupIndex) => (
            <motion.div
              className="skill-group"
              key={category}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: groupIndex * 0.1 }}
            >
              <div className="skill-group-title">
                <Layers3 size={18} />
                <h3>{category}</h3>
              </div>

              <div className="skill-cloud">
                {items.map((skill, index) => (
                  <motion.span
                    key={skill}
                    className="skill-chip"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: index * 0.04,
                    }}
                    whileHover={{
                      y: -7,
                      rotate: index % 2 ? 2 : -2,
                      scale: 1.05,
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section experience">
        <p className="section-label">03 — EXPERIENCE</p>

        <div className="section-heading-row">
          <h2>
            Where I've been
            <em> growing.</em>
          </h2>

          <p>
            Building practical experience while developing a stronger
            foundation across data, software and technology.
          </p>
        </div>

        <div className="timeline">
          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="timeline-dot" />

            <div className="timeline-date">
              Systems Development
            </div>

            <div className="timeline-content">
              <div className="timeline-icon">
                <GraduationCap size={22} />
              </div>

              <div>
                <h3>Diploma in Systems Development</h3>
                <p className="timeline-subtitle">
                  Boston City Campus
                </p>

                <p>
                  Developed a foundation across programming, databases,
                  software development, web technologies and systems analysis.
                  This foundation continues to influence the way I approach
                  data and technology projects.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="timeline-item"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.15 }}
          >
            <div className="timeline-dot" />

            <div className="timeline-date">
              Professional Development
            </div>

            <div className="timeline-content">
              <div className="timeline-icon">
                <BriefcaseBusiness size={22} />
              </div>

              <div>
                <h3>Data, Analytics & Technology</h3>
                <p className="timeline-subtitle">
                  Building practical experience
                </p>

                <p>
                  Developing hands-on experience with data cleaning,
                  transformation, SQL, Power BI, R, Python and reporting
                  workflows while continuing to strengthen my software
                  development skills.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="section work">
        <p className="section-label">04 — SELECTED WORK</p>

        <div className="section-heading-row projects-heading">
          <h2>
            Things I've
            <em> worked on.</em>
          </h2>

          <p>
            More data-analysis projects are coming soon. This section will
            grow as I build and publish more work.
          </p>
        </div>

        <div className="filter-row">
          {["All", "Data", "Development"].map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "active" : ""}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.id}
                layout
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <div className="project-icon">
                    <Icon size={24} />
                  </div>
                </div>

                <div className="project-body">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="technology-list">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="project-footer">
                  <span>Featured project</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            );
          })}

          {/* FUTURE PROJECT CARD */}
          {activeFilter === "All" || activeFilter === "Data" ? (
            <motion.article
              className="project-card coming-soon"
              layout
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="project-top">
                <span className="project-number">02</span>

                <div className="project-icon">
                  <Sparkles size={23} />
                </div>
              </div>

              <div className="project-body">
                <span className="project-category">Coming soon</span>

                <h3>Data Analysis Project</h3>

                <p>
                  A future analytics project exploring a real-world dataset,
                  data cleaning, visualisation and business insights.
                </p>

                <div className="technology-list">
                  <span>Python</span>
                  <span>Pandas</span>
                  <span>Power BI</span>
                </div>
              </div>

              <div className="project-footer">
                <span>In progress</span>
                <Sparkles size={18} />
              </div>
            </motion.article>
          ) : null}
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="section certifications">
        <p className="section-label">05 — CERTIFICATIONS</p>

        <div className="section-heading-row">
          <h2>
            Always
            <em> learning.</em>
          </h2>

          <p>
            Certifications that support my growing interest in cloud,
            technology and modern data-driven environments.
          </p>
        </div>

        <div className="cert-grid">
          {certifications.map((cert, index) => (
            <motion.div
              className="cert-card"
              key={cert.code}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="cert-icon">
                <Award size={22} />
              </div>

              <span>{cert.code}</span>

              <h3>{cert.title}</h3>

              <p>{cert.description}</p>

              <div className="cert-check">
                <Check size={15} />
                Certification
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GITHUB */}
      <section className="github-section">
        <motion.div
          className="github-card"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="github-left">
            <div className="github-icon">
              <Github size={30} />
            </div>

            <div>
              <span>OPEN SOURCE & CODE</span>
              <h2>See what I'm building.</h2>
              <p>
                Explore my repositories, experiments and future projects on
                GitHub.
              </p>
            </div>
          </div>

          <a
            className="github-button"
            href="https://github.com/Dineo-Tracy"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub
            <ExternalLink size={17} />
          </a>
        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <p className="section-label">06 — CONTACT</p>

        <div className="contact-grid">
          <div className="contact-intro">
            <span className="small-kicker">Have a project in mind?</span>

            <h2>
              Let's build something
              <em> meaningful.</em>
            </h2>

            <p>
              Whether you're looking for someone with a passion for data,
              technology or software development, I'd love to hear from you.
            </p>

            <a
              className="email-link"
              href="mailto:dineomalungane8@gmail.com"
            >
              <Mail size={19} />
              dineomalungane8@gmail.com
            </a>

            <div className="contact-socials">
              <a
                href="https://github.com/Dineo-Tracy"
                target="_blank"
                rel="noreferrer"
              >
                <Github size={20} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/dineo-malungane-0b97872aa/"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
            </div>
          </div>

          <motion.form
            className="contact-form"
            onSubmit={handleContactSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={6}
                placeholder="Tell me a little about your project..."
                required
              />
            </div>

            <button type="submit" className="submit-btn">
              Send message
              <Send size={17} />
            </button>
          </motion.form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-brand">
          <a className="logo" href="#home">
            DT<span>.</span>
          </a>

          <p>Data · Software · Web</p>
        </div>

        <div className="footer-links">
          <a href="#about">About</a>
          <a href="#work">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-right">
          <a href="#home" className="back-top">
            Back to top <ChevronDown size={15} />
          </a>

          <span>© 2026 Dineo Tracy Malungane</span>
        </div>
      </footer>
    </main>
  );
}

export default App;