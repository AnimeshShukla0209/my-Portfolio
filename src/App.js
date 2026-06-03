import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Profile", "Education", "Projects", "Contact"];

const PROJECTS = [
  {
    id: "01",
    title: "Multi-Agent LLM Research System",
    tags: ["LangGraph", "RAG", "LLM", "Python"],
    desc: "Autonomous pipeline that takes a topic and independently researches, writes, and critiques a full report — no human involvement. Built with LangGraph ReAct agents, ChromaDB RAG memory, and Groq-hosted Llama for low-latency inference.",
    year: "2025",
    github: "https://github.com/AnimeshShukla0209/Multi_Agent_AI",
    live: "https://multiagentai-animeshshukla.streamlit.app/",
  },
  {
    id: "02",
    title: "Movie Recommendation System",
    tags: ["ML", "Python", "Scikit-learn"],
    desc: "Hybrid recommendation engine combining content-based and collaborative filtering. Optimised similarity computation with vectorised NumPy operations, significantly reducing inference time for large user-item matrices.",
    year: "2025",
  },
  {
    id: "03",
    title: "Scalable Backend Services — Cognizant",
    tags: ["Node.js", "Express", "MongoDB"],
    desc: "Engineered backend services improving application throughput and reducing latency. Designed comprehensive API validation suites and streamlined CI/CD pipelines with zero critical defects.",
    year: "2025",
  },
  {
    id: "04",
    title: "CNN Image Classification — CSIR AMPRI",
    tags: ["TensorFlow", "CNN", "OpenCV"],
    desc: "CNN models achieving 98.2% classification accuracy by evaluating VGG16 vs custom architectures. Processed 4,000+ image samples with optimised pipelines that cut preprocessing time by 35%.",
    year: "2024",
  },
];

const EDUCATION = [
  {
    degree: "MSc Computer Science",
    school: "University of Birmingham",
    period: "Sep 2025 – Sep 2026",
    desc: "Focus on Algorithms, Distributed Systems, Machine Learning, and Programming Language Theory.",
    gpa: "In Progress",
  },
  {
    degree: "B.Tech Electronics & Telecommunication",
    school: "Jabalpur Engineering College",
    period: "Sep 2021 – May 2025",
    desc: "Strong foundation in data structures, OOP, and low-level systems programming in C/C++.",
    gpa: "B.Tech",
  },
];

export default function Portfolio() {
  const [active, setActive] = useState("Profile");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [typeIndex, setTypeIndex] = useState(0);
  const cursorRef = useRef(null);

  const roles = ["Software Engineer.", "AI Builder.", "ML Developer.", "Problem Solver."];

  useEffect(() => {
    const interval = setInterval(() => {
      setTypeIndex((i) => (i + 1) % roles.length);
    }, 2200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const move = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
      }
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const scrollTo = (id) => {
    setActive(id);
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div style={styles.root}>
      {/* Custom cursor */}
      <div ref={cursorRef} style={styles.cursor} />

      {/* Ambient bg blobs */}
      <div style={styles.blob1} />
      <div style={styles.blob2} />
      <div style={styles.noise} />

      {/* ── NAV ── */}
      <nav style={{ ...styles.nav, ...(scrolled ? styles.navScrolled : {}) }}>
        <div style={styles.navLogo}>
          <span style={styles.logoMark}>A</span>
        </div>

        <div style={styles.navLinks}>
          {NAV_LINKS.map((l) => (
            <button key={l} style={{ ...styles.navLink, ...(active === l ? styles.navLinkActive : {}) }} onClick={() => scrollTo(l)}>
              {l}
              {active === l && <span style={styles.navDot} />}
            </button>
          ))}
        </div>

        <button style={styles.ctaBtn} onClick={() => scrollTo("Contact")}>
          Get in touch →
        </button>

        <button style={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
          <span style={{ ...styles.hLine, ...(menuOpen ? styles.hLine1Open : {}) }} />
          <span style={{ ...styles.hLine, opacity: menuOpen ? 0 : 1 }} />
          <span style={{ ...styles.hLine, ...(menuOpen ? styles.hLine3Open : {}) }} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {NAV_LINKS.map((l) => (
            <button key={l} style={styles.mobileLink} onClick={() => scrollTo(l)}>
              {l}
            </button>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section id="profile" style={styles.hero}>
        <div style={styles.heroTag}>
          <span style={styles.tagDot} />
          DIGITAL PORTFOLIO
        </div>

        <h1 style={styles.heroHeading}>
          <span style={styles.heroLine1}>Hi, I'm</span>
          <br />
          <span style={styles.heroName}>Animesh Shukla</span>
          <br />
          <span style={styles.heroRole}>
            <span style={styles.heroRoleItalic}>{roles[typeIndex]}</span>
          </span>
        </h1>

        <p style={styles.heroBio}>
          Scalable backend systems, multi-agent LLM pipelines & machine learning models. MSc Computer Science at University of Birmingham.
        </p>

        <div style={styles.heroBtns}>
          <button style={styles.primaryBtn} onClick={() => scrollTo("Projects")}>
            View Projects →
          </button>
          <button style={styles.ghostBtn} onClick={() => scrollTo("Contact")}>
            ✦ Say Hello
          </button>
        </div>

        <div style={styles.heroStats}>
          {[["✦", "98.2%", "CNN ACCURACY"], ["⬡", "4,000+", "IMAGES PROCESSED"], ["✦", "35%", "PIPELINE SPEEDUP"]].map(([icon, val, label]) => (
            <div key={val} style={styles.statItem}>
              <span style={styles.statIcon}>{icon}</span>
              <strong style={styles.statVal}>{val}</strong>
              <span style={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>

        {/* Floating orb */}
        <div style={styles.orb}>
          <div style={styles.orbInner} />
          <div style={styles.orbRing} />
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section id="education" style={styles.section}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>02 / EDUCATION</span>
          <h2 style={styles.sectionTitle}>
            Academic <em style={styles.em}>Background</em>
          </h2>
        </div>

        <div style={styles.eduGrid}>
          {EDUCATION.map((e, i) => (
            <div key={i} style={styles.eduCard}>
              <div style={styles.eduMeta}>
                <span style={styles.eduPeriod}>{e.period}</span>
                <span style={styles.eduGpa}>{e.gpa}</span>
              </div>
              <h3 style={styles.eduDegree}>{e.degree}</h3>
              <p style={styles.eduSchool}>{e.school}</p>
              <p style={styles.eduDesc}>{e.desc}</p>
              <div style={styles.eduLine} />
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={styles.section}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>03 / PROJECTS</span>
          <h2 style={styles.sectionTitle}>
            Selected <em style={styles.em}>Work</em>
          </h2>
        </div>

        <div style={styles.projectList}>
          {PROJECTS.map((p, i) => (
            <div
              key={p.id}
              style={{
                ...styles.projectRow,
                ...(hoveredProject === i ? styles.projectRowHover : {}),
              }}
              onMouseEnter={() => setHoveredProject(i)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <span style={styles.projectNum}>{p.id}</span>
              <div style={styles.projectMain}>
                <h3 style={styles.projectTitle}>{p.title}</h3>
                <p style={styles.projectDesc}>{p.desc}</p>
              </div>
              <div style={styles.projectRight}>
                <div style={styles.projectTags}>
                  {p.tags.map((t) => (
                    <span key={t} style={styles.tag}>{t}</span>
                  ))}
                </div>
                <span style={styles.projectYear}>{p.year}</span>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {p.github && (
                  <a href={p.github} target="_blank" rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={styles.projectLink}>
                    GitHub →
                  </a>
                )}
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{ ...styles.projectLink, background: "rgba(200,241,53,0.12)", color: "#c8f135", border: "1px solid rgba(200,241,53,0.25)" }}>
                    Live ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={styles.section}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTag}>04 / CONTACT</span>
          <h2 style={styles.sectionTitle}>
            Let's <em style={styles.em}>Connect</em>
          </h2>
          <p style={styles.contactSub}>
            Have a project in mind? I'd love to hear about it.
          </p>
        </div>

        <div style={styles.contactGrid}>
          <a href="mailto:animeshshukla0209@gmail.com" style={styles.contactCard}>
            <div style={styles.contactIcon}>✉</div>
            <span style={styles.contactType}>Email</span>
            <span style={styles.contactVal}>animeshshukla0209@gmail.com</span>
            <span style={styles.contactArrow}>→</span>
          </a>

          <a href="https://linkedin.com/in/animesh-shukla-b59456253" target="_blank" rel="noreferrer" style={styles.contactCard}>
            <div style={styles.contactIcon}>◈</div>
            <span style={styles.contactType}>LinkedIn</span>
            <span style={styles.contactVal}>animesh-shukla-b59456253</span>
            <span style={styles.contactArrow}>→</span>
          </a>

          <a href="https://instagram.com/yourhandle" target="_blank" rel="noreferrer" style={styles.contactCard}>
            <div style={styles.contactIcon}>◉</div>
            <span style={styles.contactType}>Instagram</span>
            <span style={styles.contactVal}>@yourhandle</span>
            <span style={styles.contactArrow}>→</span>
          </a>
        </div>

        <div style={styles.contactCta}>
          <p style={styles.ctaText}>Ready to start something great?</p>
          <a href="mailto:animeshshukla0209@gmail.com" style={styles.primaryBtnLarge}>
            Start a Project →
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={styles.footer}>
        <span style={styles.footerLogo}>A</span>
        <span style={styles.footerCopy}>© 2025 Animesh Shukla · Software Engineer & ML Developer</span>
        <span style={styles.footerBack} onClick={() => scrollTo("Profile")}>↑ Back to top</span>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700&family=Syne:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { cursor: none !important; }
        a, button { cursor: none !important; }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        @keyframes ringPulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.8; }
        }
        @keyframes blobMove1 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(60px, -40px) scale(1.1); }
        }
        @keyframes blobMove2 {
          0%, 100% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-50px, 30px) scale(0.95); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes roleFlip {
          0% { opacity: 0; transform: translateY(12px); }
          15%, 85% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(-12px); }
        }
        .hero-heading { animation: slideUp 0.9s ease both; }
        @keyframes cursorPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.4); }
        }
      `}</style>
    </div>
  );
}

const styles = {
  root: {
    background: "#0a0a0a",
    color: "#f0ede8",
    fontFamily: "'Syne', sans-serif",
    minHeight: "100vh",
    overflowX: "hidden",
    position: "relative",
  },
  cursor: {
    position: "fixed",
    width: 20,
    height: 20,
    borderRadius: "50%",
    background: "#c8f135",
    mixBlendMode: "difference",
    pointerEvents: "none",
    zIndex: 9999,
    transition: "transform 0.08s linear",
    top: 0,
    left: 0,
  },
  blob1: {
    position: "fixed",
    top: "10%",
    right: "5%",
    width: 500,
    height: 500,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(120,180,30,0.18) 0%, transparent 70%)",
    filter: "blur(60px)",
    animation: "blobMove1 12s ease-in-out infinite",
    pointerEvents: "none",
    zIndex: 0,
  },
  blob2: {
    position: "fixed",
    bottom: "20%",
    left: "5%",
    width: 400,
    height: 400,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(80,140,20,0.12) 0%, transparent 70%)",
    filter: "blur(80px)",
    animation: "blobMove2 15s ease-in-out infinite",
    pointerEvents: "none",
    zIndex: 0,
  },
  noise: {
    position: "fixed",
    inset: 0,
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E")`,
    opacity: 0.4,
    pointerEvents: "none",
    zIndex: 0,
  },

  // NAV
  nav: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "20px 40px",
    transition: "background 0.3s, backdrop-filter 0.3s",
  },
  navScrolled: {
    background: "rgba(10,10,10,0.85)",
    backdropFilter: "blur(16px)",
    borderBottom: "1px solid rgba(200,241,53,0.08)",
  },
  navLogo: {
    width: 40,
    height: 40,
    background: "#c8f135",
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoMark: {
    color: "#0a0a0a",
    fontWeight: 800,
    fontSize: 18,
    fontFamily: "'Playfair Display', serif",
  },
  navLinks: {
    display: "flex",
    gap: 4,
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 100,
    padding: "6px 8px",
  },
  navLink: {
    background: "none",
    border: "none",
    color: "rgba(240,237,232,0.5)",
    fontFamily: "'Syne', sans-serif",
    fontSize: 13,
    fontWeight: 600,
    padding: "8px 18px",
    borderRadius: 100,
    position: "relative",
    letterSpacing: "0.03em",
    transition: "color 0.2s",
  },
  navLinkActive: {
    background: "rgba(200,241,53,0.1)",
    color: "#c8f135",
  },
  navDot: {
    position: "absolute",
    bottom: 4,
    left: "50%",
    transform: "translateX(-50%)",
    width: 4,
    height: 4,
    borderRadius: "50%",
    background: "#c8f135",
  },
  ctaBtn: {
    background: "#c8f135",
    color: "#0a0a0a",
    border: "none",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 13,
    padding: "10px 20px",
    borderRadius: 100,
    letterSpacing: "0.02em",
  },
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: 5,
    background: "none",
    border: "none",
    padding: 6,
  },
  hLine: {
    display: "block",
    width: 24,
    height: 2,
    background: "#f0ede8",
    borderRadius: 2,
    transition: "all 0.3s",
  },
  hLine1Open: { transform: "rotate(45deg) translate(5px, 5px)" },
  hLine3Open: { transform: "rotate(-45deg) translate(5px, -5px)" },
  mobileMenu: {
    position: "fixed",
    top: 70,
    left: 0,
    right: 0,
    background: "rgba(10,10,10,0.97)",
    zIndex: 99,
    display: "flex",
    flexDirection: "column",
    padding: "20px 40px",
    gap: 8,
    borderBottom: "1px solid rgba(200,241,53,0.15)",
  },
  mobileLink: {
    background: "none",
    border: "none",
    color: "#f0ede8",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 22,
    padding: "12px 0",
    textAlign: "left",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
  },

  // HERO
  hero: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "120px 40px 80px",
    zIndex: 1,
    overflow: "hidden",
  },
  heroTag: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    fontSize: 11,
    letterSpacing: "0.2em",
    color: "rgba(240,237,232,0.35)",
    fontWeight: 600,
    marginBottom: 28,
    animation: "slideUp 0.6s ease both",
  },
  tagDot: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#c8f135",
    display: "inline-block",
  },
  heroHeading: {
    lineHeight: 1.0,
    marginBottom: 28,
    animation: "slideUp 0.8s 0.1s ease both",
    maxWidth: 700,
  },
  heroLine1: {
    fontFamily: "'Syne', sans-serif",
    fontSize: "clamp(28px, 5vw, 56px)",
    fontWeight: 400,
    color: "rgba(240,237,232,0.5)",
  },
  heroName: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(48px, 9vw, 110px)",
    fontWeight: 900,
    color: "#f0ede8",
    display: "block",
    letterSpacing: "-0.02em",
    lineHeight: 1.0,
  },
  heroRole: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(36px, 7vw, 88px)",
    fontWeight: 700,
    fontStyle: "italic",
    color: "#c8f135",
    display: "block",
    letterSpacing: "-0.02em",
    lineHeight: 1.05,
    textDecoration: "underline",
    textUnderlineOffset: 6,
    animation: "roleFlip 2.2s ease infinite",
  },
  heroRoleItalic: {},
  heroBio: {
    fontSize: 15,
    color: "rgba(240,237,232,0.45)",
    maxWidth: 380,
    lineHeight: 1.7,
    marginBottom: 36,
    animation: "slideUp 0.8s 0.2s ease both",
  },
  heroBtns: {
    display: "flex",
    gap: 12,
    flexWrap: "wrap",
    animation: "slideUp 0.8s 0.3s ease both",
    marginBottom: 60,
  },
  primaryBtn: {
    background: "#f0ede8",
    color: "#0a0a0a",
    border: "none",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 14,
    padding: "14px 28px",
    borderRadius: 100,
    letterSpacing: "0.02em",
  },
  primaryBtnLarge: {
    display: "inline-block",
    background: "#c8f135",
    color: "#0a0a0a",
    textDecoration: "none",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 700,
    fontSize: 16,
    padding: "16px 36px",
    borderRadius: 100,
    letterSpacing: "0.02em",
  },
  ghostBtn: {
    background: "rgba(255,255,255,0.05)",
    color: "#f0ede8",
    border: "1px solid rgba(255,255,255,0.12)",
    fontFamily: "'Syne', sans-serif",
    fontWeight: 600,
    fontSize: 14,
    padding: "14px 28px",
    borderRadius: 100,
    letterSpacing: "0.02em",
  },
  heroStats: {
    display: "flex",
    gap: 32,
    flexWrap: "wrap",
    animation: "slideUp 0.8s 0.4s ease both",
  },
  statItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  statIcon: { color: "#c8f135", fontSize: 12 },
  statVal: { fontSize: 16, fontWeight: 800, color: "#f0ede8" },
  statLabel: { fontSize: 10, letterSpacing: "0.12em", color: "rgba(240,237,232,0.3)", fontWeight: 600 },

  orb: {
    position: "absolute",
    right: "5%",
    top: "50%",
    transform: "translateY(-50%)",
    width: "clamp(280px, 38vw, 520px)",
    height: "clamp(280px, 38vw, 520px)",
    pointerEvents: "none",
    animation: "float 8s ease-in-out infinite",
  },
  orbInner: {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    background: "radial-gradient(circle at 35% 35%, rgba(180,210,80,0.25), rgba(30,50,10,0.6) 60%, rgba(10,10,10,0.9))",
    boxShadow: "inset -20px -20px 60px rgba(0,0,0,0.8), inset 10px 10px 40px rgba(200,241,53,0.15)",
  },
  orbRing: {
    position: "absolute",
    width: "140%",
    height: "30%",
    border: "1px solid rgba(200,241,53,0.35)",
    borderRadius: "50%",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%) rotateX(75deg)",
    boxShadow: "0 0 20px rgba(200,241,53,0.2)",
    animation: "ringPulse 4s ease-in-out infinite",
  },

  // SECTIONS
  section: {
    position: "relative",
    zIndex: 1,
    padding: "100px 40px",
    maxWidth: 1200,
    margin: "0 auto",
  },
  sectionHeader: { marginBottom: 64 },
  sectionTag: {
    fontSize: 11,
    letterSpacing: "0.2em",
    color: "#c8f135",
    fontWeight: 700,
    display: "block",
    marginBottom: 16,
  },
  sectionTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(36px, 5vw, 64px)",
    fontWeight: 900,
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
    color: "#f0ede8",
  },
  em: {
    fontStyle: "italic",
    color: "#c8f135",
    textDecoration: "underline",
    textUnderlineOffset: 6,
  },

  // EDUCATION
  eduGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
    gap: 24,
  },
  eduCard: {
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 20,
    padding: 32,
    position: "relative",
    overflow: "hidden",
    transition: "border-color 0.3s, background 0.3s",
  },
  eduMeta: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  eduPeriod: {
    fontSize: 11,
    color: "rgba(240,237,232,0.35)",
    letterSpacing: "0.1em",
    fontWeight: 600,
  },
  eduGpa: {
    background: "rgba(200,241,53,0.12)",
    color: "#c8f135",
    fontSize: 11,
    fontWeight: 700,
    padding: "4px 10px",
    borderRadius: 100,
    letterSpacing: "0.05em",
  },
  eduDegree: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 20,
    fontWeight: 700,
    color: "#f0ede8",
    marginBottom: 6,
    lineHeight: 1.3,
  },
  eduSchool: {
    fontSize: 13,
    color: "#c8f135",
    fontWeight: 600,
    marginBottom: 14,
    letterSpacing: "0.02em",
  },
  eduDesc: {
    fontSize: 14,
    color: "rgba(240,237,232,0.45)",
    lineHeight: 1.65,
  },
  eduLine: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    background: "linear-gradient(90deg, #c8f135, transparent)",
    opacity: 0,
    transition: "opacity 0.3s",
  },

  // PROJECTS
  projectList: { display: "flex", flexDirection: "column" },
  projectRow: {
    display: "flex",
    alignItems: "center",
    gap: 24,
    padding: "28px 0",
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    transition: "background 0.2s, padding 0.2s",
    borderRadius: 12,
    cursor: "none",
  },
  projectRowHover: {
    background: "rgba(200,241,53,0.04)",
    paddingLeft: 20,
    paddingRight: 20,
  },
  projectNum: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 13,
    color: "rgba(240,237,232,0.2)",
    fontWeight: 700,
    minWidth: 28,
  },
  projectMain: { flex: 1 },
  projectTitle: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(20px, 2.5vw, 28px)",
    fontWeight: 700,
    color: "#f0ede8",
    marginBottom: 6,
  },
  projectDesc: {
    fontSize: 13,
    color: "rgba(240,237,232,0.4)",
    lineHeight: 1.6,
    maxWidth: 420,
  },
  projectRight: {
    display: "flex",
    flexDirection: "column",
    alignItems: "flex-end",
    gap: 8,
  },
  projectTags: { display: "flex", gap: 6, flexWrap: "wrap", justifyContent: "flex-end" },
  tag: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.09)",
    color: "rgba(240,237,232,0.6)",
    fontSize: 11,
    fontWeight: 600,
    padding: "4px 12px",
    borderRadius: 100,
    letterSpacing: "0.06em",
  },
  projectYear: {
    fontSize: 12,
    color: "rgba(240,237,232,0.25)",
    fontWeight: 600,
    letterSpacing: "0.08em",
  },
  projectArrow: {
    fontSize: 20,
    color: "rgba(200,241,53,0.4)",
    fontWeight: 700,
    minWidth: 24,
  },
  projectLink: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#f0ede8",
    fontSize: 12,
    fontWeight: 700,
    padding: "6px 14px",
    borderRadius: 100,
    textDecoration: "none",
    letterSpacing: "0.05em",
    whiteSpace: "nowrap",
  },

  // CONTACT
  contactSub: {
    fontSize: 15,
    color: "rgba(240,237,232,0.4)",
    marginTop: 16,
    lineHeight: 1.6,
  },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: 20,
    marginBottom: 60,
  },
  contactCard: {
    display: "flex",
    flexDirection: "column",
    gap: 10,
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 20,
    padding: 32,
    textDecoration: "none",
    color: "#f0ede8",
    transition: "border-color 0.3s, background 0.3s",
    position: "relative",
  },
  contactIcon: {
    fontSize: 28,
    color: "#c8f135",
    marginBottom: 8,
  },
  contactType: {
    fontSize: 11,
    letterSpacing: "0.15em",
    color: "rgba(240,237,232,0.3)",
    fontWeight: 700,
  },
  contactVal: {
    fontSize: 15,
    fontWeight: 600,
    color: "#f0ede8",
  },
  contactArrow: {
    position: "absolute",
    top: 32,
    right: 32,
    fontSize: 18,
    color: "rgba(200,241,53,0.4)",
  },
  contactCta: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 24,
    background: "rgba(200,241,53,0.06)",
    border: "1px solid rgba(200,241,53,0.15)",
    borderRadius: 24,
    padding: "40px 48px",
  },
  ctaText: {
    fontFamily: "'Playfair Display', serif",
    fontSize: "clamp(20px, 3vw, 32px)",
    fontWeight: 700,
    color: "#f0ede8",
    fontStyle: "italic",
  },

  // FOOTER
  footer: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 16,
    padding: "32px 40px",
    borderTop: "1px solid rgba(255,255,255,0.06)",
  },
  footerLogo: {
    fontFamily: "'Playfair Display', serif",
    fontSize: 22,
    fontWeight: 900,
    color: "#c8f135",
  },
  footerCopy: {
    fontSize: 12,
    color: "rgba(240,237,232,0.25)",
    letterSpacing: "0.05em",
  },
  footerBack: {
    fontSize: 12,
    color: "rgba(240,237,232,0.35)",
    fontWeight: 600,
    letterSpacing: "0.08em",
    cursor: "none",
  },
};
