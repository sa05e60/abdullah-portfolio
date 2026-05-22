import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { Mail, Phone, Github } from "lucide-react";
import profilePhoto from "@assets/Picsart_26-05-22_06-17-53-785_1779419897614.png";

// ─── Film grain data URI ──────────────────────────────────────────────────────
const GRAIN_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

// ─── Exact smoked-glass card class from spec ──────────────────────────────────
const card = "relative overflow-hidden rounded-3xl bg-white/[0.02] backdrop-blur-2xl border border-white/[0.04] shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-300 hover:bg-white/[0.04]";

// Framer Motion whileHover — maroon border-catch + outer glow
const cardHover = {
  boxShadow: "0 8px 48px 0 rgba(0,0,0,0.6), inset 0 0 0 1px rgba(143,18,18,0.22)",
};

// ─── Animation helpers ────────────────────────────────────────────────────────
const maskReveal = (delay = 0) => ({
  hidden: { y: "110%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1], delay },
  },
});

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay },
  },
});

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11 } },
};

// ─── Custom Cursor ────────────────────────────────────────────────────────────
function CustomCursor() {
  const x = useMotionValue(-300);
  const y = useMotionValue(-300);
  const dotX = useSpring(x, { stiffness: 900, damping: 30 });
  const dotY = useSpring(y, { stiffness: 900, damping: 30 });
  const ringX = useSpring(x, { stiffness: 110, damping: 16 });
  const ringY = useSpring(y, { stiffness: 110, damping: 16 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => { x.set(e.clientX); y.set(e.clientY); };
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button,[data-hover]")) setHovering(true);
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a,button,[data-hover]")) setHovering(false);
    };
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, [x, y]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full bg-primary"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%", zIndex: 9999 }}
        animate={{ width: hovering ? 10 : 6, height: hovering ? 10 : 6 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none rounded-full border border-primary/50"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%", zIndex: 9998 }}
        animate={{
          width: hovering ? 52 : 32,
          height: hovering ? 52 : 32,
          opacity: hovering ? 0.8 : 0.38,
          backgroundColor: hovering ? "rgba(143,18,18,0.1)" : "transparent",
        }}
        transition={{ duration: 0.26, ease: "easeOut" }}
      />
    </>
  );
}

// ─── Global Spotlight — z-[10], fixed, pointer-events-none ───────────────────
// Follows cursor across the entire page. Sits BEHIND all content (content is
// in normal flow above it due to backdrop-filter stacking context).
function GlobalSpotlight() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!ref.current) return;
      ref.current.style.background = `radial-gradient(650px circle at ${e.clientX}px ${e.clientY}px, rgba(143,18,18,0.06), transparent 70%)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  return (
    <div
      ref={ref}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 10 }}
    />
  );
}

// ─── Home ─────────────────────────────────────────────────────────────────────
export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const heroSpotlightRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("hero");

  // Parallax transforms — portrait rises slightly as hero scrolls away
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(heroProgress, [0, 1], ["0%", "-16%"]);
  const textY  = useTransform(heroProgress, [0, 1], ["0%", "8%"]);

  useEffect(() => {
    // Hero-local cinematic spotlight — warm studio light, mix-blend-mode:screen
    const onMove = (e: MouseEvent) => {
      if (!heroSpotlightRef.current) return;
      const rect = heroSpotlightRef.current.getBoundingClientRect();
      if (rect.height === 0) return; // not on screen
      const rx = e.clientX - rect.left;
      const ry = e.clientY - rect.top;
      heroSpotlightRef.current.style.background = `radial-gradient(520px circle at ${rx}px ${ry}px, rgba(230,210,190,0.16) 0%, rgba(180,55,25,0.07) 42%, transparent 68%)`;
    };
    const onScroll = () => {
      const ids = ["hero","about","skills","experience","education","contact"];
      const mid = window.scrollY + window.innerHeight / 2;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= mid && el.offsetTop + el.offsetHeight > mid) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navLinks = [
    { name: "About",      id: "about" },
    { name: "Skills",     id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Education",  id: "education" },
    { name: "Contact",    id: "contact" },
  ];

  const experience = [
    {
      title: "Security & Educational Tools",
      role: "Developer",
      desc: "Built diverse applications ranging from automation scripts to security-focused tools and educational projects, demonstrating versatility across domains.",
    },
    {
      title: "Python Automation Ecosystem",
      role: "Bot Developer",
      desc: "Developed Telegram bots using Python to handle sending reminders, collecting user input, managing data, and securely integrating APIs for streamlined workflows.",
    },
    {
      title: "Cybersecurity & Marketing",
      role: "Consultant / Engineer",
      desc: "Worked on interdisciplinary projects bridging deep technical cybersecurity requirements and marketing objectives.",
    },
  ];

  const certs = [
    { name: "CEH",                    desc: "Certified Ethical Hacker" },
    { name: "eJPT",                   desc: "eLearnSecurity Junior Penetration Tester" },
    { name: "Ethical Hacker",         desc: "Cisco Networking Academy",    date: "Verified Jul 09, 2025" },
    { name: "Intro to Cybersecurity", desc: "Cisco Networking Academy",    date: "Verified Jul 06, 2025" },
  ];

  return (
    <>
      {/* ── Layer 0: pure black page background (body / root) ──────────── */}
      {/* ── Layer 10: global maroon ambient spotlight ───────────────────── */}
      <GlobalSpotlight />
      {/* ── Layer 9999: custom cursor ───────────────────────────────────── */}
      <CustomCursor />

      <div className="bg-black text-white min-h-screen overflow-x-hidden selection:bg-primary/25">

        {/* ── Navigation — z-50, above everything ────────────────────────── */}
        <nav className="fixed top-0 w-full px-6 md:px-12 py-5 flex justify-between items-center"
             style={{ zIndex: 50 }}>
          <div className="absolute inset-0 backdrop-blur-lg bg-black/55 border-b border-white/[0.03]" />
          <a href="#hero" data-testid="link-logo"
             className="relative font-serif text-xl font-bold tracking-tight text-white/90 hover:text-primary transition-colors">
            AI.
          </a>
          <div className="relative hidden md:flex gap-8 text-sm font-light tracking-wide">
            {navLinks.map((link) => (
              <a key={link.id} href={`#${link.id}`}
                 data-testid={`link-nav-${link.id}`}
                 className={`transition-colors duration-300 ${
                   activeSection === link.id
                     ? "text-primary"
                     : "text-white/38 hover:text-white/75"
                 }`}>
                {link.name}
              </a>
            ))}
          </div>
        </nav>

        {/* ════════════════════════════════════════════════════════════════ */}
        {/* ── HERO SECTION ──────────────────────────────────────────────── */}
        {/* ════════════════════════════════════════════════════════════════ */}
        {/*
          Internal z-index stack (all relative to this section's stacking ctx):
            z-[2]  — edge vignette (always-on shadow at corners)
            z-[10] — hero cinematic spotlight (mix-blend-mode: screen)
            z-[20] — "ABDULLAH" / "IBRAHEM" background text
            z-[30] — portrait (IN FRONT of text)
            z-[40] — tagline, metadata strip, CTA
            z-[50] — film grain (topmost, overlay texture)
        */}
        <section
          ref={heroRef}
          id="hero"
          className="relative min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center"
        >

          {/* z-[2] — Edge vignette: always-on cinematic corner crush */}
          <div className="absolute inset-0 pointer-events-none"
               style={{ zIndex: 2, background: "radial-gradient(ellipse 80% 74% at 50% 48%, transparent 32%, rgba(0,0,0,0.9) 100%)" }} />

          {/* z-[10] — Hero cinematic spotlight (warm studio light, screen blend) */}
          <div ref={heroSpotlightRef}
               className="absolute inset-0 pointer-events-none"
               style={{ zIndex: 10, mixBlendMode: "screen" }} />

          {/* z-[20] — Giant background name text */}
          <motion.div
            style={{ y: textY, zIndex: 20 }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none"
          >
            <motion.h1
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="font-serif font-medium text-white/[0.10] leading-[0.86] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(4.5rem, 16.5vw, 20rem)" }}
            >
              ABDULLAH
            </motion.h1>
            <motion.h1
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="font-serif font-medium italic text-white/[0.08] leading-[0.86] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(4.5rem, 16.5vw, 20rem)" }}
            >
              IBRAHEM
            </motion.h1>
          </motion.div>

          {/* z-[30] — Portrait (in front of the background text) */}
          <motion.div
            style={{ y: photoY, zIndex: 30 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <motion.img
              src={profilePhoto}
              alt="Abdullah Ibrahem"
              data-testid="img-profile"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                y: [0, -13, 0],
                scale: [1, 1.013, 1],
              }}
              transition={{
                opacity: { duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 },
                y: { duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 2.7 },
                scale: { duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 2.7 },
              }}
              style={{
                width: "clamp(180px, 24vw, 420px)",
                height: "auto",
                filter: "grayscale(100%) brightness(0.85)",
                maskImage: "linear-gradient(to bottom, black 40%, transparent 88%)",
                WebkitMaskImage: "linear-gradient(to bottom, black 40%, transparent 88%)",
              }}
            />
          </motion.div>

          {/* z-[40] — Tagline, metadata strips, CTA */}
          {/* Top metadata */}
          <motion.div
            className="absolute top-0 left-0 right-0 px-8 md:px-14 flex justify-between items-center pt-6 pointer-events-none"
            style={{ zIndex: 40 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1.5 }}
          >
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/18 font-light">Portfolio · 2025</span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/14 font-light">Baghdad · Iraq</span>
          </motion.div>

          {/* Role tagline — centered below the name stack */}
          <motion.div
            className="absolute flex flex-col items-center gap-3 pointer-events-none"
            style={{ zIndex: 40, bottom: "calc(50% - clamp(4.5rem,16.5vw,20rem) * 0.86 - 64px)" }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-10 h-px bg-primary/40" />
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/28 font-light">
              IT Professional &nbsp;·&nbsp; Cybersecurity Engineer
            </p>
          </motion.div>

          {/* Scroll CTA */}
          <motion.a
            href="#about"
            data-testid="link-hero-discover"
            className="absolute bottom-12 flex flex-col items-center gap-3 text-white/18 hover:text-primary transition-colors duration-500"
            style={{ zIndex: 40 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.7 }}
          >
            <span className="text-[9px] tracking-[0.28em] uppercase">Explore</span>
            <motion.div
              animate={{ scaleY: [0, 1, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
              style={{ originY: 0 }}
              className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent"
            />
          </motion.a>

          {/* z-[50] — Film grain overlay (topmost in hero) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              zIndex: 50,
              backgroundImage: GRAIN_URL,
              backgroundRepeat: "repeat",
              backgroundSize: "300px 300px",
              opacity: 0.04,
              mixBlendMode: "screen",
            }}
          />

          {/* Magazine page-turn fade at hero bottom */}
          <div className="absolute bottom-0 inset-x-0 h-36 pointer-events-none"
               style={{ zIndex: 45, background: "linear-gradient(to bottom, transparent, #000)" }} />
        </section>

        {/* ════════════════════════════════════════════════════════════════ */}
        {/* ── SCROLLING CONTENT — normal document flow, no absolute pos ── */}
        {/* ════════════════════════════════════════════════════════════════ */}

        {/* ── About ──────────────────────────────────────────────────── */}
        <section id="about" className="py-48 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-20"
            >
              <div className="md:col-span-5">
                <div className="overflow-hidden mb-12">
                  <motion.h2
                    variants={maskReveal()}
                    className="font-serif text-5xl md:text-6xl leading-[1.05]"
                  >
                    Quiet<br />
                    <span className="italic text-white/28">Precision.</span>
                  </motion.h2>
                </div>
                <motion.div variants={fadeUp(0.1)} className="space-y-5 text-[11px] tracking-[0.16em] uppercase text-white/25">
                  <p><span className="text-white/50 mr-4">Location</span>Kfaat-Alsaydeya, Baghdad</p>
                  <p><span className="text-white/50 mr-4">Born</span>September 28, 2003</p>
                </motion.div>
              </div>

              <div className="md:col-span-7 flex flex-col justify-center">
                <motion.p variants={fadeUp()} className="text-xl md:text-2xl leading-relaxed text-[#b0a8a0] font-light mb-8">
                  A dedicated IT professional with a deep passion for technology and problem-solving.
                  Solid experience in software development and programming, quickly adapting to new environments.
                </motion.p>
                <motion.p variants={fadeUp(0.1)} className="text-lg text-[#6a6560] leading-relaxed font-light">
                  As a cybersecurity engineering student, I have built a strong foundation in network analysis,
                  digital forensics, and cryptographic systems. I approach every challenge with meticulous
                  attention to detail and a commitment to secure, elegant solutions.
                </motion.p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Skills ─────────────────────────────────────────────────── */}
        <section id="skills" className="py-32 px-6">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="mb-20"
            >
              <div className="overflow-hidden">
                <motion.h2 variants={maskReveal()} className="font-serif text-5xl md:text-7xl">
                  Expertise.
                </motion.h2>
              </div>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-12 gap-4">

              {/* Cybersecurity — large */}
              <motion.div
                initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                whileHover={cardHover}
                className={`${card} col-span-2 lg:col-span-5 p-8 group`}
                data-hover
              >
                <div className="absolute -top-20 -right-16 w-52 h-52 rounded-full bg-primary/[0.04] blur-2xl group-hover:bg-primary/[0.08] transition-all duration-700" />
                <h3 className="font-serif text-2xl md:text-3xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Cybersecurity</h3>
                <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
                  {["Penetration Testing","Packet Analysis","Port Scanning","Encryption","Digital Forensics","Metadata Analysis"].map((s) => (
                    <li key={s} className="text-[#6a6560] font-light text-sm flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />{s}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Development — offset down */}
              <motion.div
                initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                whileHover={cardHover}
                className={`${card} col-span-2 lg:col-span-4 p-8 group lg:mt-8`}
                data-hover
              >
                <div className="absolute -bottom-14 -left-14 w-44 h-44 rounded-full bg-primary/[0.03] blur-2xl group-hover:bg-primary/[0.07] transition-all duration-700" />
                <h3 className="font-serif text-2xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Development</h3>
                <ul className="space-y-4">
                  {["C++","Python","JavaScript","PHP","HTML / CSS"].map((s) => (
                    <li key={s} className="text-[#6a6560] font-light text-sm flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />{s}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Data & Systems */}
              <motion.div
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                whileHover={cardHover}
                className={`${card} col-span-2 lg:col-span-3 p-8 group`}
                data-hover
              >
                <h3 className="font-serif text-xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Data & Systems</h3>
                <ul className="space-y-4">
                  {["MySQL","SQLite","Excel","API Integration"].map((s) => (
                    <li key={s} className="text-[#6a6560] font-light text-sm flex items-center gap-2.5">
                      <span className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />{s}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Soft Skills */}
              <motion.div
                initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                whileHover={cardHover}
                className={`${card} col-span-2 lg:col-span-7 p-8 group`}
                data-hover
              >
                <h3 className="font-serif text-2xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Soft Skills</h3>
                <ul className="flex flex-wrap gap-3">
                  {["Critical Thinking","Problem Solving","Under Pressure","Fast Learner","Multitasking","Communication"].map((s) => (
                    <li key={s} className="text-[#6a6560] font-light text-sm border border-white/[0.06] px-4 py-2 rounded-full hover:border-primary/30 hover:text-white/55 transition-all">
                      {s}
                    </li>
                  ))}
                </ul>
              </motion.div>

              {/* Languages */}
              <motion.div
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                whileHover={cardHover}
                className={`${card} col-span-2 lg:col-span-5 p-8 group flex items-center justify-between`}
                data-hover
              >
                <h3 className="font-serif text-2xl text-white/75 group-hover:text-primary transition-colors duration-300">Languages</h3>
                <div className="flex gap-8">
                  {["Arabic","English"].map((lang) => (
                    <div key={lang} className="flex flex-col items-center gap-2">
                      <span className="font-serif text-3xl text-white/16">{lang[0]}</span>
                      <span className="text-[10px] tracking-widest uppercase text-[#6a6560]">{lang}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── Experience ─────────────────────────────────────────────── */}
        <section id="experience" className="py-32 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
            >
              <div className="overflow-hidden mb-20">
                <motion.h2 variants={maskReveal()} className="font-serif text-5xl md:text-7xl">
                  Work &<br /><span className="italic text-white/22">Projects.</span>
                </motion.h2>
              </div>

              <div className="space-y-5">
                {experience.map((exp, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                    whileHover={cardHover}
                    className={`${card} p-8 md:p-10 grid grid-cols-1 md:grid-cols-4 gap-6 group`}
                    data-hover
                  >
                    <div className="flex flex-col justify-between gap-4">
                      <span className="text-[11px] uppercase tracking-[0.22em] text-primary font-light">{exp.role}</span>
                      <span className="font-serif text-5xl text-white/[0.06] leading-none hidden md:block">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="md:col-span-3">
                      <h3 className="text-2xl md:text-3xl font-serif mb-4 text-white/70 group-hover:text-white transition-colors duration-300">
                        {exp.title}
                      </h3>
                      <p className="text-[#6a6560] font-light leading-relaxed">{exp.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Education & Certifications ──────────────────────────────── */}
        <section id="education" className="py-32 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="grid grid-cols-1 lg:grid-cols-2 gap-20"
            >
              {/* Education */}
              <div>
                <div className="overflow-hidden mb-14">
                  <motion.h2 variants={maskReveal()} className="font-serif text-4xl md:text-5xl">Education.</motion.h2>
                </div>
                <motion.div variants={fadeUp()} className="space-y-4">
                  {[
                    {
                      degree: "Cybersecurity Engineering",
                      status: "Current Study",
                      desc: "Focusing on advanced network security, cryptography, and digital forensics to build robust defense mechanisms.",
                      active: true,
                    },
                    {
                      degree: "Computer Engineering",
                      status: "Two Years Foundation",
                      desc: "Core understanding of hardware architectures, low-level programming, and systems design.",
                      active: false,
                    },
                  ].map((edu, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={cardHover}
                      className={`${card} p-8 group`}
                      data-hover
                    >
                      {edu.active && (
                        <span className="absolute top-6 right-6 text-[9px] tracking-widest uppercase text-primary border border-primary/25 px-2.5 py-1 rounded-full">
                          Active
                        </span>
                      )}
                      <h3 className="font-serif text-2xl mb-2 text-white/70 group-hover:text-white transition-colors duration-300">{edu.degree}</h3>
                      <p className="text-white/22 text-[10px] uppercase tracking-widest mb-5">{edu.status}</p>
                      <p className="text-[#6a6560] font-light leading-relaxed text-sm">{edu.desc}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Certifications */}
              <div>
                <div className="overflow-hidden mb-14">
                  <motion.h2 variants={maskReveal(0.1)} className="font-serif text-4xl md:text-5xl">Certifications.</motion.h2>
                </div>
                <motion.div variants={fadeUp(0.1)} className="space-y-4">
                  {certs.map((cert, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.08 }}
                      whileHover={cardHover}
                      className={`${card} p-6 flex items-start justify-between gap-4 group`}
                      data-hover
                    >
                      <div>
                        <h3 className="font-serif text-xl text-primary mb-1 group-hover:text-white transition-colors duration-300">{cert.name}</h3>
                        <p className="text-[#6a6560] font-light text-sm">{cert.desc}</p>
                        {cert.date && (
                          <p className="text-white/18 text-[10px] mt-2.5 uppercase tracking-widest">{cert.date}</p>
                        )}
                      </div>
                      <div className="w-8 h-8 rounded-full border border-primary/16 flex-shrink-0 flex items-center justify-center group-hover:border-primary/45 group-hover:bg-primary/5 transition-all">
                        <div className="w-2 h-2 rounded-full bg-primary/38 group-hover:bg-primary transition-colors" />
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Contact ────────────────────────────────────────────────── */}
        <section id="contact" className="py-40 md:py-56 px-6 flex flex-col items-center justify-center text-center">
          <motion.div
            initial="hidden" whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="container mx-auto max-w-4xl"
          >
            <div className="overflow-hidden mb-6">
              <motion.h2 variants={maskReveal()} className="font-serif text-6xl md:text-8xl lg:text-[9rem] leading-[0.9]">
                Let's<br /><span className="italic text-white/20">Connect.</span>
              </motion.h2>
            </div>

            <motion.p variants={fadeUp(0.1)} className="text-lg text-[#6a6560] font-light max-w-xl mx-auto mb-20">
              Open for opportunities, collaborations, and discussions around security architecture and innovative software solutions.
            </motion.p>

            <motion.div variants={fadeUp(0.18)} className="flex flex-col md:flex-row justify-center gap-4 mb-32">
              {[
                { Icon: Mail,   label: "hyper.business77@gmail.com", href: "mailto:hyper.business77@gmail.com", testId: "link-email" },
                { Icon: Phone,  label: "07736 139 034",              href: "tel:07736139034",                   testId: "link-phone" },
                { Icon: Github, label: "Dhype7",                     href: "https://github.com/Dhype7",         testId: "link-github" },
              ].map(({ Icon, label, href, testId }) => (
                <motion.a
                  key={href}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  data-testid={testId}
                  whileHover={cardHover}
                  className={`${card} group flex items-center gap-4 px-7 py-5`}
                >
                  <div className="w-10 h-10 rounded-full border border-white/[0.06] flex items-center justify-center group-hover:border-primary/35 group-hover:bg-primary/5 transition-all">
                    <Icon size={15} className="text-white/38 group-hover:text-primary transition-colors" />
                  </div>
                  <span className="text-sm text-[#6a6560] group-hover:text-white/65 transition-colors">{label}</span>
                </motion.a>
              ))}
            </motion.div>

            <motion.div
              variants={fadeUp(0.26)}
              className="flex flex-col md:flex-row justify-between items-center w-full pt-8 border-t border-white/[0.04] text-[10px] text-white/12 tracking-widest uppercase"
            >
              <p>© {new Date().getFullYear()} Abdullah Ibrahem</p>
              <p className="mt-4 md:mt-0">Based in Baghdad, Iraq</p>
            </motion.div>
          </motion.div>
        </section>

      </div>
    </>
  );
}
