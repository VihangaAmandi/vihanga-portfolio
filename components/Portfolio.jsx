"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  Download,
  Github,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import styles from "../styles/Portfolio.module.scss";
const BASE_PATH = "/vihanga-portfolio";
const nav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },

  { label: "Contact", href: "/contact" },
];

const projects = [
  {
    number: "01",
    category: "AI / Machine Learning",
    title: "AI Driven Microfinance Loan Risk Prediction",
    text: "Developed a dashboard using Spring Boot and MongoDB, implemented CRUD operations, and integrated REST APIs for real time data visualization.",
    stack: ["Spring Boot", "MongoDB", "REST API", "AI/ML"],
    image: `${BASE_PATH}/projects/microfinance.png`,
  },

  {
    number: "02",
    category: "Web Based Application",
    title: "School Management System",
    text: "Full Stack School Management System — a web based university project designed to manage student enrollments, attendance tracking, and grading through a centralized administrative dashboard.",
    stack: ["Full Stack", "Web Application", "Role-Based Auth"],
    image: `${BASE_PATH}/projects/school-management.png`,
  },

  {
    number: "03",
    category: "Mobile Development",
    title: "Fitness Tracker",
    text: "Full stack fitness tracking app featuring workout, nutrition, goal, and progress tracking with gamified XP, levels and interactive dashboards.",
    stack: ["MERN", "React Native", "MongoDB", "Postman"],
    image: `${BASE_PATH}/projects/fitness-tracker.png`,
  },

  {
    number: "04",
    category: "Data Analytics",
    title: "Customer Shopping Behavior Analysis",
    text: "Analyzed customer shopping behavior using Python, SQL and PostgreSQL to identify purchasing patterns and customer segments.",
    stack: ["Python", "SQL", "PostgreSQL", "Power BI"],
    image: `${BASE_PATH}/projects/shopping-analysis.png`,
  },
];

const skillGroups = [
  {
    icon: BrainCircuit,
    title: "AI & Machine Learning",
    text: "Building intelligent, data driven solutions and exploring predictive modeling.",
    items: [
      "Machine Learning",
      "Statistical Modeling",
      "Python",
      "Data Analytics",
    ],
  },
  {
    icon: BarChart3,
    title: "Data & Analytics",
    text: "Turning raw datasets into clear insights, patterns, and business ready visualizations.",
    items: ["PostgreSQL", "MySQL", "Power BI", "R"],
  },
  {
    icon: Code2,
    title: "Application Development",
    text: "Developing responsive web and mobile products around clean APIs and modern UI.",
    items: ["Java", "Spring Boot", "React / Next.js", "React Native"],
  },
  {
    icon: Database,
    title: "Tools & Databases",
    text: "Working confidently across databases, API testing, version control, and backend tooling.",
    items: ["MongoDB", "Postman", "Git", "Node.js"],
  },
];

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionHeading({ eyebrow, title, copy }) {
  return (
    <motion.div
      className={styles.sectionHeading}
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </motion.div>
  );
}

export default function Portfolio() {
  const [dark, setDark] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const currentTheme = document.documentElement.dataset.theme;

    setDark(currentTheme === "dark");
  }, []);

  useEffect(() => {
    if (dark === null) return;

    const theme = dark ? "dark" : "light";

    document.documentElement.dataset.theme = theme;

    localStorage.setItem("vihanga-theme", theme);
  }, [dark]);

  return (
    <main className={styles.page}>
      <div className={styles.noise} aria-hidden="true" />
      <header className={styles.header}>
        <Link
          className={styles.brand}
          href="/"
          aria-label="Vihanga Amandi home"
        >
          <span>VA</span>
          <strong>Vihanga Amandi</strong>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`}>
          {nav.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.headerActions}>
          <button
            className={styles.themeButton}
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            className={styles.menuButton}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroAura} />
        <div className={styles.heroGrid}>
          <motion.div
            className={styles.heroCopy}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className={styles.availability}>
              <span /> Open to Data Science internship opportunities
            </div>
            <p className={styles.heroKicker}>Hello, I’m</p>
            <h1>
              Vihanga
              <br />
              <em>Amandi.</em>
            </h1>
            <p className={styles.heroLead}>
              Data Science undergraduate transforming curiosity into intelligent
              systems, meaningful analytics, and polished digital experiences.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#projects">
                Explore my work <ArrowDown size={17} />
              </a>
              <a
                className={styles.secondaryButton}
                  href={`${BASE_PATH}/Vihanga-Amandi-Resume.pdf`}
                target="_blank"
              >
                Resume <Download size={17} />
              </a>
            </div>
            <div className={styles.quickSocials}>
              <a
                href="https://github.com/VihangaAmandi"
                target="_blank"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href="https://www.linkedin.com/in/vihanga-amandi-b69433411"
                target="_blank"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="https://www.instagram.com/immoch_i_/"
                target="_blank"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.08 }}
          >
            <div className={styles.imageFrame}>
              <Image

                src="/vihanga-portfolio/vihanga-amandi.png"
                alt="Vihanga Amandi"
              
              fill
              priority
              unoptimized
              className={styles.heroProfileImage}
              />

              <div className={styles.imageOverlay} />
            </div>
            <div className={styles.floatingCardTop}>
              <Sparkles size={18} /> AI · ML · Data
            </div>
            <div className={styles.floatingCardBottom}>
              <span>Based in</span>
              <strong>Gampaha, Sri Lanka</strong>
            </div>
            <div className={styles.orbit} aria-hidden="true" />
          </motion.div>
        </div>
      </section>

      <section className={styles.about} id="about">
        <SectionHeading
          eyebrow="01 / About"
          title="Curiosity became my direction."
        />
        <div className={styles.aboutGrid}>
          <motion.div
            className={styles.aboutIntro}
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <p>
              I’m a motivated Data Science undergraduate passionate about AI,
              Machine Learning, data analytics, and building technology that
              solves real world problems.
            </p>
          </motion.div>
          <motion.div
            className={styles.journey}
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <h3>My journey</h3>
            <p>
              My interest in technology started with a simple question: how do
              digital systems work, and how can they be used to solve meaningful
              problems? Studying Data Science at SLIIT has helped me build a
              foundation in programming, data analysis, software development, AI
              and machine learning.
            </p>
            <p>
              Working through complex concepts and debugging challenges
              strengthened my problem solving mindset and resilience. Today, I’m
              focused on continuous learning and building impactful, data driven
              solutions while growing toward a professional career in
              technology.
            </p>
          </motion.div>
        </div>
        <div className={styles.aboutFacts}>
          <div>
            <span>Location</span>
            <strong>Gampaha, Sri Lanka</strong>
          </div>
          <div>
            <span>Focus</span>
            <strong>AI · ML · Analytics</strong>
          </div>
          <div>
            <span>Education</span>
            <strong>SLIIT · Data Science</strong>
          </div>
          <div>
            <span>Languages</span>
            <strong>English · Sinhala</strong>
          </div>
        </div>
      </section>

      <section className={styles.skills} id="skills">
        <SectionHeading
          eyebrow="02 / Expertise"
          title="Data thinking. Product mindset."
          copy="A balanced toolkit across analytics, intelligent systems, backend development, and modern interfaces."
        />
        <div className={styles.skillGrid}>
          {skillGroups.map(({ icon: Icon, title, text, items }, index) => (
            <motion.article
              key={title}
              className={styles.skillCard}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
            >
              <div className={styles.skillIcon}>
                <Icon size={22} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className={styles.tags}>
                {items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
        <div className={styles.softSkills}>
          {[
            "Problem Solving",
            "Analytical Thinking",
            "Logical Reasoning",
            "Collaboration",
            "Adaptability",
            "Leadership",
            "Time Management",
            "Self Learning",
            "Communication",
          ].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>
      <section className={styles.projects} id="projects">
        <SectionHeading
          eyebrow="03 / Selected work"
          title="Projects built around real problems."
          copy="Academic and personal work spanning machine learning, analytics, web applications, and mobile experiences."
        />

        <div className={styles.projectList}>
          {projects.map((project) => (
            <article
              key={project.title}
              className={styles.projectCard}
              style={{
                backgroundImage: `url("${project.image}")`,
              }}
            >
              <div className={styles.projectOverlay} />

              <div className={styles.projectContent}>
                <div className={styles.projectTop}>
                  <span className={styles.projectNumber}>{project.number}</span>

                  <span className={styles.projectCategory}>
                    {project.category}
                  </span>
                </div>

                <div className={styles.projectBottom}>
                  <div className={styles.projectText}>
                    <span className={styles.projectLabel}>
                      Selected Project
                    </span>

                    <h3>{project.title}</h3>

                    <p>{project.text}</p>

                    <div className={styles.projectStack}>
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.projectArrow}>
                    <ArrowUpRight size={23} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.education} id="education">
        <SectionHeading
          eyebrow="04 / Education"
          title="Learning with intention."
        />
        <div className={styles.timeline}>
          <article>
            <div className={styles.timelineIcon}>
              <GraduationCap size={21} />
            </div>
            <div>
              <span>2024 — 2028</span>
              <h3>BSc (Hons) in Data Science</h3>
              <strong>
                Sri Lanka Institute of Information Technology (SLIIT)
              </strong>
              <p>
                GPA 3.39 · Focused on Artificial Intelligence, Machine Learning,
                Big Data Analytics, and Statistical Modeling.
              </p>
            </div>
          </article>
          <article>
            <div className={styles.timelineIcon}>
              <GraduationCap size={21} />
            </div>
            <div>
              <span>2023 — 2024</span>
              <h3>Diploma in English Language</h3>
              <strong>IMBS Green Campus</strong>
              <p>
                GPA 3.72 · Business English A · Communication Skills A+ · Soft
                Skills Development A-.
              </p>
            </div>
          </article>
          <article>
            <div className={styles.timelineIcon}>
              <GraduationCap size={21} />
            </div>
            <div>
              <span>2020 — 2022</span>
              <h3>G.C.E. Advanced Level · Bio Technology Stream</h3>
              <strong>President College Minuwangoda</strong>
              <p>Bio System Technology C · ICT C · Science for Technology S.</p>
            </div>
          </article>
        </div>
        <div className={styles.certBlock}>
          <div className={styles.certHeader}>
            <span>Learning & Recognition</span>

            <h3>Achievements & Certifications</h3>

            <p>
              Academic achievements and professional certifications that reflect
              my continuous learning in data science, analytics, programming,
              cloud technologies, and modern software development.
            </p>
          </div>

          <div className={styles.certGrid}>
            <article className={styles.certCard}>
              <div className={styles.certImage}>
                <img
                 src={`${BASE_PATH}/certificates/mongodb.png`} 
                  alt="MongoDB Python Developer Path Certificate"
                />
              </div>

              <div className={styles.certContent}>
                <div className={styles.certTop}>
                  <span className={styles.certType}>Certificate</span>
                  <span className={styles.certYear}>2026</span>
                </div>

                <h4>MongoDB Python Developer Path</h4>

                <p className={styles.certProvider}>MongoDB</p>

                <p className={styles.certDescription}>
                  Completed the MongoDB Python Developer learning path focused
                  on database integration, querying, CRUD operations, and
                  building applications using Python with MongoDB.
                </p>

                <div className={styles.certFooter}>
                  <span>Database Development</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </article>

            <article className={styles.certCard}>
              <div className={styles.certImage}>
                <img
                  src={`${BASE_PATH}/certificates/cisco-data-analytics.png`}
                  alt="Cisco Data Analytics Essentials Certificate"
                />
              </div>

              <div className={styles.certContent}>
                <div className={styles.certTop}>
                  <span className={styles.certType}>Certificate</span>
                  <span className={styles.certYear}>Cisco</span>
                </div>

                <h4>Data Analytics Essentials</h4>

                <p className={styles.certProvider}>Cisco</p>

                <p className={styles.certDescription}>
                  Developed foundational knowledge in data analysis, data
                  transformation, visualization, interpretation, and using
                  analytical techniques to derive meaningful insights from
                  datasets.
                </p>

                <div className={styles.certFooter}>
                  <span>Data Analytics</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </article>

            <article className={styles.certCard}>
              <div className={styles.certImage}>
                <img
                 src={`${BASE_PATH}/certificates/python-beginners.png`}
                  alt="Python for Beginners Certificate"
                />
              </div>

              <div className={styles.certContent}>
                <div className={styles.certTop}>
                  <span className={styles.certType}>Certificate</span>
                  <span className={styles.certYear}>UOM</span>
                </div>

                <h4>Python for Beginners</h4>

                <p className={styles.certProvider}>University of Moratuwa</p>

                <p className={styles.certDescription}>
                  Completed introductory Python training covering programming
                  fundamentals, variables, conditions, loops, functions,
                  structured problem solving, and basic application development.
                </p>

                <div className={styles.certFooter}>
                  <span>Programming</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </article>

            <article className={styles.certCard}>
              <div className={styles.certImage}>
                <img
                src={`${BASE_PATH}/certificates/aws-devops.png`}
                  alt="Getting Started with DevOps on AWS Certificate"
                />
              </div>

              <div className={styles.certContent}>
                <div className={styles.certTop}>
                  <span className={styles.certType}>Certificate</span>
                  <span className={styles.certYear}>AWS</span>
                </div>

                <h4>Getting Started with DevOps on AWS</h4>

                <p className={styles.certProvider}>Amazon Web Services</p>

                <p className={styles.certDescription}>
                  Explored core DevOps concepts on AWS including continuous
                  integration, continuous delivery, automation, cloud workflows,
                  and modern software delivery practices.
                </p>

                <div className={styles.certFooter}>
                  <span>Cloud & DevOps</span>
                  <ArrowUpRight size={17} />
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className={styles.contactInner}>
          <SectionHeading
            eyebrow="05 / Contact"
            title="Let’s build something meaningful."
            copy="I’m open to internship opportunities, collaborations, and conversations around data, AI, and software products."
          />
          <div className={styles.contactGrid}>
            <a href="mailto:vihangaherath5@gmail.com">
              <Mail size={20} />
              <span>Email</span>
              <strong>vihangaherath5@gmail.com</strong>
              <ArrowUpRight size={18} />
            </a>
            <a href="tel:+94711164093">
              <Phone size={20} />
              <span>Phone</span>
              <strong>+94 71 116 4093</strong>
              <ArrowUpRight size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/vihanga-amandi-b69433411"
              target="_blank"
            >
              <Linkedin size={20} />
              <span>LinkedIn</span>
              <strong>vihanga-amandi</strong>
              <ArrowUpRight size={18} />
            </a>
            <a href="https://github.com/VihangaAmandi" target="_blank">
              <Github size={20} />
              <span>GitHub</span>
              <strong>vihanga-amandi</strong>
              <ArrowUpRight size={18} />
            </a>
          </div>
          <div className={styles.location}>
            <MapPin size={18} /> Gampaha, Sri Lanka
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <span className={styles.footerMark}>VA</span>
          <p>Designed around data, curiosity, and calm ocean tones.</p>
        </div>
        <p>© {new Date().getFullYear()} Vihanga Amandi. All rights reserved.</p>
      </footer>
    </main>
  );
}
