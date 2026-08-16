"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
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
  Sun,
  X,
} from "lucide-react";

import portfolioStyles from "../../styles/Portfolio.module.scss";
import styles from "./about.module.scss";
const BASE_PATH = "/vihanga-portfolio";
const nav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },

  { label: "Contact", href: "/contact" },
];

export default function AboutPage() {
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
          className={`${portfolioStyles.nav} ${menuOpen ? portfolioStyles.navOpen : ""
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
          ABOUT PAGE
      ========================== */}

      <section className={styles.aboutPage}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>
            Get to know me
          </span>

          <h1>
            About <em>Me.</em>
          </h1>

          <p>
            A motivated Data Science undergraduate passionate about AI,
            Machine Learning, data analytics, and building intelligent,
            data-driven solutions.
          </p>
        </div>

        <div className={styles.aboutGrid}>
          {/* =========================
              LEFT COLUMN
          ========================== */}

          <aside className={styles.sidebar}>
            <div className={styles.photoWrapper}>
              <div className={styles.photoRing}>
                <Image

                  src="/vihanga-portfolio/vihanga-amandi.png"
                  alt="Vihanga Amandi"
                
                fill
                priority
                sizes="(max-width: 900px) 340px, 370px"
                />
              </div>

              <div
                className={styles.photoOrbit}
                aria-hidden="true"
              />
            </div>

            <div className={styles.infoCard}>
              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <MapPin size={18} />
                </div>

                <div className={styles.infoText}>
                  <span>Location</span>
                  <strong>Gampaha, Sri Lanka</strong>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <GraduationCap size={18} />
                </div>

                <div className={styles.infoText}>
                  <span>Education</span>
                  <strong>SLIIT</strong>
                  <small>Data Science</small>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <Mail size={18} />
                </div>

                <div className={styles.infoText}>
                  <span>Email</span>

                  <a href="mailto:vihangaherath5@gmail.com">
                    vihangaherath5@gmail.com
                  </a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.infoIcon}>
                  <Phone size={18} />
                </div>

                <div className={styles.infoText}>
                  <span>Phone</span>

                  <a href="tel:+94711164093">
                    +94 71 116 4093
                  </a>
                </div>
              </div>

              <div className={styles.infoDivider} />

              <div className={styles.socials}>
                <a
                  href="https://www.linkedin.com/in/vihanga-amandi-b69433411"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href="https://github.com/VihangaAmandi"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <Github size={18} />
                </a>

                <a
                  href="https://www.instagram.com/immoch_i_/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            <a
              className={styles.resumeButton}
              href={`${BASE_PATH}/Vihanga-Amandi-Resume.pdf`}
              target="_blank"
              rel="noreferrer"
            >
              <Download size={18} />

              Download Resume
            </a>
          </aside>

          {/* =========================
              RIGHT COLUMN
          ========================== */}

          <div className={styles.content}>
            <section className={styles.journey}>
              <div className={styles.sectionHeading}>
                <span>01 / My story</span>
                <h2>My Journey</h2>
              </div>

              <p>
                My journey into the world of technology began with a deep
                curiosity about how digital systems work and how they can be
                used to solve real-world problems.
              </p>

              <p>
                This curiosity led me to pursue Data Science at the Sri Lanka
                Institute of Information Technology, where I started building
                a strong foundation in programming, data analysis, software
                development, Artificial Intelligence, and Machine Learning.
              </p>

              <p>
                Along the way, I faced challenges in understanding complex
                concepts and debugging code, but these experiences strengthened
                my problem-solving skills, analytical thinking, and resilience.
              </p>

              <p>
                Through academic and personal projects, I have gained practical
                experience across machine learning, data analytics, web
                development, backend systems, and mobile application
                development.
              </p>

              <p>
                Gradually, my passion for technology has grown into a
                commitment to continuous learning. Today, I am focused on
                improving my skills and building impactful, data-driven
                solutions with the goal of contributing meaningfully to the
                future of technology.
              </p>
            </section>

            {/* =========================
                EDUCATION
            ========================== */}

            <section className={styles.educationBlock}>
              <div className={styles.sectionHeading}>
                <span>02 / Education</span>
                <h2>Education</h2>
              </div>

              <div className={styles.timeline}>
                <article className={styles.timelineItem}>
                  <div className={styles.timelineRail}>
                    <span />
                  </div>

                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTitleRow}>
                      <h3>BSc (Hons) in Data Science</h3>

                      <span>2024 — 2028</span>
                    </div>

                    <strong>
                      Sri Lanka Institute of Information Technology (SLIIT)
                    </strong>

                    <p className={styles.specialization}>
                      Specializing in Data Science
                    </p>

                    <p>
                      GPA 3.39 · Focused on Artificial Intelligence, Machine
                      Learning, Big Data Analytics, Statistical Modeling, and
                      modern data-driven technologies.
                    </p>
                  </div>
                </article>

                <article className={styles.timelineItem}>
                  <div className={styles.timelineRail}>
                    <span />
                  </div>

                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTitleRow}>
                      <h3>Diploma in English Language</h3>

                      <span>2023 — 2024</span>
                    </div>

                    <strong>IMBS Green Campus</strong>

                    <p className={styles.specialization}>
                      Professional Communication
                    </p>

                    <p>
                      GPA 3.72 · Business English A · Communication Skills A+
                      · Soft Skills Development A-.
                    </p>
                  </div>
                </article>

                <article className={styles.timelineItem}>
                  <div className={styles.timelineRail}>
                    <span />
                  </div>

                  <div className={styles.timelineContent}>
                    <div className={styles.timelineTitleRow}>
                      <h3>G.C.E. Advanced Level</h3>

                      <span>2020 — 2022</span>
                    </div>

                    <strong>President College Minuwangoda</strong>

                    <p className={styles.specialization}>
                      Bio Technology Stream
                    </p>

                    <p>
                      Bio System Technology C · Information Communication
                      Technology C · Science for Technology S.
                    </p>
                  </div>
                </article>
              </div>
            </section>

            {/* =========================
                CURRENT FOCUS
            ========================== */}

            <section className={styles.focusBlock}>
              <div className={styles.sectionHeading}>
                <span>03 / Current focus</span>
                <h2>What I’m building toward.</h2>
              </div>

              <div className={styles.focusGrid}>
                <article>
                  <span>01</span>

                  <h3>Artificial Intelligence</h3>

                  <p>
                    Exploring intelligent systems, prediction models, and
                    practical AI applications.
                  </p>
                </article>

                <article>
                  <span>02</span>

                  <h3>Machine Learning</h3>

                  <p>
                    Strengthening knowledge in model development, data
                    preparation, and evaluation.
                  </p>
                </article>

                <article>
                  <span>03</span>

                  <h3>Data Analytics</h3>

                  <p>
                    Transforming datasets into meaningful insights and useful
                    visual stories.
                  </p>
                </article>

                <article>
                  <span>04</span>

                  <h3>Software Development</h3>

                  <p>
                    Building web and mobile systems around clean APIs,
                    databases, and modern interfaces.
                  </p>
                </article>
              </div>
            </section>
          </div>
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

        <p>
          © {new Date().getFullYear()} Vihanga Amandi. All rights reserved.
        </p>
      </footer>
    </main>
  );
}