import { useEffect, useState } from "react";

type Theme = "light" | "dark";

type Project = {
  index: string;
  title: string;
  description: string;
  stack: string;
  link: string;
  year: string;
};

const projects: Project[] = [
  {
    index: "01",
    title: "Fuchka",
    year: "2025",
    description:
      "Conversational CRM platform for outreach and customer conversations using natural-language workflows and multi-tenant AI infrastructure.",
    stack:
      "Next.js · TypeScript · Vercel AI SDK · Mastra · LangGraph · RAG",
    link: "https://tryfuchka.com"
  },
  {
    index: "02",
    title: "Decks",
    year: "2025",
    description:
      "AI deck generator that turns a text brief into social-first, print-constrained slide exports with style-aware refinement.",
    stack:
      "Next.js 15 · React 19 · Gemini · Puppeteer · Better Auth · Dodo Payments",
    link: "http://decks.tryfucha.com"
  },
  {
    index: "03",
    title: "Epic Gains",
    year: "2025",
    description:
      "AI-powered fitness product that converts workout videos into structured and editable training programs with progress analytics.",
    stack: "Next.js · TypeScript · Gemini · PostgreSQL · Docker",
    link: "https://epicgains.pro"
  }
];

const competencyTags = [
  "Full-Stack Engineering",
  "AI SaaS",
  "TypeScript",
  "Python",
  "Next.js",
  "Vercel AI SDK",
  "RAG",
  "Agent Orchestration",
  "Multi-Tenant Architecture",
  "Product Engineering"
];

function getInitialTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem("theme");
  if (stored === "light" || stored === "dark") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  const themeLabel =
    theme === "light" ? "Switch to dark mode" : "Switch to light mode";

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="grain" aria-hidden="true" />
      <div className="rule-left" aria-hidden="true" />

      <header className="masthead">
        <a className="monogram" href="#top">
          MG
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#work">Work</a>
          <a href="#craft">Craft</a>
          <a href="#path">Path</a>
        </nav>
        <button
          className="theme-btn"
          type="button"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          aria-label={themeLabel}
          title={themeLabel}
        >
          {theme === "light" ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M12 3.2a.8.8 0 0 1 .8.8v1.2a.8.8 0 0 1-1.6 0V4a.8.8 0 0 1 .8-.8Zm0 14.4a.8.8 0 0 1 .8.8V20a.8.8 0 0 1-1.6 0v-1.6a.8.8 0 0 1 .8-.8ZM4 11.2h1.2a.8.8 0 0 1 0 1.6H4a.8.8 0 0 1 0-1.6Zm14.8 0H20a.8.8 0 0 1 0 1.6h-1.2a.8.8 0 0 1 0-1.6ZM6.05 6.05a.8.8 0 0 1 1.13 0l.85.85a.8.8 0 1 1-1.13 1.13l-.85-.85a.8.8 0 0 1 0-1.13Zm9.79 9.79a.8.8 0 0 1 1.13 0l.85.85a.8.8 0 1 1-1.13 1.13l-.85-.85a.8.8 0 0 1 0-1.13ZM17.95 6.05a.8.8 0 0 1 0 1.13l-.85.85a.8.8 0 1 1-1.13-1.13l.85-.85a.8.8 0 0 1 1.13 0ZM8.03 15.84a.8.8 0 0 1 0 1.13l-.85.85a.8.8 0 1 1-1.13-1.13l.85-.85a.8.8 0 0 1 1.13 0ZM12 7.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5Z"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="currentColor"
                d="M15.2 3.1a.7.7 0 0 1 .86.86A8.2 8.2 0 1 0 20 16.1a.7.7 0 0 1 .86.86A9.6 9.6 0 1 1 15.2 3.1Z"
              />
            </svg>
          )}
        </button>
      </header>

      <main id="top" className="folio">
        <section className="hero">
          <p className="kicker reveal" style={{ animationDelay: "40ms" }}>
            Full-stack AI · Product engineering · Mumbai
          </p>
          <h1 className="display reveal" style={{ animationDelay: "120ms" }}>
            Mehul
            <br />
            Gawde
          </h1>
          <div className="hero-split">
            <p className="lede reveal" style={{ animationDelay: "200ms" }}>
              Building production AI products that scale — TypeScript, Python,
              Next.js, and the Vercel AI SDK, shipped as real multi-tenant
              systems rather than demos.
            </p>
            <div className="hero-cta reveal" style={{ animationDelay: "280ms" }}>
              <a className="btn-ink" href="/Resume.pdf" download>
                Resume
              </a>
              <a className="btn-ghost" href="mailto:mehulgawdenxt@gmail.com">
                Write me
              </a>
            </div>
          </div>

          <dl className="stats">
            <div className="stat reveal" style={{ animationDelay: "340ms" }}>
              <dt>Messages / day</dt>
              <dd>5,000+</dd>
            </div>
            <div className="stat reveal" style={{ animationDelay: "400ms" }}>
              <dt>AI infra cost</dt>
              <dd>−90%</dd>
            </div>
            <div className="stat reveal" style={{ animationDelay: "460ms" }}>
              <dt>Focus</dt>
              <dd>AI SaaS</dd>
            </div>
          </dl>
        </section>

        <section id="work" className="block">
          <header className="block-head">
            <span className="idx">I</span>
            <h2>Selected work</h2>
          </header>
          <ol className="work-list">
            {projects.map((project) => (
              <li key={project.title}>
                <article className="work-row">
                  <span className="work-num">{project.index}</span>
                  <div className="work-body">
                    <div className="work-title-row">
                      <h3>{project.title}</h3>
                      <span className="year">{project.year}</span>
                    </div>
                    <p>{project.description}</p>
                    <p className="stack">{project.stack}</p>
                  </div>
                  <a
                    className="work-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Visit
                    <span aria-hidden="true"> ↗</span>
                  </a>
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="craft" className="block">
          <header className="block-head">
            <span className="idx">II</span>
            <h2>Craft</h2>
          </header>
          <ul className="craft-grid">
            {competencyTags.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id="path" className="block">
          <header className="block-head">
            <span className="idx">III</span>
            <h2>Path</h2>
          </header>
          <ol className="path">
            <li>
              <time dateTime="2025-03">Mar 2025 — Present</time>
              <h3>Product Engineer — Fuchka</h3>
              <p>
                Shipped production conversational CRM with multi-tenant AI
                workflows, OAuth, retries, rate-limit handling, and self-hosted
                infrastructure.
              </p>
            </li>
            <li>
              <time dateTime="2024-06">Jun 2024 — Feb 2025</time>
              <h3>Head of AI & Agent Orchestration — Valley</h3>
              <p>
                Scaled personalized messaging to 5,000+ messages/day and reduced
                AI infra spend from $20K to $2K with workflow and model
                optimizations.
              </p>
            </li>
            <li>
              <time dateTime="2022-05">May 2022 — May 2023</time>
              <h3>Full-Stack Engineer — Seam (YC S20)</h3>
              <p>
                Built smartlock integrations and improved dashboard operations
                for access management across IoT devices.
              </p>
            </li>
          </ol>
        </section>
      </main>

      <footer className="colophon">
        <div>
          <a href="https://linkedin.com/in/mehulgawde" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/itsmehul" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="mailto:mehulgawdenxt@gmail.com">mehulgawdenxt@gmail.com</a>
        </div>
        <p>Mumbai · +91 79775 22521</p>
      </footer>
    </div>
  );
}
