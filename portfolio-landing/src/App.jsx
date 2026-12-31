import { useEffect, useState } from "react";

const SNIPPET = `const wasiq = {
  role: "Front-end developer intern",
  company: "Pynexia",
  school: "BIIT, Rawalpindi",
  stack: ["React", "Node.js", "SQL Server"],
  openToWork: true,
};`;

const SKILLS = [
  {
    name: "React",
    detail:
      "Components, hooks and state. My projects are built with React and Vite.",
  },
  {
    name: "JavaScript",
    detail:
      "DOM work, event handling, array methods and browser storage with LocalStorage.",
  },
  {
    name: "CSS",
    detail:
      "Grid and Flexbox layouts, responsive design, transitions and focus states.",
  },
  {
    name: "Node.js",
    detail:
      "REST APIs with Express. I am learning to connect the front end to a database.",
  },
  {
    name: "SQL Server",
    detail: "Tables, queries and joins, used in data-driven mini projects.",
  },
];

const TIMELINE = [
  {
    when: "Dec 2026 to present",
    title: "Front-end development intern",
    where: "Pynexia",
    text: "Weekly training projects in React, covering layouts, DOM interactivity and responsive design.",
  },
  {
    when: "2024 to present",
    title: "BS Computer Science",
    where: "Barani Institute of Information Technology, Rawalpindi",
    text: "Coursework in web development, databases and software quality assurance.",
  },
];

/* Browser frame used as a fallback until real screenshots are added */
function Preview({ kind }) {
  const frame = (
    <>
      <rect width="320" height="206" rx="12" fill="#1c1b26" />
      <rect width="320" height="28" rx="12" fill="#2a2936" />
      <rect y="16" width="320" height="12" fill="#2a2936" />
      <circle cx="16" cy="14" r="4" fill="#ff6b6b" />
      <circle cx="30" cy="14" r="4" fill="#ffd166" />
      <circle cx="44" cy="14" r="4" fill="#06d6a0" />
    </>
  );
  if (kind === "restaurant") {
    return (
      <svg viewBox="0 0 320 206" aria-hidden="true">
        {frame}
        <rect x="16" y="40" width="288" height="92" rx="8" fill="#7a3f22" />
        <rect x="30" y="58" width="120" height="12" rx="3" fill="#f2e4c8" />
        <rect
          x="30"
          y="76"
          width="82"
          height="7"
          rx="3"
          fill="#f2e4c8"
          opacity="0.7"
        />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${16 + i * 98} 146)`}>
            <rect width="90" height="48" rx="6" fill="#2a2936" />
            <rect x="8" y="10" width="60" height="7" rx="3" fill="#e9c77e" />
            <rect x="8" y="24" width="40" height="5" rx="2" fill="#6b6880" />
          </g>
        ))}
      </svg>
    );
  }
  if (kind === "ledger") {
    return (
      <svg viewBox="0 0 320 206" aria-hidden="true">
        {frame}
        <rect x="0" y="28" width="96" height="178" fill="#1d2433" />
        <rect x="14" y="50" width="62" height="18" rx="3" fill="#8fd1ab" />
        <rect x="14" y="120" width="62" height="10" rx="3" fill="#b5452b" />
        <rect x="14" y="136" width="44" height="10" rx="3" fill="#2f6f73" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x="116"
            y={62 + i * 24}
            width="186"
            height="8"
            rx="3"
            fill="#d9d4c4"
            opacity="0.4"
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 206" aria-hidden="true">
      {frame}
      <rect y="28" width="320" height="178" fill="#15141e" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <rect
          key={i}
          x={24 + i * 35}
          y="62"
          width="26"
          height="30"
          rx="5"
          fill="#2a2936"
        />
      ))}
      <rect x="24" y="110" width="272" height="10" rx="5" fill="#2a2936" />
      <rect x="24" y="110" width="176" height="10" rx="5" fill="#ff5b2e" />
      <rect x="24" y="168" width="90" height="16" rx="8" fill="#ff5b2e" />
    </svg>
  );
}

function Shot({ slug, kind }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <Preview kind={kind} />;
  return (
    <img
      src={`/screenshots/${slug}.png`}
      alt={`Screenshot of ${slug.replace(/-/g, " ")}`}
      onError={() => setFailed(true)}
      loading="lazy"
    />
  );
}

const PROJECTS = [
  {
    title: "Hearth Restaurant",
    tag: "Restaurant website",
    slug: "hearth",
    kind: "restaurant",
    href: "https://pynexia-restaurant-website.vercel.app",
    text: "Menu tabs, a chef story and a reservation form with validation.",
  },
  {
    title: "Expense Ledger",
    tag: "Finance dashboard",
    slug: "expense-ledger",
    kind: "ledger",
    href: "https://pynexia-expense-tracker.vercel.app",
    text: "Income and expense tracking with category totals that save in the browser.",
  },
  {
    title: "Password Generator",
    tag: "Client-side security tool",
    slug: "password-generator",
    kind: "keyring",
    href: "https://pynexia-password-generator.vercel.app",
    text: "Random passwords made with the Web Crypto API, with a strength meter.",
  },
];

function useTyping(text, speed = 24) {
  const [out, setOut] = useState("");
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOut(text);
      return;
    }
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed]);
  return out;
}

export default function App() {
  const typed = useTyping(SNIPPET);
  const [open, setOpen] = useState(0);

  return (
    <div className="page">
      <header className="hero">
        <div className="intro">
          <p className="status">
            <span className="dot" />
            Front-end intern at Pynexia, open to opportunities
          </p>
          <h1>Wasiq Ali</h1>
          <p className="line">
            I build clean, responsive interfaces with React, and I am learning
            to connect them to real data with Node.js and SQL Server.
          </p>
          <nav className="links">
            <a
              href="https://github.com/MRWASIQ"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <a href="mailto:aliwasiq574@gmail.com">Email</a>
            <a href="#" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </nav>
        </div>
        <pre className="editor" aria-label="Developer profile as code">
          <code>
            {typed}
            <span className="caret" aria-hidden="true" />
          </code>
        </pre>
      </header>

      <section className="section">
        <h2>Selected work</h2>
        <div className="work-grid">
          {PROJECTS.map((p) => (
            <article key={p.title} className="project">
              <div className="shot">
                <Shot slug={p.slug} kind={p.kind} />
              </div>
              <div className="meta">
                <p className="tag">{p.tag}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <a href={p.href} target="_blank" rel="noreferrer">
                  Open live demo
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section split">
        <div>
          <h2>Skills</h2>
          <div className="skill-grid">
            <ul>
              {SKILLS.map((s, i) => (
                <li key={s.name}>
                  <button
                    className={open === i ? "on" : ""}
                    aria-pressed={open === i}
                    onClick={() => setOpen(i)}
                  >
                    {s.name}
                  </button>
                </li>
              ))}
            </ul>
            <p className="detail" key={open}>
              {SKILLS[open].detail}
            </p>
          </div>
        </div>

        <div>
          <h2>Background</h2>
          <ol className="timeline">
            {TIMELINE.map((t) => (
              <li key={t.title}>
                <span className="when">{t.when}</span>
                <h3>{t.title}</h3>
                <p className="where">{t.where}</p>
                <p>{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <footer>
        <p>Built with React and Vite.</p>
      </footer>
    </div>
  );
}
