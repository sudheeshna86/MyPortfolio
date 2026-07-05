import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import {
  Mail, MapPin, ExternalLink, ArrowRight, ArrowUpRight,
  Code2, Sparkles, Cpu, Database, Cloud, Braces, Brain, Send, FileText,
  Award, GraduationCap, Trophy, Star, GitFork, Bot, X, MessageCircle,
} from "lucide-react";
import portraitImg from "../../assets/portrait.png";

const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3" />
    <path d="M15 22v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M6 8a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z" />
    <path d="M5 10h2v8H5z" />
    <path d="M11 10h2v1.1h.03c.28-.53 1-1.1 2.1-1.1 2.26 0 4.2 1.9 4.2 4.4V18h-2v-7.2c0-1.7-.03-3.9-2.4-3.9-2.4 0-2.8 1.8-2.8 3.7V18h-2z" />
  </svg>
);
import {
  PROFILE, SKILLS, TIMELINE, PROJECTS, ACHIEVEMENTS, CERTIFICATIONS, CODING_PROFILES,
} from "./data";

/* ---------- Cursor Glow ---------- */
function CursorGlow() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 200, damping: 30 });
  const sy = useSpring(y, { stiffness: 200, damping: 30 });
  useEffect(() => {
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[60] h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        x: sx, y: sy,
        background: "radial-gradient(circle, oklch(0.72 0.28 305 / 0.18), transparent 60%)",
        mixBlendMode: "screen",
      }}
    />
  );
}

/* ---------- Particle field ---------- */
function Particles() {
  const dots = Array.from({ length: 40 }, (_, i) => i);
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((i) => (
        <motion.span
          key={i}
          className="absolute block h-1 w-1 rounded-full bg-white/60"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            filter: "blur(0.5px)",
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.2, 0.9, 0.2],
          }}
          transition={{
            duration: 5 + (i % 5),
            repeat: Infinity,
            delay: (i % 7) * 0.4,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

/* ---------- Aurora Backdrop ---------- */
function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-20 top-10 h-[520px] w-[520px] rounded-full bg-[oklch(0.55_0.25_305/0.35)] blur-[120px] animate-aurora" />
      <div className="absolute right-0 top-40 h-[480px] w-[480px] rounded-full bg-[oklch(0.55_0.2_240/0.35)] blur-[120px] animate-aurora" style={{ animationDelay: "-6s" }} />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-[oklch(0.55_0.18_200/0.28)] blur-[120px] animate-aurora" style={{ animationDelay: "-3s" }} />
    </div>
  );
}

/* ---------- Nav ---------- */
const NAV_ITEMS = [
  ["about", "About"], ["journey", "Journey"], ["skills", "Skills"],
  ["projects", "Projects"], ["profiles", "Profiles"], ["contact", "Contact"],
];
function Nav() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 100], ["oklch(1 0 0 / 0)", "oklch(0.14 0.02 275 / 0.7)"]);
  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className="fixed inset-x-0 top-0 z-50 backdrop-blur-xl border-b border-white/5"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="group flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-primary to-accent text-primary-foreground font-bold">
            S
          </div>
          <span className="font-display text-sm font-semibold tracking-wide">
            SUDHEESHNA<span className="text-primary">.</span>
          </span>
        </a>
        <nav className="hidden md:flex items-center gap-1 rounded-full glass px-2 py-1.5">
          {NAV_ITEMS.map(([id, label]) => (
            <a key={id} href={`#${id}`}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground">
              {label}
            </a>
          ))}
        </nav>
        <a href="#contact"
          className="group hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-4 py-2 text-xs font-semibold text-primary-foreground transition-transform hover:scale-105">
          Let's talk <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.header>
  );
}

/* ---------- Section wrapper ---------- */
function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative mx-auto max-w-7xl px-6 py-24 md:py-32 ${className}`}>
      {children}
    </section>
  );
}

function Eyebrow({ children }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
      <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-glow" />
      {children}
    </div>
  );
}

function Reveal({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 100, damping: 20 });
  const smy = useSpring(my, { stiffness: 100, damping: 20 });

  return (
    <div ref={ref} id="top" className="relative min-h-screen overflow-hidden">
      <Aurora />
      <Particles />
      <motion.div style={{ y, opacity }} className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center px-6 pt-40 pb-20 md:pt-48">
        <IntroHologram />
        <Eyebrow>Full Stack • AI/ML • India</Eyebrow>
        <motion.h1
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-[7.5rem]"
        >
          <span className="block">Design. Build.</span>
          <span className="block text-gradient">Think in code.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-6 max-w-2xl text-center text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          I'm <span className="text-foreground font-medium">{PROFILE.name}</span> — a B.Tech student focused on DSA,
          competitive programming, and full-stack development with the MERN stack.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <MagneticButton href="#projects" primary>
            View my work <ArrowRight className="h-4 w-4" />
          </MagneticButton>
          <MagneticButton href="#contact">
            Get in touch <Send className="h-4 w-4" />
          </MagneticButton>
        </motion.div>

        {/* Portrait */}
        <motion.div
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - r.left - r.width / 2) / 20);
            my.set((e.clientY - r.top - r.height / 2) / 20);
          }}
          onMouseLeave={() => { mx.set(0); my.set(0); }}
          initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="relative mt-20 w-full max-w-md"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-primary/40 via-accent/30 to-transparent blur-2xl" />
          <motion.div
            style={{ rotateY: smx, rotateX: smy }}
            className="glass-strong relative overflow-hidden rounded-[2rem] p-2 [transform-style:preserve-3d]"
          >
            <img
              src={portraitImg}
              alt={`${PROFILE.name} — portrait`}
              width={896} height={1152}
              className="w-full rounded-[1.5rem] object-cover"
            />
            <div className="pointer-events-none absolute inset-2 rounded-[1.5rem] ring-1 ring-white/10" />
            <div className="pointer-events-none absolute inset-x-6 -bottom-1 h-16 bg-gradient-to-t from-background to-transparent" />
          </motion.div>
          <FloatingChip className="-left-8 top-8" delay={0}>
            <Sparkles className="h-3.5 w-3.5 text-primary" /> AI Engineer
          </FloatingChip>
          <FloatingChip className="-right-6 top-24" delay={0.4}>
            <Code2 className="h-3.5 w-3.5 text-accent" /> MERN Stack
          </FloatingChip>
          <FloatingChip className="-left-4 bottom-16" delay={0.8}>
            <Cpu className="h-3.5 w-3.5 text-[oklch(0.78_0.18_180)]" /> DSA · 600+
          </FloatingChip>
        </motion.div>
      </motion.div>

      {/* Marquee */}
      <div className="relative z-10 mt-10 border-y border-white/5 py-6 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap gap-16 text-xs font-mono uppercase tracking-[0.3em] text-muted-foreground">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex gap-16">
              <span>React</span><span>·</span><span>Node.js</span><span>·</span><span>TypeScript</span><span>·</span>
              <span>MongoDB</span><span>·</span><span>Next.js</span><span>·</span><span>Python</span><span>·</span>
              <span>TensorFlow</span><span>·</span><span>AWS</span><span>·</span><span>Docker</span><span>·</span>
              <span>OpenAI</span><span>·</span><span>Framer Motion</span><span>·</span><span>Tailwind</span><span>·</span>
              <span>PostgreSQL</span><span>·</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FloatingChip({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1 + delay, duration: 0.6 }}
      className={`absolute flex items-center gap-1.5 rounded-full glass-strong px-3 py-1.5 text-xs font-medium animate-float-slow ${className}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
}

function MagneticButton({ href, primary, children }) {
  const ref = useRef(null);
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 15 });
  const sy = useSpring(y, { stiffness: 250, damping: 15 });
  return (
    <motion.a
      ref={ref} href={href}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.3);
        y.set((e.clientY - r.top - r.height / 2) * 0.3);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ x: sx, y: sy }}
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-shadow
        ${primary
          ? "bg-gradient-to-r from-primary via-primary to-accent text-primary-foreground shadow-[0_10px_40px_-10px_oklch(0.72_0.28_305/0.6)] hover:shadow-[0_20px_60px_-15px_oklch(0.72_0.28_305/0.8)]"
          : "glass hover:bg-white/10"}`}
    >
      {children}
    </motion.a>
  );
}

/* ---------- Intro Hologram ---------- */
function IntroHologram() {
  const [open, setOpen] = useState(true);
  const [step, setStep] = useState(0);
  const lines = [
    "Hi, I'm Sudheeshna.",
    "Welcome to my digital universe.",
    "Full Stack Developer & AI enthusiast — building scalable, intelligent products.",
    "Let me show you my journey.",
  ];
  useEffect(() => {
    if (!open) return;
    const t = setInterval(() => setStep((s) => (s + 1) % lines.length), 3200);
    return () => clearInterval(t);
  }, [open, lines.length]);
  if (!open) return null;
  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }}
      className="mb-8 flex items-center gap-3 rounded-full glass-strong px-4 py-2 pr-2"
    >
      <div className="relative">
        <div className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-primary/50">
          <img src={portraitImg} alt="" className="h-full w-full object-cover" />
        </div>
        <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-[oklch(0.78_0.18_180)] ring-2 ring-background animate-pulse-glow" />
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={step}
          initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.4 }}
          className="text-xs font-medium max-w-[280px] md:max-w-none"
        >
          {lines[step]}
        </motion.p>
      </AnimatePresence>
      <button onClick={() => setOpen(false)} className="ml-1 grid h-6 w-6 place-items-center rounded-full text-muted-foreground hover:bg-white/10 hover:text-foreground">
        <X className="h-3 w-3" />
      </button>
    </motion.div>
  );
}

/* ---------- About ---------- */
function About() {
  return (
    <Section id="about">
      <Reveal>
        <Eyebrow>About</Eyebrow>
        <h2 className="max-w-4xl font-display text-4xl font-semibold leading-tight md:text-6xl">
          A problem-solver who enjoys building <span className="text-gradient">impactful web applications</span> with clean code and strong fundamentals.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { icon: Code2, title: "Engineering", body: "Ship reliable systems with clean architecture across frontend, backend, and infra." },
          { icon: Brain, title: "AI-first thinking", body: "Design intelligent workflows — RAG, agents, and evaluation loops that actually work." },
          { icon: Sparkles, title: "Craft & taste", body: "Obsessed with motion, typography, and micro-interactions that feel alive." },
        ].map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <div className="group relative h-full overflow-hidden rounded-3xl glass p-8 transition-all hover:-translate-y-1 hover:glow-ring">
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl transition-opacity group-hover:opacity-100" />
              <c.icon className="h-6 w-6 text-primary" />
              <h3 className="mt-6 font-display text-xl font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Timeline ---------- */
function Timeline() {
  return (
    <Section id="journey">
      <Reveal>
        <Eyebrow>Journey</Eyebrow>
        <h2 className="font-display text-4xl font-semibold md:text-5xl">Milestones so far</h2>
      </Reveal>
      <div className="relative mt-16">
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary/60 via-accent/40 to-transparent md:left-1/2" />
        <div className="space-y-12">
          {TIMELINE.map((t, i) => (
            <Reveal key={t.year} delay={i * 0.08}>
              <div className={`relative flex flex-col gap-6 md:flex-row ${i % 2 ? "md:flex-row-reverse" : ""}`}>
                <div className="md:w-1/2 md:px-10">
                  <div className="rounded-3xl glass p-6 transition-transform hover:-translate-y-1">
                    <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      <span className="rounded-full bg-primary/20 px-2 py-0.5 text-primary">{t.tag}</span>
                      <span>{t.year}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-semibold">{t.title}</h3>
                    <p className="text-sm text-muted-foreground">{t.subtitle}</p>
                    <p className="mt-3 text-sm leading-relaxed">{t.description}</p>
                  </div>
                </div>
                <div className="absolute left-4 top-6 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full bg-background ring-1 ring-primary/50 md:left-1/2">
                  <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- Skills ---------- */
function Skills() {
  const icons = { Frontend: Code2, Backend: Braces, Database: Database, "AI / ML": Brain, "Cloud & DevOps": Cloud, "Core CS": Cpu };
  return (
    <Section id="skills">
      <Reveal>
        <Eyebrow>Skills & Stack</Eyebrow>
        <h2 className="font-display text-4xl font-semibold md:text-5xl">
          Tools I <span className="text-gradient">think in</span>.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((group, gi) => {
          const Icon = icons[group.category] ?? Code2;
          return (
            <Reveal key={group.category} delay={gi * 0.06}>
              <div className="h-full rounded-3xl glass p-6 transition-transform hover:-translate-y-1">
                <div className="flex items-center gap-3">
                  <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-primary/30 to-accent/20 ring-1 ring-white/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((s) => (
                    <motion.span
                      key={s.name}
                      whileHover={{ scale: 1.05 }}
                      className="group relative overflow-hidden rounded-full glass px-3 py-1.5 text-xs font-medium"
                    >
                      <span className="relative z-10">{s.name}</span>
                      <span
                        className="absolute inset-y-0 left-0 -z-0 bg-gradient-to-r from-primary/30 to-accent/30"
                        style={{ width: `${s.level}%` }}
                      />
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

/* ---------- Experience ---------- */
function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <Eyebrow>Experience</Eyebrow>
        <h2 className="font-display text-4xl font-semibold md:text-5xl">Internship & work</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl glass-strong p-8">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-primary to-accent">
                <Code2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">Full Stack Development Intern</h3>
                <p className="text-sm text-muted-foreground">Sampath Software Solutions · June–Sep 2025 · Visakhapatnam, India</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>• Built production-ready features with React, Node.js, and Express, improving delivery speed by 30%.</li>
              <li>• Developed secure REST APIs with JWT authentication to improve session control and data security.</li>
              <li>• Optimized MongoDB queries and indexes, reducing API latency by 25%.</li>
              <li>• Owned end-to-end delivery across UI, API, database, and deployment in Agile Git workflows.</li>
            </ul>
          </div>
          <div className="rounded-3xl glass p-8">
            <div className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-accent to-[oklch(0.78_0.18_180)]">
                <Code2 className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold">MERN Stack Developer Intern</h3>
                <p className="text-sm text-muted-foreground">ModelSuite AI · Remote Internship</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm leading-relaxed text-muted-foreground">
              <li>• Developed and maintained production-ready features using the MERN stack (React.js, Node.js, Express.js, MongoDB).</li>
              <li>• Fixed frontend and backend issues by debugging React components, REST APIs, and database interactions.</li>
              <li>• Implemented reusable React components and improved UI consistency and responsiveness.</li>
              <li>• Collaborated using Git and GitHub through feature branches, pull requests, and code reviews.</li>
            </ul>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Projects (bento) ---------- */
function Projects() {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  return (
    <Section id="projects">
      <Reveal>
        <Eyebrow>Featured Work</Eyebrow>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-4xl font-semibold md:text-5xl">
            Selected <span className="text-gradient">projects</span>
          </h2>
          <a href={PROFILE.github} target="_blank" rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            All repos on GitHub <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-6">
        {featured.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <ProjectCard project={p} size={i === 0 ? "wide" : "normal"} />
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <h3 className="mt-24 font-display text-2xl font-semibold">Other GitHub projects</h3>
      </Reveal>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {others.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <MiniProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, size }) {
  return (
    <a
      href={project.href} target="_blank" rel="noreferrer"
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl glass-strong p-7 transition-all hover:-translate-y-1 hover:glow-ring
        ${size === "wide" ? "md:col-span-4" : "md:col-span-2"}`}
    >
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/20 blur-3xl transition-opacity group-hover:bg-primary/30" />
      <div className="pointer-events-none absolute -bottom-20 -left-10 h-52 w-52 rounded-full bg-accent/15 blur-3xl" />
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Project</p>
          <h3 className="mt-2 font-display text-2xl font-semibold md:text-3xl">{project.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
        </div>
        <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
      <div className="relative mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-white/[0.03] p-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Problem</p>
          <p className="mt-1 text-sm">{project.problem}</p>
        </div>
        <div className="rounded-2xl bg-white/[0.03] p-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Solution</p>
          <p className="mt-1 text-sm">{project.solution}</p>
        </div>
      </div>
      <div className="relative mt-5 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <span key={s} className="rounded-full glass px-2.5 py-1 text-[11px] font-medium">{s}</span>
        ))}
      </div>
      <div className="relative mt-6 flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          {project.features.slice(0, 3).map((f) => (
            <span key={f}>· {f}</span>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {project.metrics.stars}</span>
          <span className="inline-flex items-center gap-1"><GitFork className="h-3.5 w-3.5" /> {project.metrics.forks}</span>
        </div>
      </div>
    </a>
  );
}

function MiniProjectCard({ project }) {
  return (
    <a href={project.href} target="_blank" rel="noreferrer"
      className="group flex h-full flex-col rounded-2xl glass p-5 transition-all hover:-translate-y-1 hover:bg-white/[0.06]">
      <div className="flex items-start justify-between">
        <div>
          <h4 className="font-display text-lg font-semibold">{project.name}</h4>
          <p className="text-xs text-muted-foreground">{project.tagline}</p>
        </div>
        <ExternalLink className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((s) => (
          <span key={s} className="rounded-full bg-white/5 px-2 py-0.5 text-[10px]">{s}</span>
        ))}
      </div>
      <div className="mt-auto flex items-center gap-3 pt-4 text-[11px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><Star className="h-3 w-3" />{project.metrics.stars}</span>
        <span className="inline-flex items-center gap-1"><GitFork className="h-3 w-3" />{project.metrics.forks}</span>
      </div>
    </a>
  );
}

/* ---------- Achievements / Certs ---------- */
function AchievementsCerts() {
  return (
    <Section>
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <Reveal>
            <Eyebrow>Achievements</Eyebrow>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">Highlights</h2>
          </Reveal>
          <div className="mt-8 space-y-3">
            {ACHIEVEMENTS.map((a, i) => (
              <Reveal key={a} delay={i * 0.05}>
                <div className="flex items-start gap-4 rounded-2xl glass p-4">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary/20">
                    <Trophy className="h-4 w-4 text-primary" />
                  </div>
                  <p className="text-sm">{a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div id="certifications">
          <Reveal>
            <Eyebrow>Certifications</Eyebrow>
            <h2 className="font-display text-3xl font-semibold md:text-4xl">Continuous learning</h2>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {CERTIFICATIONS.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <div className="h-full rounded-2xl glass p-4">
                  <Award className="h-5 w-5 text-accent" />
                  <p className="mt-3 text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.issuer}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Coding profiles ---------- */
function CodingProfiles() {
  return (
    <Section id="profiles">
      <Reveal>
        <Eyebrow>Coding Profiles</Eyebrow>
        <h2 className="font-display text-4xl font-semibold md:text-5xl">Where I <span className="text-gradient">grind</span></h2>
      </Reveal>
      <div className="mt-14 grid gap-5 md:grid-cols-4">
        {CODING_PROFILES.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <a href={p.href} target="_blank" rel="noreferrer"
              className="group block overflow-hidden rounded-3xl glass p-6 transition-all hover:-translate-y-1 hover:glow-ring">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{p.name}</span>
                <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <p className="mt-6 font-display text-4xl font-semibold text-gradient">{p.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{p.label}</p>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Resume ---------- */
function Resume() {
  return (
    <Section id="resume">
      <div className="relative overflow-hidden rounded-[2rem] glass-strong p-10 md:p-16">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-primary/25 blur-3xl" />
        <div className="absolute -bottom-20 -left-10 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <Eyebrow>Resume</Eyebrow>
            <h2 className="font-display text-3xl font-semibold md:text-5xl">
              Everything in <span className="text-gradient">one page</span>.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground md:text-base">
              A one-page snapshot of my education, internship, projects, and technical skills — ready to review.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#" download
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105">
              <FileText className="h-4 w-4" /> Download resume
            </a>
          </div>
        </div>
      </div>
    </Section>
  );
}

/* ---------- Contact ---------- */
function Contact() {
  return (
    <Section id="contact">
      <Reveal>
        <Eyebrow>Contact</Eyebrow>
        <h2 className="font-display text-4xl font-semibold md:text-6xl">
          Let's build something <span className="text-gradient">worth remembering</span>.
        </h2>
      </Reveal>
      <div className="mt-14 grid gap-6 lg:grid-cols-5">
        <Reveal>
          <div className="lg:col-span-2 h-full rounded-3xl glass-strong p-8">
            <div className="space-y-5 text-sm">
              <a href={`mailto:${PROFILE.email}`} className="group flex items-start gap-3 hover:text-primary">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-primary/20"><Mail className="h-4 w-4 text-primary" /></div>
                <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Email</p><p className="mt-1 font-medium">{PROFILE.email}</p></div>
              </a>
              <a href={PROFILE.github} target="_blank" rel="noreferrer" className="group flex items-start gap-3 hover:text-primary">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5"><Github className="h-4 w-4" /></div>
                <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">GitHub</p><p className="mt-1 font-medium">@sudheeshna86</p></div>
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="group flex items-start gap-3 hover:text-primary">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent/20"><Linkedin className="h-4 w-4 text-accent" /></div>
                <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">LinkedIn</p><p className="mt-1 font-medium">/in/sudheeshna-matta</p></div>
              </a>
              <div className="flex items-start gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/5"><MapPin className="h-4 w-4" /></div>
                <div><p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Location</p><p className="mt-1 font-medium">{PROFILE.location}</p></div>
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <form
            onSubmit={(e) => { e.preventDefault(); alert("Thanks! I'll get back to you soon."); }}
            className="lg:col-span-3 rounded-3xl glass p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name"><input required className="input" placeholder="Your name" /></Field>
              <Field label="Email"><input required type="email" className="input" placeholder="you@company.com" /></Field>
            </div>
            <Field label="Message" className="mt-4">
              <textarea required rows={5} className="input resize-none" placeholder="Tell me about your project..." />
            </Field>
            <button
              type="submit"
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-accent px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
            >
              Send message
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>
          </form>
        </Reveal>
      </div>
      <p className="mt-16 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} {PROFILE.name}. Crafted with obsession.
      </p>
      <style>{`.input{width:100%;background:oklch(1 0 0 /0.04);border:1px solid oklch(1 0 0 /0.08);border-radius:14px;padding:12px 14px;font-size:14px;color:inherit;outline:none;transition:border-color .2s, background .2s}.input:focus{border-color:oklch(0.72 0.28 305 /0.6);background:oklch(1 0 0 /0.06)}`}</style>
    </Section>
  );
}
function Field({ label, children, className = "" }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

/* ---------- AI Assistant ---------- */
function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hi! Ask me about Sudheeshna's projects, skills, or how to reach her." },
  ]);
  const [input, setInput] = useState("");

  const quickAsks = [
    "Tell me about Sudheeshna",
    "Show AI projects",
    "What technologies?",
    "Download resume",
    "Contact her",
  ];

  const answer = (q) => {
    const l = q.toLowerCase();
    if (l.includes("about") || l.includes("who")) return `${PROFILE.name} is a Full Stack MERN developer and aspiring AI/ML engineer based in ${PROFILE.location}. She's currently pursuing B.Tech in CS.`;
    if (l.includes("ai") || l.includes("ml")) return "AI projects: Neural Notes (RAG), AI Resume Reviewer. She works with Python, TensorFlow, PyTorch, and LLMs.";
    if (l.includes("backend")) return "Backend work spans Node.js, Express, MongoDB, PostgreSQL, Redis — check MERN Commerce and Realtime Chat.";
    if (l.includes("tech") || l.includes("stack") || l.includes("skill")) return "Core stack: React, Next.js, TypeScript, Node, MongoDB, Python, TensorFlow, AWS, Docker.";
    if (l.includes("resume")) return "Scroll to the Resume section, or click 'Download resume' — a PDF will be available soon.";
    if (l.includes("contact") || l.includes("reach") || l.includes("email")) return `Email ${PROFILE.email} or use the contact form below. Also on GitHub & LinkedIn.`;
    if (l.includes("project")) return "Featured: Neural Notes, MERN Commerce, DSA Visualizer. See the Projects section for details.";
    return "Try asking about her projects, tech stack, AI work, or how to contact her.";
  };

  const send = (q) => {
    if (!q.trim()) return;
    setMessages((m) => [...m, { role: "user", text: q }]);
    setInput("");
    setTimeout(() => setMessages((m) => [...m, { role: "bot", text: answer(q) }]), 400);
  };

  return (
    <>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[0_20px_60px_-15px_oklch(0.72_0.28_305/0.8)]"
        aria-label="AI Assistant"
      >
        {open ? <X className="h-5 w-5" /> : <Bot className="h-6 w-6" />}
      </motion.button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 flex h-[520px] w-[92vw] max-w-sm flex-col overflow-hidden rounded-3xl glass-strong shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/5 p-4">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-primary to-accent">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold">Ask about Sudheeshna</p>
                <p className="text-[11px] text-muted-foreground">AI concierge · offline demo</p>
              </div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-sm ${m.role === "user"
                    ? "bg-primary text-primary-foreground"
                    : "glass"}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div className="flex flex-wrap gap-1.5 pt-2">
                {quickAsks.map((q) => (
                  <button key={q} onClick={() => send(q)}
                    className="rounded-full glass px-2.5 py-1 text-[11px] hover:bg-white/10">
                    {q}
                  </button>
                ))}
              </div>
            </div>
            <form onSubmit={(e) => { e.preventDefault(); send(input); }}
              className="flex items-center gap-2 border-t border-white/5 p-3">
              <input value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything..."
                className="flex-1 rounded-full bg-white/5 px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:bg-white/10" />
              <button type="submit" className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- Root ---------- */
export function Portfolio() {
  return (
    <div className="relative">
      <CursorGlow />
      <Nav />
      <main>
        <Hero />
        <About />
        <Timeline />
        <Skills />
        <Experience />
        <Projects />
        <AchievementsCerts />
        <CodingProfiles />
        <Resume />
        <Contact />
      </main>
      <AIAssistant />
    </div>
  );
}
