"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Github,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  Moon,
  Phone,
  Send,
  Sun,
  X,
} from "lucide-react";

import portfolioStyles from "../../styles/Portfolio.module.scss";
import styles from "./contact.module.scss";

const nav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  
  { label: "Contact", href: "/contact" },
];

export default function ContactPage() {
  const [dark, setDark] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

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

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject || "Portfolio Inquiry"
    );

    const body = encodeURIComponent(
      `Name: ${form.name}

Email: ${form.email}

Message:
${form.message}`
    );

    window.location.href =
      `mailto:vihangaherath5@gmail.com?subject=${subject}&body=${body}`;
  };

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
          CONTACT PAGE
      ========================== */}

      <section className={styles.contactPage}>
        <div className={styles.intro}>
          <span className={styles.eyebrow}>
            Get in touch
          </span>

          <h1>
            Let&apos;s <em>Connect.</em>
          </h1>

          <p>
            Have an opportunity, project idea, collaboration, or just want to
            say hello? I&apos;m always open to conversations around data,
            artificial intelligence, software development, and new
            opportunities.
          </p>
        </div>

        <div className={styles.contactGrid}>
          {/* =========================
              LEFT COLUMN
          ========================== */}

          <aside className={styles.contactInfo}>
            <div className={styles.sectionTitle}>
              <span>01 / Contact</span>
              <h2>Contact Information</h2>
            </div>

            <div className={styles.contactList}>
              <a
                className={styles.contactItem}
                href="mailto:vihangaherath5@gmail.com"
              >
                <div className={styles.contactIcon}>
                  <Mail size={20} />
                </div>

                <div>
                  <span>Email me</span>
                  <strong>
                    vihangaherath5@gmail.com
                  </strong>
                </div>
              </a>

              <a
                className={styles.contactItem}
                href="tel:+94711164093"
              >
                <div className={styles.contactIcon}>
                  <Phone size={20} />
                </div>

                <div>
                  <span>Call me</span>
                  <strong>
                    +94 71 116 4093
                  </strong>
                </div>
              </a>

              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <MessageSquare size={20} />
                </div>

                <div>
                  <span>Social media</span>

                  <div className={styles.socials}>
                    <a
                      href="https://linkedin.com/in/vihanga-amandi"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="LinkedIn"
                    >
                      <Linkedin size={18} />
                    </a>

                    <a
                      href="https://github.com/vihanga-amandi"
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
              </div>
            </div>

            <div className={styles.statusCard}>
              <div className={styles.statusTop}>
                <span className={styles.statusDot} />
                <span>Current Status</span>
              </div>

              <h3>
                Open to internship opportunities
              </h3>

              <p>
                I&apos;m currently focused on developing my skills in Data
                Science, Artificial Intelligence, Machine Learning, and modern
                software development while actively exploring internship
                opportunities.
              </p>

              <div className={styles.statusTags}>
                <span>Data Science</span>
                <span>AI / ML</span>
                <span>Analytics</span>
              </div>
            </div>
          </aside>

          {/* =========================
              CONTACT FORM
          ========================== */}

          <div className={styles.formCard}>
            <div className={styles.formHeader}>
              <span>02 / Message</span>

              <h2>
                Send me a message.
              </h2>

              <p>
                Fill in the form and I&apos;ll get back to you as soon as
                possible.
              </p>
            </div>

            <form
              className={styles.form}
              onSubmit={handleSubmit}
            >
              <div className={styles.formRow}>
                <div className={styles.field}>
                  <label htmlFor="name">
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your Name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="email">
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="subject">
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  placeholder="Your Inquiry"
                  value={form.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.field}>
                <label htmlFor="message">
                  Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  placeholder="Your Message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={7}
                />
              </div>

              <button
                type="submit"
                className={styles.submitButton}
              >
                Send Message
                <Send size={18} />
              </button>
            </form>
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