import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Mail, Phone, Github, ExternalLink } from "lucide-react";
import profilePhoto from "@assets/Picsart_26-05-22_05-32-49-588_1779418111626.png";

export default function Home() {
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "experience", "education", "contact"];
      const scrollPos = window.scrollY + window.innerHeight / 2;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(section);
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Experience", id: "experience" },
    { name: "Education", id: "education" },
    { name: "Contact", id: "contact" },
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemFadeUp = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="bg-background text-foreground min-h-screen selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 mix-blend-difference px-6 py-6 md:px-12 flex justify-between items-center pointer-events-none">
        <a href="#hero" className="font-serif text-xl font-bold tracking-tight pointer-events-auto">AI.</a>
        <div className="hidden md:flex gap-8 text-sm font-medium tracking-wide pointer-events-auto">
          {navLinks.map((link) => (
            <a 
              key={link.id} 
              href={`#${link.id}`}
              className={`hover:text-primary transition-colors ${activeSection === link.id ? "text-primary" : "text-white/70"}`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/20 via-background to-background" />
        
        <div className="container mx-auto max-w-7xl relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="flex flex-col items-start"
          >
            <motion.p variants={itemFadeUp} className="text-primary tracking-[0.2em] text-sm uppercase font-semibold mb-6">
              Portfolio
            </motion.p>
            <motion.h1 variants={itemFadeUp} className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[0.9] font-medium tracking-tight mb-8">
              Abdullah<br/>
              <span className="text-white/40 italic">Ibrahem</span>
            </motion.h1>
            <motion.div variants={itemFadeUp} className="w-24 h-[1px] bg-primary/50 mb-8" />
            <motion.p variants={itemFadeUp} className="text-lg md:text-xl text-white/70 max-w-md font-light leading-relaxed mb-12">
              IT Professional & Cybersecurity Engineer specializing in robust architectures and digital forensics.
            </motion.p>
            <motion.a 
              variants={itemFadeUp}
              href="#about" 
              className="inline-flex items-center gap-3 text-sm tracking-widest uppercase hover:text-primary transition-colors border-b border-transparent hover:border-primary pb-1"
            >
              Discover <ArrowDown size={16} className="animate-bounce" />
            </motion.a>
          </motion.div>

          <motion.div 
            style={{ y: yBg, opacity: opacityHero }}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[400px] aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[2rem]">
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
              <img 
                src={profilePhoto} 
                alt="Abdullah Ibrahem" 
                className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute top-10 -left-10 w-32 h-32 border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 border border-white/5 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 md:py-48 px-6 relative bg-background border-t border-white/5">
        <div className="container mx-auto max-w-5xl">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24"
          >
            <div className="md:col-span-5 flex flex-col justify-between">
              <motion.h2 variants={itemFadeUp} className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8">
                Quiet <span className="italic text-white/50">Precision.</span>
              </motion.h2>
              <motion.div variants={itemFadeUp} className="space-y-4 text-sm tracking-wider uppercase text-white/40">
                <p><strong className="text-white/80">Location:</strong> Kfaat-Alsaydeya, Baghdad</p>
                <p><strong className="text-white/80">Born:</strong> 2003/09/28</p>
              </motion.div>
            </div>
            
            <div className="md:col-span-7">
              <motion.p variants={itemFadeUp} className="text-xl md:text-2xl leading-relaxed text-white/80 font-light mb-8">
                A dedicated IT professional with a deep passion for technology and problem-solving. Solid experience in software development and programming, quickly adapting to new environments. 
              </motion.p>
              <motion.p variants={itemFadeUp} className="text-lg text-white/50 leading-relaxed font-light">
                As a cybersecurity engineering student, I have built a strong foundation in network analysis, digital forensics, and cryptographic systems. I approach every challenge with meticulous attention to detail and a commitment to secure, elegant solutions.
              </motion.p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 bg-[#030303] relative border-t border-white/5 overflow-hidden">
        <div className="container mx-auto max-w-7xl">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="mb-20"
          >
            <motion.h2 variants={itemFadeUp} className="font-serif text-4xl md:text-6xl mb-6">Expertise.</motion.h2>
            <motion.div variants={itemFadeUp} className="w-12 h-1 bg-primary/50" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              {
                title: "Cybersecurity",
                skills: ["Penetration Testing", "Packet Analysis", "Port Scanning", "Encryption", "Digital Forensics", "Metadata Analysis"]
              },
              {
                title: "Development",
                skills: ["C++", "Python", "JavaScript", "PHP", "HTML/CSS"]
              },
              {
                title: "Data & Systems",
                skills: ["MySQL", "SQLite", "Excel", "Data Management", "API Integration"]
              },
              {
                title: "Soft Skills",
                skills: ["Critical Thinking", "Problem Solving", "Under Pressure", "Fast Learner", "Multitasking"]
              }
            ].map((category, idx) => (
              <motion.div 
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.6 }}
                className="group"
              >
                <h3 className="text-xl font-serif text-white/90 mb-6 group-hover:text-primary transition-colors">{category.title}</h3>
                <ul className="space-y-4">
                  {category.skills.map((skill) => (
                    <li key={skill} className="text-white/50 font-light flex items-center gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary/30 group-hover:bg-primary transition-colors" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience & Projects */}
      <section id="experience" className="py-32 md:py-48 px-6 bg-background relative border-t border-white/5">
        <div className="container mx-auto max-w-5xl">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 variants={itemFadeUp} className="font-serif text-4xl md:text-6xl mb-6">Work & <span className="italic text-white/50">Projects.</span></motion.h2>
            <motion.div variants={itemFadeUp} className="w-12 h-1 bg-primary/50 mb-20" />

            <div className="space-y-24">
              {[
                {
                  title: "Security & Educational Tools",
                  role: "Developer",
                  desc: "Built diverse applications ranging from simple automation scripts to security-focused tools and educational projects, demonstrating versatility across different domains."
                },
                {
                  title: "Python Automation Ecosystem",
                  role: "Bot Developer",
                  desc: "Developed Telegram bots using Python to handle sending reminders, collecting user input, managing data, and securely integrating APIs for streamlined workflows."
                },
                {
                  title: "Cybersecurity & Marketing",
                  role: "Consultant / Engineer",
                  desc: "Worked on various interdisciplinary projects bridging the gap between deep technical cybersecurity requirements and marketing objectives."
                }
              ].map((exp, idx) => (
                <motion.div 
                  key={idx}
                  variants={itemFadeUp}
                  className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-12 group"
                >
                  <div className="col-span-1 border-t border-white/10 pt-4 group-hover:border-primary/50 transition-colors">
                    <span className="text-sm uppercase tracking-widest text-primary font-medium">{exp.role}</span>
                  </div>
                  <div className="col-span-3">
                    <h3 className="text-2xl md:text-3xl font-serif mb-4 group-hover:text-primary transition-colors">{exp.title}</h3>
                    <p className="text-lg text-white/60 font-light leading-relaxed">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education & Certs */}
      <section id="education" className="py-32 px-6 bg-[#030303] relative border-t border-white/5">
        <div className="container mx-auto max-w-5xl">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-2 gap-20"
          >
            <div>
              <motion.h2 variants={itemFadeUp} className="font-serif text-4xl mb-12">Education.</motion.h2>
              <motion.div variants={itemFadeUp} className="space-y-12">
                <div className="relative pl-8 border-l border-white/10">
                  <div className="absolute w-3 h-3 bg-primary rounded-full -left-[6.5px] top-2" />
                  <h3 className="text-2xl font-serif mb-2">Cybersecurity Engineering</h3>
                  <p className="text-white/50 font-light">Current Study</p>
                  <p className="mt-4 text-white/70 font-light leading-relaxed">Focusing on advanced network security, cryptography, and digital forensics to build robust defense mechanisms.</p>
                </div>
                <div className="relative pl-8 border-l border-white/10">
                  <div className="absolute w-3 h-3 bg-white/20 rounded-full -left-[6.5px] top-2" />
                  <h3 className="text-2xl font-serif mb-2">Computer Engineering</h3>
                  <p className="text-white/50 font-light">Two Years Foundation</p>
                  <p className="mt-4 text-white/70 font-light leading-relaxed">Built core understanding of hardware architectures, low-level programming, and systems design.</p>
                </div>
              </motion.div>
            </div>

            <div>
              <motion.h2 variants={itemFadeUp} className="font-serif text-4xl mb-12">Certifications.</motion.h2>
              <motion.div variants={itemFadeUp} className="space-y-6">
                {[
                  { name: "CEH", desc: "Certified Ethical Hacker" },
                  { name: "eJPT", desc: "eLearnSecurity Junior Penetration Tester" },
                  { name: "Ethical Hacker", desc: "Cisco Networking Academy", date: "Verified Jul 09, 2025" },
                  { name: "Intro to Cybersecurity", desc: "Cisco Networking Academy", date: "Verified Jul 06, 2025" },
                ].map((cert, idx) => (
                  <div key={idx} className="p-6 bg-white/[0.02] border border-white/5 hover:border-primary/30 transition-all hover:bg-white/[0.04]">
                    <h3 className="text-xl font-serif text-primary mb-1">{cert.name}</h3>
                    <p className="text-white/70 font-light text-sm">{cert.desc}</p>
                    {cert.date && <p className="text-white/40 text-xs mt-3 uppercase tracking-wider">{cert.date}</p>}
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer / Contact */}
      <section id="contact" className="py-32 md:py-48 px-6 bg-background relative border-t border-white/5 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="container mx-auto max-w-4xl"
        >
          <motion.h2 variants={itemFadeUp} className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8">Let's Connect.</motion.h2>
          <motion.p variants={itemFadeUp} className="text-xl text-white/50 font-light max-w-2xl mx-auto mb-16">
            Open for opportunities, collaborations, and discussions around security architecture and innovative software solutions.
          </motion.p>
          
          <motion.div variants={itemFadeUp} className="flex flex-col md:flex-row justify-center gap-8 md:gap-16 mb-32">
            <a href="mailto:hyper.business77@gmail.com" className="group flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
                <Mail className="text-white/70 group-hover:text-primary transition-colors" />
              </div>
              <span className="text-sm tracking-wider uppercase text-white/60 group-hover:text-primary transition-colors">hyper.business77@gmail.com</span>
            </a>
            
            <a href="tel:07736139034" className="group flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
                <Phone className="text-white/70 group-hover:text-primary transition-colors" />
              </div>
              <span className="text-sm tracking-wider uppercase text-white/60 group-hover:text-primary transition-colors">07736 139 034</span>
            </a>

            <a href="https://github.com/Dhype7" target="_blank" rel="noreferrer" className="group flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary group-hover:bg-primary/5 transition-all">
                <Github className="text-white/70 group-hover:text-primary transition-colors" />
              </div>
              <span className="text-sm tracking-wider uppercase text-white/60 group-hover:text-primary transition-colors">Dhype7</span>
            </a>
          </motion.div>

          <motion.div variants={itemFadeUp} className="flex flex-col md:flex-row justify-between items-center w-full pt-8 border-t border-white/5 text-xs text-white/30 tracking-widest uppercase">
            <p>© {new Date().getFullYear()} Abdullah Ibrahem</p>
            <p className="mt-4 md:mt-0">Based in Baghdad</p>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}
