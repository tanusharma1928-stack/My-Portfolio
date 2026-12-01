import { motion } from "framer-motion";
import { Download, Mail, Code2, Network, Database, Cpu, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";
import { ParticleBackground } from "./ParticleBackground";
import avatar from "@/assets/tanu-avatar.png";

const roles = [
  "Computer Science Engineering Student",
  "Web Developer",
  "Networking Enthusiast",
  "Problem Solver",
];

function Typewriter() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = roles[i];
    const t = setTimeout(
      () => {
        if (!del) {
          setText(current.slice(0, text.length + 1));
          if (text.length + 1 === current.length) setTimeout(() => setDel(true), 1400);
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length - 1 === 0) {
            setDel(false);
            setI((i + 1) % roles.length);
          }
        }
      },
      del ? 35 : 70,
    );
    return () => clearTimeout(t);
  }, [text, del, i]);

  return (
    <span className="border-r-2 border-[#8B5CF6] pr-1" style={{ animation: "blink-caret 1s infinite" }}>
      {text}
    </span>
  );
}

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-screen items-center overflow-hidden pt-24">
      <ParticleBackground />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/3 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/30 blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/3 h-96 w-96 translate-x-1/2 translate-y-1/2 rounded-full bg-[#3B82F6]/30 blur-[120px]" />
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.2fr_1fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10"
        >
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-white/80"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
            Available for opportunities
          </motion.div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight md:text-6xl lg:text-7xl">
            Hi, I'm <span className="text-gradient">Tanu Sharma</span>
          </h1>

          <p className="mt-5 text-lg text-white/70 md:text-xl">
            <Typewriter />
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/60 md:text-lg">
            Passionate about building modern web experiences, solving complex problems through algorithms,
            and exploring networking technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/tanus-resume.pdf" download className="btn-primary">
              <Download className="h-4 w-4" /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail className="h-4 w-4" /> Hire Me
            </a>
          </div>

          <div className="mt-10 flex gap-6 text-xs text-white/40">
            <div><span className="text-2xl font-bold text-white">100+</span><br/>DSA Problems</div>
            <div><span className="text-2xl font-bold text-white">10+</span><br/>Certifications</div>
            <div><span className="text-2xl font-bold text-white">2</span><br/>Major Projects</div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-md"
        >
          <div className="absolute inset-0 animate-pulse-glow rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] blur-2xl opacity-40" />
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white/15 p-2 glass-strong">
            <div className="relative h-full w-full overflow-hidden rounded-full">
              <img
                src={avatar}
                alt="Tanu Sharma portrait"
                className="h-full w-full object-cover"
                width={768}
                height={768}
              />
            </div>
          </div>

          {[
            { Icon: Code2, pos: "-top-4 left-8", delay: 0 },
            { Icon: Network, pos: "top-12 -right-6", delay: 0.4 },
            { Icon: Database, pos: "bottom-12 -left-6", delay: 0.8 },
            { Icon: Cpu, pos: "-bottom-4 right-12", delay: 1.2 },
          ].map(({ Icon, pos, delay }, idx) => (
            <motion.div
              key={idx}
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay }}
              className={`absolute ${pos} grid h-14 w-14 place-items-center rounded-2xl glass-strong text-[#a78bfa] shadow-[0_0_30px_rgba(139,92,246,0.4)]`}
            >
              <Icon className="h-6 w-6" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
