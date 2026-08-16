"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  ArrowUpRight,
  Github,
  Linkedin,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import portfolioStyles from "../../styles/Portfolio.module.scss";
import styles from "./projects.module.scss";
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

export default function ProjectsPage() {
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

      {/* =========================
          NAVBAR
      ========================== */}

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

      {/* =========================
          PROJECTS
      ========================== */}

      <section className={styles.projectsPage}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>
            Selected Work
          </span>

          <h1>
            My <em>Projects.</em>
          </h1>

          <p>
            A selection of academic and personal projects across artificial
            intelligence, data analytics, web development, and mobile
            applications.
          </p>
        </div>

        <div className={styles.projectList}>
          {projects.map((project, index) => (
            <article
              className={`${styles.projectCase} ${
                index % 2 === 1 ? styles.projectReverse : ""
              }`}
              key={project.title}
            >
              {/* PROJECT IMAGE */}
              <div className={styles.projectImageWrap}>
                <img
                  src={project.image}
                  alt={project.title}
                  className={styles.projectImage}
                />

                <div className={styles.projectImageOverlay} />

                <span className={styles.projectIndex}>
                  {project.number}
                </span>
              </div>

              {/* PROJECT DETAILS */}
              <div className={styles.projectDetails}>
                <div className={styles.projectCategory}>
                  {project.category}
                </div>

                <h2>
                  {project.title}
                </h2>

                <p>
                  {project.text}
                </p>

                <div className={styles.projectStack}>
                  {project.stack.map((item) => (
                    <span key={item}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className={styles.projectAction}>
                  <span>
                    Project Overview
                  </span>

                  <div className={styles.projectArrow}>
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* =========================
          FOOTER
      ========================== */}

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