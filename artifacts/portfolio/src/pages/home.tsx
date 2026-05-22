import { useEffect, useState, useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowDown, Mail, Phone, Github } from "lucide-react";
import profilePhoto from "@assets/Picsart_26-05-22_05-32-49-588_1779418111626.png";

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
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const onOver = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [data-hover]")) {
        setHovering(true);
      }
    };
    const onOut = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button, [data-hover]")) {
        setHovering(false);
      }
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
        className="fixed top-0 left-0 z-[9999] pointer-events-none rounded-full bg-primary"
        style={{ x: dotX, y: dotY, translateX: "-50%", translateY: "-50%" }}
        animate={{ width: hovering ? 10 : 6, height: hovering ? 10 : 6 }}
        transition={{ duration: 0.15 }}
      />
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none rounded-full border border-primary/50"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? 56 : 34,
          height: hovering ? 56 : 34,
          opacity: hovering ? 0.85 : 0.4,
          backgroundColor: hovering ? "rgba(143,18,18,0.1)" : "transparent",
        }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      />
    </>
  );
}

// ─── Animation Helpers ────────────────────────────────────────────────────────
const maskReveal = (delay = 0) => ({
  hidden: { y: "115%", opacity: 0 },
  show: {
    y: "0%",
    opacity: 1,
    transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1], delay },
  },
});

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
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

// ─── Glass Card Classes ───────────────────────────────────────────────────────
const glass =
  "backdrop-blur-xl bg-white/[0.026] border border-white/[0.07] rounded-2xl";
const glassHover =
  "hover:border-primary/22 hover:bg-white/[0.045] transition-all duration-500";

// ─── Home ─────────────────────────────────────────────────────────────────────
// Film grain SVG data URI — tiled for texture
const GRAIN_URL = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.78' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E")`;

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const heroSpotlightRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState("hero");

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const photoY = useTransform(heroProgress, [0, 1], ["0%", "-18%"]);
  const textY  = useTransform(heroProgress, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      // Global page spotlight (subtle crimson tinge for rest of page)
      if (spotlightRef.current) {
        spotlightRef.current.style.background = `radial-gradient(700px circle at ${e.clientX}px ${e.clientY}px, rgba(143,18,18,0.06), transparent 72%)`;
      }
      // Hero cinematic spotlight — uses coordinates relative to the hero section
      if (heroSpotlightRef.current) {
        const rect = heroSpotlightRef.current.getBoundingClientRect();
        const rx = e.clientX - rect.left;
        const ry = e.clientY - rect.top;
        heroSpotlightRef.current.style.background = `radial-gradient(520px circle at ${rx}px ${ry}px, rgba(230,210,190,0.16) 0%, rgba(180,55,25,0.07) 42%, transparent 68%)`;
      }
    };
    const onScroll = () => {
      const ids = ["hero", "about", "skills", "experience", "education", "contact"];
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
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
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
    { name: "CEH", desc: "Certified Ethical Hacker" },
    { name: "eJPT", desc: "eLearnSecurity Junior Penetration Tester" },
    { name: "Ethical Hacker", desc: "Cisco Networking Academy", date: "Verified Jul 09, 2025" },
    { name: "Intro to Cybersecurity", desc: "Cisco Networking Academy", date: "Verified Jul 06, 2025" },
  ];

  return (
    <div className="bg-background text-foreground min-h-screen overflow-x-hidden selection:bg-primary/25">
      <CustomCursor />

      {/* Cursor-following spotlight */}
      <div
        ref={spotlightRef}
        className="fixed inset-0 z-[1] pointer-events-none transition-none"
      />

      {/* Ambient gradient */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(143,18,18,0.05),transparent)]" />

      {/* ── Navigation ─────────────────────────────────────────────────── */}
      <nav className="fixed top-0 w-full z-50 px-6 md:px-12 py-5 flex justify-between items-center">
        <div className="absolute inset-0 backdrop-blur-lg bg-black/50 border-b border-white/[0.04]" />
        <a
          href="#hero"
          data-testid="link-logo"
          className="relative font-serif text-xl font-bold tracking-tight text-white/90 hover:text-primary transition-colors z-10"
        >
          AI.
        </a>
        <div className="relative hidden md:flex gap-8 text-sm font-medium tracking-wide z-10">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-testid={`link-nav-${link.id}`}
              className={`transition-colors duration-300 ${
                activeSection === link.id
                  ? "text-primary"
                  : "text-white/45 hover:text-white/85"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Hero — Editorial Spotlight ─────────────────────────────────── */}
      <section
        ref={heroRef}
        id="hero"
        className="relative h-screen bg-black overflow-hidden flex flex-col items-center justify-center"
      >
        {/* ① Film grain — 35mm texture */}
        <div
          className="absolute inset-0 z-[60] pointer-events-none"
          style={{
            backgroundImage: GRAIN_URL,
            backgroundRepeat: "repeat",
            backgroundSize: "300px 300px",
            opacity: 0.045,
            mixBlendMode: "screen",
          }}
        />

        {/* ② Edge vignette — always-on cinematic shadows */}
        <div className="absolute inset-0 z-[6] pointer-events-none bg-[radial-gradient(ellipse_78%_72%_at_50%_48%,transparent_35%,rgba(0,0,0,0.88)_100%)]" />

        {/* ③ Cinematic spotlight — mix-blend-mode: screen, mouse-tracked */}
        <div
          ref={heroSpotlightRef}
          className="absolute inset-0 z-[40] pointer-events-none"
          style={{ mixBlendMode: "screen" }}
        />

        {/* ④ Top metadata strip */}
        <motion.div
          className="absolute top-0 left-0 right-0 z-[50] px-8 md:px-14 flex justify-between items-center pt-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 1.4 }}
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-white/22 font-light">
            Portfolio · 2025
          </span>
          <span className="text-[9px] tracking-[0.3em] uppercase text-white/18 font-light">
            Baghdad · Iraq
          </span>
        </motion.div>

        {/* ⑤ Central editorial stage — text + portrait stacked */}
        <div className="relative z-[20] w-full flex flex-col items-center select-none">

          {/* The name block — both lines + portrait overlapping */}
          <div className="relative w-full">

            {/* "ABDULLAH" — behind portrait */}
            <motion.div
              style={{ y: textY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              className="relative z-10 w-full text-center"
            >
              <h1
                className="font-serif font-medium text-white/[0.11] leading-[0.86] tracking-[-0.01em]"
                style={{ fontSize: "clamp(4.5rem, 16.5vw, 20rem)" }}
              >
                ABDULLAH
              </h1>
            </motion.div>

            {/* Portrait — absolute center, z-20 (IN FRONT of text) */}
            <motion.div
              style={{ y: photoY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
              className="absolute inset-0 z-[20] flex items-center justify-center pointer-events-none"
            >
              <motion.img
                src={profilePhoto}
                alt="Abdullah Ibrahem"
                data-testid="img-profile"
                animate={{ y: [0, -13, 0], scale: [1, 1.014, 1] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="grayscale brightness-90"
                style={{
                  width: "clamp(180px, 23vw, 400px)",
                  height: "auto",
                  maskImage:
                    "linear-gradient(to bottom, black 42%, transparent 90%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 42%, transparent 90%)",
                  filter: "grayscale(100%) brightness(0.88)",
                }}
              />
            </motion.div>

            {/* "IBRAHEM" — behind portrait */}
            <motion.div
              style={{ y: textY }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="relative z-10 w-full text-center"
            >
              <h1
                className="font-serif font-medium italic text-white/[0.09] leading-[0.86] tracking-[-0.01em]"
                style={{ fontSize: "clamp(4.5rem, 16.5vw, 20rem)" }}
              >
                IBRAHEM
              </h1>
            </motion.div>
          </div>

          {/* Divider + role tagline */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-[25] flex flex-col items-center gap-4 mt-8"
          >
            <div className="w-12 h-px bg-primary/45" />
            <p className="text-[10px] tracking-[0.32em] uppercase text-white/32 font-light text-center">
              IT Professional &nbsp;·&nbsp; Cybersecurity Engineer
            </p>
          </motion.div>
        </div>

        {/* ⑥ Discover CTA */}
        <motion.a
          href="#about"
          data-testid="link-hero-discover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.6 }}
          className="absolute bottom-14 z-[50] flex flex-col items-center gap-3 text-white/22 hover:text-primary transition-colors duration-500"
        >
          <span className="text-[9px] tracking-[0.28em] uppercase">Explore</span>
          <motion.div
            animate={{ scaleY: [0, 1, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
            style={{ originY: 0 }}
            className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent"
          />
        </motion.a>
      </section>

      {/* ── About ──────────────────────────────────────────────────────── */}
      <section id="about" className="py-40 px-6 relative border-t border-white/[0.04]">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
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
                  <span className="italic text-white/35">Precision.</span>
                </motion.h2>
              </div>
              <motion.div
                variants={fadeUp(0.1)}
                className="space-y-5 text-xs tracking-[0.14em] uppercase text-white/30"
              >
                <p>
                  <span className="text-white/65 mr-4">Location</span>
                  Kfaat-Alsaydeya, Baghdad
                </p>
                <p>
                  <span className="text-white/65 mr-4">Born</span>
                  September 28, 2003
                </p>
              </motion.div>
            </div>

            <div className="md:col-span-7 flex flex-col justify-center">
              <motion.p
                variants={fadeUp()}
                className="text-xl md:text-2xl leading-relaxed text-white/72 font-light mb-8"
              >
                A dedicated IT professional with a deep passion for technology
                and problem-solving. Solid experience in software development
                and programming, quickly adapting to new environments.
              </motion.p>
              <motion.p
                variants={fadeUp(0.1)}
                className="text-lg text-white/42 leading-relaxed font-light"
              >
                As a cybersecurity engineering student, I have built a strong
                foundation in network analysis, digital forensics, and
                cryptographic systems. I approach every challenge with
                meticulous attention to detail and a commitment to secure,
                elegant solutions.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Skills ─────────────────────────────────────────────────────── */}
      <section
        id="skills"
        className="py-40 px-6 relative border-t border-white/[0.04] overflow-hidden"
      >
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="mb-20"
          >
            <div className="overflow-hidden">
              <motion.h2
                variants={maskReveal()}
                className="font-serif text-5xl md:text-7xl"
              >
                Expertise.
              </motion.h2>
            </div>
          </motion.div>

          {/* Asymmetric glass grid */}
          <div className="grid grid-cols-2 lg:grid-cols-12 gap-4">
            {/* Cybersecurity — large */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ boxShadow: "0 0 70px -10px rgba(143,18,18,0.18)" }}
              className={`${glass} ${glassHover} col-span-2 lg:col-span-5 p-8 group relative overflow-hidden`}
              data-hover
            >
              <div className="absolute -top-20 -right-16 w-52 h-52 rounded-full bg-primary/[0.05] blur-2xl group-hover:bg-primary/[0.1] transition-all duration-700" />
              <h3 className="font-serif text-2xl md:text-3xl text-white/85 mb-8 group-hover:text-primary transition-colors duration-300">
                Cybersecurity
              </h3>
              <ul className="grid grid-cols-2 gap-x-6 gap-y-4">
                {[
                  "Penetration Testing",
                  "Packet Analysis",
                  "Port Scanning",
                  "Encryption",
                  "Digital Forensics",
                  "Metadata Analysis",
                ].map((s) => (
                  <li
                    key={s}
                    className="text-white/48 font-light text-sm flex items-center gap-2.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/55 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Development — offset down */}
            <motion.div
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              whileHover={{ boxShadow: "0 0 70px -10px rgba(143,18,18,0.18)" }}
              className={`${glass} ${glassHover} col-span-2 lg:col-span-4 p-8 group relative overflow-hidden lg:mt-8`}
              data-hover
            >
              <div className="absolute -bottom-14 -left-14 w-44 h-44 rounded-full bg-primary/[0.04] blur-2xl group-hover:bg-primary/[0.09] transition-all duration-700" />
              <h3 className="font-serif text-2xl text-white/85 mb-8 group-hover:text-primary transition-colors duration-300">
                Development
              </h3>
              <ul className="space-y-4">
                {["C++", "Python", "JavaScript", "PHP", "HTML / CSS"].map((s) => (
                  <li
                    key={s}
                    className="text-white/48 font-light text-sm flex items-center gap-2.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/55 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Data & Systems */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              whileHover={{ boxShadow: "0 0 70px -10px rgba(143,18,18,0.18)" }}
              className={`${glass} ${glassHover} col-span-2 lg:col-span-3 p-8 group relative overflow-hidden`}
              data-hover
            >
              <h3 className="font-serif text-xl text-white/85 mb-8 group-hover:text-primary transition-colors duration-300">
                Data & Systems
              </h3>
              <ul className="space-y-4">
                {["MySQL", "SQLite", "Excel", "API Integration"].map((s) => (
                  <li
                    key={s}
                    className="text-white/48 font-light text-sm flex items-center gap-2.5"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary/55 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Soft Skills — wide pill */}
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              whileHover={{ boxShadow: "0 0 70px -10px rgba(143,18,18,0.18)" }}
              className={`${glass} ${glassHover} col-span-2 lg:col-span-7 p-8 group`}
              data-hover
            >
              <h3 className="font-serif text-2xl text-white/85 mb-8 group-hover:text-primary transition-colors duration-300">
                Soft Skills
              </h3>
              <ul className="flex flex-wrap gap-3">
                {[
                  "Critical Thinking",
                  "Problem Solving",
                  "Under Pressure",
                  "Fast Learner",
                  "Multitasking",
                  "Communication",
                ].map((s) => (
                  <li
                    key={s}
                    className="text-white/48 font-light text-sm border border-white/[0.07] px-4 py-2 rounded-full hover:border-primary/35 hover:text-white/65 transition-all"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
              whileHover={{ boxShadow: "0 0 70px -10px rgba(143,18,18,0.18)" }}
              className={`${glass} ${glassHover} col-span-2 lg:col-span-5 p-8 group flex items-center justify-between`}
              data-hover
            >
              <h3 className="font-serif text-2xl text-white/85 group-hover:text-primary transition-colors duration-300">
                Languages
              </h3>
              <div className="flex gap-8">
                {["Arabic", "English"].map((lang) => (
                  <div key={lang} className="flex flex-col items-center gap-2">
                    <span className="font-serif text-3xl text-white/22">{lang[0]}</span>
                    <span className="text-[10px] tracking-widest uppercase text-white/35">
                      {lang}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Experience ─────────────────────────────────────────────────── */}
      <section
        id="experience"
        className="py-40 px-6 relative border-t border-white/[0.04]"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
          >
            <div className="overflow-hidden mb-20">
              <motion.h2
                variants={maskReveal()}
                className="font-serif text-5xl md:text-7xl"
              >
                Work &<br />
                <span className="italic text-white/30">Projects.</span>
              </motion.h2>
            </div>

            <div className="space-y-5">
              {experience.map((exp, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.85,
                    ease: [0.16, 1, 0.3, 1],
                    delay: idx * 0.1,
                  }}
                  whileHover={{ boxShadow: "0 0 80px -15px rgba(143,18,18,0.22)" }}
                  className={`${glass} ${glassHover} p-8 md:p-10 grid grid-cols-1 md:grid-cols-4 gap-6 group`}
                  data-hover
                >
                  <div className="flex flex-col justify-between gap-4">
                    <span className="text-xs uppercase tracking-[0.22em] text-primary font-semibold">
                      {exp.role}
                    </span>
                    <span className="font-serif text-5xl text-white/10 leading-none hidden md:block">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="md:col-span-3">
                    <h3 className="text-2xl md:text-3xl font-serif mb-4 group-hover:text-white transition-colors duration-300">
                      {exp.title}
                    </h3>
                    <p className="text-white/48 font-light leading-relaxed">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Education & Certs ──────────────────────────────────────────── */}
      <section
        id="education"
        className="py-40 px-6 relative border-t border-white/[0.04]"
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            variants={stagger}
            className="grid grid-cols-1 lg:grid-cols-2 gap-20"
          >
            {/* Education */}
            <div>
              <div className="overflow-hidden mb-14">
                <motion.h2
                  variants={maskReveal()}
                  className="font-serif text-4xl md:text-5xl"
                >
                  Education.
                </motion.h2>
              </div>
              <motion.div variants={fadeUp()} className="space-y-5">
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
                    whileHover={{ boxShadow: "0 0 55px -14px rgba(143,18,18,0.2)" }}
                    className={`${glass} ${glassHover} p-8 relative`}
                    data-hover
                  >
                    {edu.active && (
                      <span className="absolute top-6 right-6 text-[9px] tracking-widest uppercase text-primary border border-primary/30 px-2.5 py-1 rounded-full">
                        Active
                      </span>
                    )}
                    <h3 className="font-serif text-2xl mb-2">{edu.degree}</h3>
                    <p className="text-white/35 text-xs uppercase tracking-widest mb-5">
                      {edu.status}
                    </p>
                    <p className="text-white/50 font-light leading-relaxed text-sm">
                      {edu.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Certifications */}
            <div>
              <div className="overflow-hidden mb-14">
                <motion.h2
                  variants={maskReveal(0.1)}
                  className="font-serif text-4xl md:text-5xl"
                >
                  Certifications.
                </motion.h2>
              </div>
              <motion.div variants={fadeUp(0.1)} className="space-y-4">
                {certs.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 22 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: idx * 0.08 }}
                    whileHover={{ boxShadow: "0 0 55px -14px rgba(143,18,18,0.2)" }}
                    className={`${glass} ${glassHover} p-6 flex items-start justify-between gap-4 group`}
                    data-hover
                  >
                    <div>
                      <h3 className="font-serif text-xl text-primary mb-1 group-hover:text-white transition-colors duration-300">
                        {cert.name}
                      </h3>
                      <p className="text-white/52 font-light text-sm">{cert.desc}</p>
                      {cert.date && (
                        <p className="text-white/22 text-[10px] mt-2.5 uppercase tracking-widest">
                          {cert.date}
                        </p>
                      )}
                    </div>
                    <div className="w-8 h-8 rounded-full border border-primary/20 flex-shrink-0 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/6 transition-all">
                      <div className="w-2 h-2 rounded-full bg-primary/45 group-hover:bg-primary transition-colors" />
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="py-40 md:py-56 px-6 relative border-t border-white/[0.04] flex flex-col items-center justify-center text-center"
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="container mx-auto max-w-4xl"
        >
          <div className="overflow-hidden mb-6">
            <motion.h2
              variants={maskReveal()}
              className="font-serif text-6xl md:text-8xl lg:text-[9rem] leading-[0.9]"
            >
              Let's<br />
              <span className="italic text-white/28">Connect.</span>
            </motion.h2>
          </div>

          <motion.p
            variants={fadeUp(0.1)}
            className="text-lg text-white/38 font-light max-w-xl mx-auto mb-20"
          >
            Open for opportunities, collaborations, and discussions around
            security architecture and innovative software solutions.
          </motion.p>

          <motion.div
            variants={fadeUp(0.18)}
            className="flex flex-col md:flex-row justify-center gap-4 mb-32"
          >
            {[
              {
                Icon: Mail,
                label: "hyper.business77@gmail.com",
                href: "mailto:hyper.business77@gmail.com",
                testId: "link-email",
              },
              {
                Icon: Phone,
                label: "07736 139 034",
                href: "tel:07736139034",
                testId: "link-phone",
              },
              {
                Icon: Github,
                label: "Dhype7",
                href: "https://github.com/Dhype7",
                testId: "link-github",
              },
            ].map(({ Icon, label, href, testId }) => (
              <motion.a
                key={href}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                data-testid={testId}
                whileHover={{ boxShadow: "0 0 55px -10px rgba(143,18,18,0.28)" }}
                className={`${glass} group flex items-center gap-4 px-7 py-5 hover:border-primary/28 transition-all duration-500`}
              >
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary/40 group-hover:bg-primary/6 transition-all">
                  <Icon
                    size={15}
                    className="text-white/55 group-hover:text-primary transition-colors"
                  />
                </div>
                <span className="text-sm text-white/45 group-hover:text-white/75 transition-colors">
                  {label}
                </span>
              </motion.a>
            ))}
          </motion.div>

          <motion.div
            variants={fadeUp(0.26)}
            className="flex flex-col md:flex-row justify-between items-center w-full pt-8 border-t border-white/[0.04] text-[10px] text-white/18 tracking-widest uppercase"
          >
            <p>© {new Date().getFullYear()} Abdullah Ibrahem</p>
            <p className="mt-4 md:mt-0">Based in Baghdad, Iraq</p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
