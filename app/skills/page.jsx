"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  BrainCircuit,
  Code2,
  Github,
  Languages,
  Linkedin,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import portfolioStyles from "../../styles/Portfolio.module.scss";
import styles from "./skills.module.scss";

const nav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },

  { label: "Contact", href: "/contact" },
];

const technicalSkills = [
  "Python",
  "Java",
  "R",
  "MySQL",
  "HTML",
  "CSS",
  "JavaScript",
  "MongoDB",
  "Postman",
  "Machine Learning",
  "Data Analytics",
  "Spring Boot",
  "React",
  "React Native",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Power BI",
  "Git",
];

const softSkills = [
  "Problem Solving",
  "Analytical Thinking",
  "Logical Reasoning",
  "Collaboration",
  "Adaptability",
  "Leadership",
  "Time Management",
  "Self Learning",
  "Communication",
];

const languages = [
  {
    name: "English",
    level: "Professional Working Proficiency",
  },
  {
    name: "Sinhala",
    level: "Native Proficiency",
  },
];

export default function SkillsPage() {
 const [dark, setDark] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

useEffect(() => {
  const currentTheme =
    document.documentElement.dataset.theme;

  setDark(currentTheme === "dark");
}, []);

useEffect(() => {
  if (dark === null) return;

  const theme = dark ? "dark" : "light";

  document.documentElement.dataset.theme = theme;

  localStorage.setItem(
    "vihanga-theme",
    theme
  );
}, [dark]);

  return (
    <main className={styles.page}>
      <div className={styles.noise} aria-hidden="true" />

      {/* NAVBAR */}
      <header className={portfolioStyles.header}>
        <Link
          className={portfolioStyles.brand}
          href="/"
          aria-label="Vihanga Amandi home"
        >
          <span>VA</span>
          <strong>Vihanga Amandi</strong>
        </Link>

        <nav
          className={`${portfolioStyles.nav} ${
            menuOpen ? portfolioStyles.navOpen : ""
          }`}
        >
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

        <div className={portfolioStyles.headerActions}>
          <button
            type="button"
            className={portfolioStyles.themeButton}
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle theme"
          >
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={portfolioStyles.menuButton}
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      {/* PAGE CONTENT */}
      <section className={styles.skillsPage}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>
            Skills & Capabilities
          </span>

          <h1>
            My <em>Skills.</em>
          </h1>

          <p>
            A comprehensive overview of my technical expertise, soft skills,
            and communication capabilities across data science, software
            development, and modern technologies.
          </p>
        </div>

        <div className={styles.skillsGrid}>
          {/* TECHNICAL */}
          <article className={styles.skillPanel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelIcon}>
                <Code2 size={24} />
              </div>

              <div>
                <span>01 / Technical</span>
                <h2>Technical Skills</h2>
              </div>
            </div>

            <p className={styles.panelDescription}>
              Technologies and tools I use across programming, data analysis,
              databases, backend development, and modern interfaces.
            </p>

            <div className={styles.techTags}>
              {technicalSkills.map((skill) => (
                <span key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>

          {/* SOFT SKILLS */}
          <article className={styles.skillPanel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelIcon}>
                <BrainCircuit size={24} />
              </div>

              <div>
                <span>02 / Personal strengths</span>
                <h2>Soft Skills</h2>
              </div>
            </div>

            <p className={styles.panelDescription}>
              Strengths that help me approach problems clearly, work
              effectively with others, and keep learning continuously.
            </p>

            <div className={styles.softList}>
              {softSkills.map((skill, index) => (
                <div
                  className={styles.softItem}
                  key={skill}
                >
                  <span className={styles.softNumber}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <strong>
                    {skill}
                  </strong>

                  <span className={styles.softDot} />
                </div>
              ))}
            </div>
          </article>

          {/* LANGUAGES */}
          <article className={styles.skillPanel}>
            <div className={styles.panelHeader}>
              <div className={styles.panelIcon}>
                <Languages size={24} />
              </div>

              <div>
                <span>03 / Communication</span>
                <h2>Languages</h2>
              </div>
            </div>

            <p className={styles.panelDescription}>
              Languages I use for academic work, collaboration, communication,
              and professional environments.
            </p>

            <div className={styles.languageList}>
              {languages.map((language, index) => (
                <div
                  className={styles.languageItem}
                  key={language.name}
                >
                  <div className={styles.languageTop}>
                    <span>
                      0{index + 1}
                    </span>

                    <strong>
                      {language.name}
                    </strong>
                  </div>

                  <p>
                    {language.level}
                  </p>

                  <div className={styles.languageBar}>
                    <span
                      style={{
                        width:
                          language.name === "Sinhala"
                            ? "100%"
                            : "88%",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={portfolioStyles.footer}>
        <div>
          <span className={portfolioStyles.footerMark}>
            VA
          </span>

          <p>
            Designed around data, curiosity, and calm ocean tones.
          </p>
        </div>

        <div className={styles.footerRight}>
          <p>
            © {new Date().getFullYear()} Vihanga Amandi.
            All rights reserved.
          </p>

          {/* <div className={styles.footerSocials}>
            <a
              href="https://linkedin.com/in/vihanga-amandi"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>

            <a
              href="https://github.com/vihanga-amandi"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
          </div> */}
        </div>
      </footer>
    </main>
  );
}