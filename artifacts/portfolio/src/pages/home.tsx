import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";
import { Mail, Phone, Github } from "lucide-react";
import profilePhoto from "@assets/Picsart_26-05-22_06-17-53-785_1779419897614.png";

// ─── Film grain data URI ──────────────────────────────────────────────────────
const GRAIN_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

// ─── Sharp, Structural Card Class ────────────────────────────────────────────────
const card = "relative overflow-hidden bg-[#050505] border border-white/[0.06] transition-all duration-500 hover:border-white/[0.15] hover:bg-[#0a0a0a] shadow-2xl";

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

  // Hide navbar when leaving hero section
  const { scrollY } = useScroll();
  const [isNavVisible, setIsNavVisible] = useState(true);
  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsNavVisible(latest < (typeof window !== "undefined" ? window.innerHeight * 0.9 : 800));
  });

  // Removed parallax scroll hook. Entrance and continuous floating animations are used instead.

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
      title: "Mirai",
      role: "Backend Architecture & Functional Design",
      desc: "Architected the PostgreSQL database schema and defined comprehensive functional requirements for a scalable backend system. Managed the technical workflow and documentation, including technical video recording and editing for project showcases.",
    },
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
    { name: "Hack The Box",           desc: "2026 Global Ynov Partners CTF Challenge - 6th place out of 71" },
    { name: "Host @ AI DevFest 2026", desc: "Al-Farabi University" },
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
        <motion.nav 
             initial={{ y: 0 }}
             animate={{ y: isNavVisible ? 0 : "-100%" }}
             transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
             className="fixed top-0 w-full px-6 md:px-12 py-5 flex justify-between items-center"
             style={{ zIndex: 50 }}>
          <a href="#hero" data-testid="link-logo"
             className="relative font-serif text-xl font-bold tracking-tight text-white/90 hover:text-primary transition-colors">
            Abdullah Ibrahem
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
        </motion.nav>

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
          className="relative z-0 min-h-screen bg-black overflow-hidden flex flex-col items-center justify-center"
        >

          {/* z-[2] — Edge vignette: always-on cinematic corner crush */}
          <div className="absolute inset-0 pointer-events-none"
               style={{ zIndex: 2, background: "radial-gradient(ellipse 80% 74% at 50% 48%, transparent 32%, rgba(0,0,0,0.9) 100%)" }} />

          {/* z-[10] — Hero cinematic spotlight (warm studio light, screen blend) */}
          <div ref={heroSpotlightRef}
               className="absolute inset-0 pointer-events-none"
               style={{ 
                 zIndex: 10, 
                 mixBlendMode: "screen",
                 WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent 100%)",
                 maskImage: "linear-gradient(to bottom, black 60%, transparent 100%)"
               }} />

          {/* z-[20] — Giant background name text */}
          <motion.div
            style={{ zIndex: 20 }}
            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none"
          >
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.95, filter: "blur(10px)" }} 
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative w-full flex justify-center"
            >
              <h1
                className="font-serif font-medium text-white/[0.10] tracking-[-0.01em] text-center w-full"
                style={{ fontSize: "clamp(4.5rem, 16.5vw, 20rem)", lineHeight: 0.86 }}
              >
                ABDULLAH
              </h1>
              <motion.h1
                initial={{ WebkitMaskPosition: "200% 0%" }}
                animate={{ WebkitMaskPosition: ["200% 0%", "-100% 0%"] }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity, repeatDelay: 2, delay: 1.5 }}
                className="absolute inset-0 font-serif font-medium tracking-[-0.01em] text-center w-full text-transparent pointer-events-none"
                style={{ 
                  fontSize: "clamp(4.5rem, 16.5vw, 20rem)", 
                  lineHeight: 0.86,
                  WebkitTextStroke: "1.5px rgba(143,18,18,0.8)",
                  filter: "drop-shadow(0 0 24px rgba(143,18,18,1)) blur(3px)",
                  mixBlendMode: "screen",
                  WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 35%, black 65%, transparent 100%)",
                  WebkitMaskSize: "300% 100%",
                  WebkitMaskRepeat: "no-repeat"
                }}
              >
                ABDULLAH
              </motion.h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95, filter: "blur(10px)" }} 
              animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative w-full flex justify-center"
            >
              <h1
                className="font-serif font-medium italic text-white/[0.08] tracking-[-0.01em] text-center w-full"
                style={{ fontSize: "clamp(4.5rem, 16.5vw, 20rem)", lineHeight: 0.86 }}
              >
                IBRAHEM
              </h1>
              <motion.h1
                initial={{ WebkitMaskPosition: "200% 0%" }}
                animate={{ WebkitMaskPosition: ["200% 0%", "-100% 0%"] }}
                transition={{ duration: 4, ease: "linear", repeat: Infinity, repeatDelay: 2, delay: 1.5 }}
                className="absolute inset-0 font-serif font-medium italic tracking-[-0.01em] text-center w-full text-transparent pointer-events-none"
                style={{ 
                  fontSize: "clamp(4.5rem, 16.5vw, 20rem)", 
                  lineHeight: 0.86,
                  WebkitTextStroke: "1.5px rgba(143,18,18,0.8)",
                  filter: "drop-shadow(0 0 24px rgba(143,18,18,1)) blur(3px)",
                  mixBlendMode: "screen",
                  WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 35%, black 65%, transparent 100%)",
                  WebkitMaskSize: "300% 100%",
                  WebkitMaskRepeat: "no-repeat"
                }}
              >
                IBRAHEM
              </motion.h1>
            </motion.div>
          </motion.div>

          {/* z-[30] — Portrait (in front of the background text) */}
          <motion.div
            style={{ zIndex: 30 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <motion.img
              src={profilePhoto}
              alt="Abdullah Ibrahem"
              data-testid="img-profile"
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              animate={{
                opacity: 1,
                y: [0, -15, 0],
                scale: [1, 1.02, 1],
              }}
              transition={{
                opacity: { duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 },
                y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2.8 },
                scale: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2.8 },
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
            className="absolute top-24 left-0 right-0 px-8 md:px-14 flex justify-between items-center pointer-events-none"
            style={{ zIndex: 40 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ duration: 2, delay: 1.5 }}
          >
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/18 font-light">Cybersecurity Engineer</span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-white/14 font-light">Baghdad · Iraq</span>
          </motion.div>

          {/* Role tagline — centered below the name stack */}
          <motion.div
            className="absolute flex flex-col items-center gap-3 pointer-events-none w-full px-4"
            style={{ zIndex: 40, bottom: "max(160px, calc(50% - clamp(4.5rem,16.5vw,20rem) * 0.86 - 64px))" }}
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-10 h-px bg-primary/40" />
            <p className="text-[10px] tracking-[0.3em] uppercase text-white/28 font-light text-center">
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
              WebkitMaskImage: "linear-gradient(to bottom, black 80%, transparent 100%)",
              maskImage: "linear-gradient(to bottom, black 80%, transparent 100%)"
            }}
          />

          {/* Magazine page-turn fade at hero bottom */}
          <div className="absolute bottom-0 inset-x-0 h-36 pointer-events-none"
               style={{ zIndex: 35, background: "linear-gradient(to bottom, transparent, #000)" }} />
        </section>

        {/* ════════════════════════════════════════════════════════════════ */}
        {/* ── SCROLLING CONTENT — normal document flow, no absolute pos ── */}
        {/* ════════════════════════════════════════════════════════════════ */}

        {/* ── About ──────────────────────────────────────────────────── */}
        <section id="about" className="relative z-0 min-h-screen flex flex-col items-center justify-center overflow-hidden py-32 px-6">
          
          {/* z-[1] — Edge vignette for cinematic feel */}
          <div className="absolute inset-0 pointer-events-none"
               style={{ zIndex: 1, background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.9) 100%)" }} />

          {/* z-[0] — Giant background text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none" style={{ zIndex: 0 }}>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium text-white/[0.04] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(5.5rem, 18vw, 24rem)", lineHeight: 0.86 }}
            >
              ABOUT
            </motion.h2>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium italic text-white/[0.03] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(5.5rem, 18vw, 24rem)", lineHeight: 0.86 }}
            >
              ME
            </motion.h2>
          </div>

          <div className="container relative z-10 mx-auto max-w-4xl text-center flex flex-col items-center">
            <motion.div
              initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="flex flex-col items-center"
            >
              {/* Quiet Precision Hook */}
              <motion.div variants={fadeUp()} className="mb-14 flex flex-col items-center">
                 <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary/60 mb-8" />
                 <h3 className="text-[11px] tracking-[0.4em] uppercase text-primary font-light mb-2">Quiet</h3>
                 <h3 className="text-[11px] tracking-[0.4em] uppercase text-primary/60 italic font-serif">Precision.</h3>
              </motion.div>

              <motion.p variants={fadeUp(0.1)} className="text-2xl md:text-4xl leading-[1.4] text-white/90 font-serif mb-8">
                A dedicated IT professional with a deep passion for technology and problem-solving.
              </motion.p>
              
              <motion.p variants={fadeUp(0.2)} className="text-lg md:text-xl text-[#8a8580] leading-relaxed font-light max-w-2xl mx-auto mb-16">
                As a cybersecurity engineering student, I have built a strong foundation in network analysis,
                digital forensics, and cryptographic systems. I approach every challenge with meticulous
                attention to detail and a commitment to secure, elegant solutions.
              </motion.p>

              <motion.div variants={fadeUp(0.3)} className="flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-16 text-[10px] tracking-[0.25em] uppercase text-white/30">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-white/70">Location</span>
                  <span>Kfaat-Alsaydeya, Baghdad</span>
                </div>
                <div className="hidden sm:block w-1 h-1 rounded-full bg-primary/40" />
                <div className="flex flex-col items-center gap-2">
                  <span className="text-white/70">Born</span>
                  <span>September 28, 2003</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* ── Skills ─────────────────────────────────────────────────── */}
        <section id="skills" className="relative z-0 min-h-screen flex flex-col items-center overflow-hidden py-32 px-6">
          
          {/* Edge vignette */}
          <div className="absolute inset-0 pointer-events-none"
               style={{ zIndex: 1, background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.9) 100%)" }} />

          {/* Giant background text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none" style={{ zIndex: 0 }}>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium text-white/[0.04] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(4.5rem, 15vw, 22rem)", lineHeight: 0.86 }}
            >
              MY
            </motion.h2>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium italic text-white/[0.03] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(4.5rem, 15vw, 22rem)", lineHeight: 0.86 }}
            >
              SKILLS
            </motion.h2>
          </div>

          <div className="container relative z-10 mx-auto max-w-5xl mt-10 md:mt-20">
            <div className="flex flex-col items-center mb-16">
               <motion.div variants={fadeUp()} initial="hidden" whileInView="show" viewport={{ once: true }}>
                  <h2 className="font-serif text-5xl md:text-6xl text-white/90">My skills.</h2>
               </motion.div>
            </div>
            <div className="flex flex-col gap-12 md:gap-24 relative">
              
              {/* Pair 1 */}
              <div className="flex flex-col md:flex-row items-stretch justify-between gap-8 relative">
                {/* Cybersecurity */}
                <motion.div
                  initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={cardHover}
                  className={`${card} w-full md:w-[45%] p-8 group flex flex-col`}
                  data-hover
                >
                  <h3 className="font-serif text-2xl md:text-3xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Cybersecurity</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-auto">
                    {["Penetration Testing","Packet Analysis","Port Scanning","Encryption","Digital Forensics","Metadata Analysis"].map((s) => (
                      <li key={s} className="text-[#6a6560] font-light text-sm flex items-center gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />{s}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Hand drawn line 1 (Left to Right) */}
                <div className="relative md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:w-[20%] flex justify-center items-center py-4 md:py-0 text-primary/60 z-10">
                  <svg viewBox="0 0 100 40" className="w-20 md:w-full overflow-visible drop-shadow-md rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M0,20 C 30,50 40,-20 70,30 S 90,10 100,20" />
                    <path d="M88,14 L100,20 L88,26" />
                  </svg>
                </div>

                {/* Development */}
                <motion.div
                  initial={{ opacity: 0, y: 48 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                  whileHover={cardHover}
                  className={`${card} w-full md:w-[45%] p-8 group flex flex-col`}
                  data-hover
                >
                  <h3 className="font-serif text-2xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Development</h3>
                  <ul className="space-y-4 mt-auto">
                    {["C++","Python","JavaScript","PHP","HTML / CSS"].map((s) => (
                      <li key={s} className="text-[#6a6560] font-light text-sm flex items-center gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />{s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Pair 2 */}
              <div className="flex flex-col md:flex-row items-stretch justify-between gap-8 relative">
                {/* Data & Systems */}
                <motion.div
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  whileHover={cardHover}
                  className={`${card} w-full md:w-[45%] p-8 group flex flex-col`}
                  data-hover
                >
                  <h3 className="font-serif text-xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Data & Systems</h3>
                  <ul className="space-y-4 mt-auto">
                    {["MySQL","SQLite","Excel","API Integration"].map((s) => (
                      <li key={s} className="text-[#6a6560] font-light text-sm flex items-center gap-2.5">
                        <span className="w-1 h-1 rounded-full bg-primary/40 flex-shrink-0" />{s}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Hand drawn line 2 (Right to Left) */}
                <div className="relative md:absolute md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 w-full md:w-[20%] flex justify-center items-center py-4 md:py-0 text-primary/60 z-10">
                  <svg viewBox="0 0 100 40" className="w-20 md:w-full overflow-visible drop-shadow-md -rotate-90 md:rotate-0" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M100,20 C 70,-10 60,50 30,10 S 10,30 0,20" />
                    <path d="M12,14 L0,20 L12,26" />
                  </svg>
                </div>

                {/* Soft Skills */}
                <motion.div
                  initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                  whileHover={cardHover}
                  className={`${card} w-full md:w-[45%] p-8 group flex flex-col`}
                  data-hover
                >
                  <h3 className="font-serif text-2xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Soft Skills</h3>
                  <ul className="flex flex-wrap gap-3 mt-auto">
                    {["Critical Thinking","Problem Solving","Under Pressure","Fast Learner","Multitasking","Communication"].map((s) => (
                      <li key={s} className="text-[#6a6560] font-light text-sm border border-white/[0.06] bg-[#0c0c0c] px-4 py-2 rounded-[2px] hover:border-primary/30 hover:text-white/55 transition-all">
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </div>

              {/* Single / Languages */}
              <div className="flex justify-center relative mt-16 md:mt-0">
                {/* Vertical squiggly line pointing to Language card */}
                <div className="absolute left-1/2 -top-16 md:-top-20 -translate-x-1/2 h-16 md:h-20 text-primary/60 z-10">
                  <svg viewBox="0 0 40 100" className="w-12 md:w-10 h-full overflow-visible drop-shadow-md" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20,0 C 40,30 0,60 20,100" />
                    <path d="M14,88 L20,100 L26,88" />
                  </svg>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
                  whileHover={cardHover}
                  className={`${card} w-full md:w-[45%] p-8 group flex flex-col items-center justify-between text-center mt-4 md:mt-0`}
                  data-hover
                >
                  <h3 className="font-serif text-2xl text-white/75 mb-8 group-hover:text-primary transition-colors duration-300">Languages</h3>
                  <div className="flex justify-center gap-12 w-full mt-auto">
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
          </div>
        </section>

        {/* ── Experience ─────────────────────────────────────────────── */}
        <section id="experience" className="relative z-0 min-h-screen flex flex-col items-center overflow-hidden py-32 px-6">
          
          {/* Edge vignette */}
          <div className="absolute inset-0 pointer-events-none"
               style={{ zIndex: 1, background: "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.9) 100%)" }} />

          {/* Giant background text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none" style={{ zIndex: 0 }}>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium text-white/[0.04] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(4.5rem, 15vw, 22rem)", lineHeight: 0.86 }}
            >
              WORK &
            </motion.h2>
            <motion.h2 
              initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 2, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-medium italic text-white/[0.03] tracking-[-0.01em] text-center w-full"
              style={{ fontSize: "clamp(4.5rem, 15vw, 22rem)", lineHeight: 0.86 }}
            >
              PROJECTS
            </motion.h2>
          </div>

          <div className="container relative z-10 mx-auto max-w-6xl mt-10 md:mt-20">
            <div className="flex flex-col items-center mb-24">
               <motion.div variants={fadeUp()} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center">
                  <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary/60 mb-8" />
                  <h2 className="font-serif text-4xl md:text-5xl text-white/90">Experience.</h2>
               </motion.div>
            </div>

            <div className="w-full max-w-7xl mx-auto px-4">
              <div className="columns-1 md:columns-2 lg:columns-3 gap-10 w-full">
                {experience.map((exp, idx) => {
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                      className="break-inside-avoid mb-10 w-full"
                    >
                      {/* Masonry Block */}
                      <div className="p-8 relative group/card w-full border-t border-white/[0.04] transition-colors hover:bg-white/[0.01]">
                        {/* Hover Left Accent Bar */}
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover/card:bg-primary transition-colors duration-500" />

                        {/* Monospace Metadata Header */}
                        <div className="flex flex-col gap-3 mb-6 pb-6 border-b border-white/[0.04]">
                           <span className="text-[10px] tracking-[0.2em] uppercase text-white/20 font-mono">
                             [ LOG_{String(idx + 1).padStart(3, "0")} ]
                           </span>
                           <span className="text-[10px] tracking-[0.3em] uppercase text-primary font-light">
                             {exp.role}
                           </span>
                        </div>

                        <div className="relative z-10 flex flex-col gap-5">
                          <h3 className="text-2xl md:text-3xl font-serif text-white/80 group-hover:text-white transition-colors duration-300">
                            {exp.title}
                          </h3>
                          <p className="text-[#8a8580] font-light leading-relaxed text-sm md:text-base">
                            {exp.desc}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Education & Certifications ──────────────────────────────── */}
        <section id="education" className="py-32 px-6 relative border-t border-white/[0.04]">
          <div className="container mx-auto max-w-6xl">
            
            <div className="flex flex-col items-center mb-24">
               <motion.div variants={fadeUp()} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex flex-col items-center">
                  <div className="w-px h-16 bg-gradient-to-b from-transparent to-primary/60 mb-8" />
                  <h2 className="font-serif text-4xl md:text-5xl text-white/90">Academic & Credentials.</h2>
               </motion.div>
            </div>

            <motion.div
              initial="hidden" whileInView="show"
              viewport={{ once: true, margin: "-80px" }}
              variants={stagger}
              className="relative grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Sharp vertical divider for large screens */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-white/[0.04]" />

              {/* Education / Academic Protocol */}
              <div className="lg:pr-16 lg:pb-0 pb-20 border-b lg:border-b-0 border-white/[0.04]">
                <div className="mb-14">
                  <motion.h3 variants={maskReveal()} className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-mono">
                    [ ACADEMIC_PROTOCOL ]
                  </motion.h3>
                </div>
                <motion.div variants={fadeUp()} className="flex flex-col">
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
                    <div
                      key={idx}
                      className="group relative border-t border-white/[0.04] py-10 transition-colors hover:bg-white/[0.01]"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-primary transition-colors duration-500" />
                      
                      <div className="pl-6 md:pl-10">
                        <div className="flex items-center justify-between mb-4">
                          <span className={`text-[10px] tracking-[0.2em] font-mono uppercase ${edu.active ? 'text-primary' : 'text-white/20'}`}>
                            {edu.active ? "[ ACTIVE ]" : "[ ARCHIVED ]"}
                          </span>
                        </div>
                        <h3 className="font-serif text-2xl mb-2 text-white/70 group-hover:text-white transition-colors duration-300">{edu.degree}</h3>
                        <p className="text-white/20 text-[10px] uppercase tracking-[0.25em] mb-6">{edu.status}</p>
                        <p className="text-[#8a8580] font-light leading-relaxed text-sm">{edu.desc}</p>
                      </div>
                    </div>
                  ))}
                  <div className="border-t border-white/[0.04]" />
                </motion.div>
              </div>

              {/* Certifications / Verified Credentials */}
              <div className="lg:pl-16 pt-20 lg:pt-0">
                <div className="mb-14">
                  <motion.h3 variants={maskReveal(0.1)} className="text-[10px] tracking-[0.3em] uppercase text-white/30 font-mono">
                    [ VERIFIED_CREDENTIALS ]
                  </motion.h3>
                </div>
                <motion.div variants={fadeUp(0.1)} className="flex flex-col">
                  {certs.map((cert, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: idx * 0.08 }}
                      className="group relative border-t border-white/[0.04] py-8 transition-colors hover:bg-white/[0.01] flex flex-col sm:flex-row justify-between sm:items-center gap-6"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-transparent group-hover:bg-primary transition-colors duration-500" />
                      
                      <div className="pl-6 md:pl-10 flex-1">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                           <h3 className="font-serif text-xl text-white/80 group-hover:text-primary transition-colors duration-300">{cert.name}</h3>
                           {cert.date && (
                             <span className="text-[10px] uppercase tracking-widest text-white/16 font-mono whitespace-nowrap">
                               {cert.date}
                             </span>
                           )}
                        </div>
                        <p className="text-[#6a6560] font-light text-sm mt-3 group-hover:text-white/50 transition-colors">{cert.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                  <div className="border-t border-white/[0.04]" />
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
