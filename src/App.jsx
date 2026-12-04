import { useState, useEffect, useRef } from "react";
import { flushSync } from "react-dom";
import "./App.css";

/* ---------- CONTENT ---------- */
const profile = {
  initial: "K",
  role: "Front-end developer & UI designer.",
  intro: "I build clean, responsive websites and the interfaces behind them.",
  email: "klentcalderon71@gmail.com",
  resume: "Resume.pdf",
  about:
    "I'm Klent Vaness V. Calderon, a front-end developer and UI designer who turns rough ideas into sites that feel simple to use, from the Figma prototype to the last line of CSS. I'm a Bachelor of Science in Information Technology student at Holy Cross of Davao College.",
  facts: [
    ["Focus", "React, UI/UX, responsive design"],
    ["Also into", "Video editing, Firebase, MySQL"],
    ["Learning", "Technical analysis and market basics forex trading"],
  ],
  socials: [
    ["GitHub", "#"],
    ["LinkedIn", "#"],
    ["Figma", "#"],
  ],
};

const projects = [
  {
    title: "ENotes",
    desc: "A mobile notes app for students. Sign in with your student account and write notes organized by subject.",
    tags: ["Figma", "UI/UX Prototyping", "Mobile"],
    image: "/enotes.png",
    link: "https://www.figma.com/design/NaYEhu5NVhE4N7IXaNowIN/DIRI-taps?node-id=0-1&t=m6l9p6fXPKZbO0JR-1",
    color: "#bfe0fb",
  },
  {
    title: "KAPEpare",
    desc: "An online coffee shop website where customers can order coffee and pay online, for a more convenient way to buy.",
    tags: ["Web Development", "UI/UX"],
    link: "https://github.com/christianphiltapungan28-oss/HCI_CoffeeWebsitePro",
    cta: "View repo →",
    color: "#1a1a1a",
  },
  {
    title: "SmartRoom",
    desc: "A classroom monitoring system where students and professors can see whether a student has entered their class.",
    tags: ["Web Development", "Database"],
    link: "https://github.com/christianphiltapungan28-oss/SmartRoomIPT",
    cta: "View repo →",
    color: "#2b2b2b",
  },
  // add image: "/shot.png" to any project to replace its generated cover
];

const skillGroups = [
  { title: "Development", skills: ["HTML", "CSS", "JavaScript", "React", "Java", "Web Development", "Responsive Design"] },
  { title: "Tools & Backend", skills: ["Git", "GitHub", "Firebase"] },
  { title: "Database", skills: ["MySQL", "Database Design"] },
  { title: "Design", skills: ["UI Design", "UI/UX Prototyping", "Figma"] },
  { title: "Creative", skills: ["Video Editing"] },
  { title: "Market Learning", skills: ["Forex Demo Trading", "Technical Analysis"] },
];
/* -------------------------------------------- */

function Constellation() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const LINK = 130;
    let W = 0;
    let H = 0;
    let nodes = [];
    let raf;
    let frame = 0;
    let col = "128,128,128";
    let mx = null;
    let my = null;
    let idle;

    const readColor = () => {
      const m = getComputedStyle(cv).color.match(/\d+/g);
      if (m) col = m.slice(0, 3).join(",");
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W * dpr;
      cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(80, Math.round((W * H) / 16000));
      while (nodes.length < count) {
        nodes.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
        });
      }
      nodes.length = count;
      nodes.forEach((n) => {
        n.x = Math.min(n.x, W);
        n.y = Math.min(n.y, H);
      });
    };

    const draw = () => {
      if (frame++ % 30 === 0) readColor();
      ctx.clearRect(0, 0, W, H);

      if (!reduce) {
        nodes.forEach((n) => {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > W) n.vx *= -1;
          if (n.y < 0 || n.y > H) n.vy *= -1;
        });
      }

      const pts = mx === null ? nodes : nodes.concat([{ x: mx, y: my }]);
      ctx.lineWidth = 1;

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < LINK) {
            ctx.strokeStyle =
              "rgba(" + col + "," + (0.28 * (1 - d / LINK)).toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.fillStyle = "rgba(" + col + ",0.5)";
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      });

      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      clearTimeout(idle);
      idle = setTimeout(() => {
        mx = null;
      }, 1800);
    };
    const onOut = (e) => {
      if (!e.relatedTarget) mx = null;
    };

    resize();
    readColor();
    draw();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerout", onOut);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(idle);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerout", onOut);
    };
  }, []);

  return <canvas ref={ref} className="constellation" aria-hidden="true" />;
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("theme");
      if (saved) return saved === "dark";
    } catch {
      /* storage blocked, ignore */
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [cur, setCur] = useState(0);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState("");
  const [copied, setCopied] = useState(false);

  const themeBtn = useRef(null);
  const progRef = useRef(null);
  const topRef = useRef(null);
  const startX = useRef(null);
  const didSwipe = useRef(false);

  // remember the theme
  useEffect(() => {
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  const toggleTheme = () => {
    if (!document.startViewTransition) {
      setDarkMode((d) => !d);
      return;
    }
    const rect = themeBtn.current.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => {
      flushSync(() => setDarkMode((d) => !d));
    });
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + radius + "px at " + x + "px " + y + "px)"] },
        { duration: 700, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  // carousel autoplay (pauses on hover)
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setCur((c) => (c + 1) % projects.length), 4000);
    return () => clearTimeout(t);
  }, [cur, paused]);

  // reveal on scroll
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // highlight current nav link
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", "work", "skills", "about", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // scroll progress bar + back-to-top button (no re-renders)
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      const p = max > 0 ? h.scrollTop / max : 0;
      if (progRef.current) progRef.current.style.transform = "scaleX(" + p + ")";
      if (topRef.current) topRef.current.classList.toggle("show", h.scrollTop > 600);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const prev = () => setCur((c) => (c - 1 + projects.length) % projects.length);
  const next = () => setCur((c) => (c + 1) % projects.length);

  const onKey = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  // swipe / drag the gallery
  const onPointerDown = (e) => {
    didSwipe.current = false;
    startX.current = e.clientX;
  };
  const onPointerUp = (e) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(dx) > 50) {
      didSwipe.current = true;
      if (dx < 0) next();
      else prev();
    }
  };
  const pickCard = (i) => {
    if (didSwipe.current) {
      didSwipe.current = false;
      return;
    }
    setCur(i);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:" + profile.email;
    }
  };

  const link = (id) => (active === id ? "active" : undefined);
  const n = projects.length;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <Constellation />
      <div className="progress" ref={progRef} aria-hidden="true" />

      <header className="nav">
        <a className="logo" href="#home" aria-label="Back to top">{profile.initial}</a>

        <nav className="links">
          <a href="#work" className={link("work")}>Work</a>
          <a href="#skills" className={link("skills")}>Skills</a>
          <a href="#about" className={link("about")}>About</a>
        </nav>

        <div className="actions">
          <button ref={themeBtn} className="theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {darkMode ? "☀" : "☾"}
          </button>
          <a className="hire" href="#contact">Hire me</a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="marquee" aria-hidden="true">
          <div className="track">
            {[0, 1].map((g) => (
              <div className="marquee-group" key={g}>
                <span className="big-name">PORTFOLIO</span>
                <span className="big-name">PORTFOLIO</span>
              </div>
            ))}
          </div>
        </div>

        <img className="me" src="/ako.png" alt="My profile" />

        <div className="hero-copy">
          <h1>{profile.role}</h1>
          <p>{profile.intro}</p>
        </div>

        <a className="hero-status" href="#contact">
          <i /> Open for work
        </a>
      </section>

      <section className="section reveal" id="work">
        <div className="work-head">
          <div>
            <h2>Work gallery</h2>
            <p className="sub">A collection of projects I've built.</p>
          </div>
          <a className="more" href="#">View more projects</a>
        </div>

        <div
          className="cv"
          tabIndex={0}
          onKeyDown={onKey}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          aria-label="Project gallery, use arrow keys or swipe"
        >
          <button className="ar prev" onClick={prev} aria-label="Previous project">←</button>
          <button className="ar next" onClick={next} aria-label="Next project">→</button>

          {projects.map((p, i) => {
            // shortest distance around the loop, so cards sit on both sides
            let o = i - cur;
            if (o > n / 2) o -= n;
            if (o < -n / 2) o += n;
            const a = Math.abs(o);
            return (
              <div
                key={p.title}
                className={"cd" + (i === cur ? " current" : "") + (p.image ? " has-img" : "")}
                onClick={() => pickCard(i)}
                style={{
                  "--o": o,
                  "--a": a,
                  zIndex: 10 - a,
                  opacity: a > 2 ? 0 : 1 - a * 0.2,
                  pointerEvents: a > 2 ? "none" : "auto",
                  background: p.image
                    ? "center / cover no-repeat url(" + p.image + ")"
                    : p.color,
                }}
              >
                {p.image ? (
                  <span>{String(i + 1).padStart(2, "0")}</span>
                ) : (
                  <div className="cover">
                    <small>{String(i + 1).padStart(2, "0")}</small>
                    <strong>{p.title}</strong>
                    <em>{p.tags.slice(0, 3).join(" · ")}</em>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="cap" key={cur}>
          <h3>{projects[cur].title}</h3>
          <p>{projects[cur].desc}</p>
          <ul className="tags">
            {projects[cur].tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <a
            className="view"
            href={projects[cur].link || "#"}
            {...(projects[cur].link ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          >
            {projects[cur].cta || "View project →"}
          </a>
        </div>

        <div className="dot-nav">
          {projects.map((p, i) => (
            <button
              key={p.title}
              className={i === cur ? "on" : ""}
              onClick={() => setCur(i)}
              aria-label={"Go to project " + (i + 1)}
            />
          ))}
        </div>
      </section>

      <section className="section reveal" id="skills">
        <div className="skills-heading">
          <h2>What I Can Do.</h2>
          <p className="sub">Technologies, tools, and skills I'm learning and working with.</p>
        </div>

        <div className="skills-list">
          {skillGroups.map((group) => (
            <div className="skill-row" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-items">
                {group.skills.map((skill) => (
                  <span className="skill-item" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section reveal" id="about">
        <h2>About</h2>
        <div className="about-grid">
          <p className="statement">{profile.about}</p>
          <dl className="facts">
            {profile.facts.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section reveal contact" id="contact">
        <h2>Let's work together.</h2>
        <a className="mail" href={"mailto:" + profile.email}>{profile.email}</a>

        <div className="contact-actions">
          <button className="copy" onClick={copyEmail}>
            {copied ? "Copied ✓" : "Copy email"}
          </button>
          {profile.resume && (
            <a className="resume-btn" href={profile.resume} download>
              Download resume ↓
            </a>
          )}
        </div>

        <div className="socials">
          {profile.socials.map(([name, href]) => (
            <a key={name} href={href}>{name}</a>
          ))}
        </div>
      </section>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {profile.initial}</span>
        <a href="#home">Back to top ↑</a>
      </footer>

      <a className="to-top" ref={topRef} href="#home" aria-label="Back to top">↑</a>
    </div>
  );
}

export default App;