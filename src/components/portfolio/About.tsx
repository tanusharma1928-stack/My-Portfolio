import { motion } from "framer-motion";
import { GraduationCap, Code2, Trophy, Network, Brain, Award, BookOpen, Rocket } from "lucide-react";

const bullets = [
  { Icon: GraduationCap, text: "B.Tech CSE Student" },
  { Icon: Code2, text: "Strong interest in Web Development" },
  { Icon: Trophy, text: "Competitive Programming Enthusiast" },
  { Icon: Network, text: "Networking & CCNA Knowledge" },
  { Icon: Brain, text: "AI & Machine Learning Enthusiast" },
];

const stats = [
  { Icon: Code2, value: "100+", label: "DSA Problems Solved", color: "from-[#8B5CF6] to-[#a78bfa]" },
  { Icon: Network, value: "9", label: "Months CCNA Training", color: "from-[#3B82F6] to-[#60a5fa]" },
  { Icon: Award, value: "10+", label: "Certifications", color: "from-[#a78bfa] to-[#8B5CF6]" },
  { Icon: Rocket, value: "2", label: "Major Projects", color: "from-[#60a5fa] to-[#3B82F6]" },
];

const reveal = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={reveal}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">About</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Get to know <span className="text-gradient">me</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
            transition={{ duration: 0.6 }}
            className="glass-strong relative overflow-hidden rounded-3xl p-8 md:p-10"
          >
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#8B5CF6]/20 blur-3xl" />
            <BookOpen className="mb-4 h-10 w-10 text-[#8B5CF6]" />
            <h3 className="font-display text-2xl font-bold md:text-3xl">Curious. Driven. Always building.</h3>
            <p className="mt-4 text-white/70 leading-relaxed">
              I'm a Computer Science Engineering student passionate about crafting elegant web
              experiences, solving algorithmic challenges, and diving deep into networking. I love
              translating ideas into clean, performant code and learning something new every day.
            </p>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {bullets.map(({ Icon, text }) => (
                <li
                  key={text}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3 transition-colors hover:border-[#8B5CF6]/40 hover:bg-[#8B5CF6]/5"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#8B5CF6]/30 to-[#3B82F6]/30 text-[#a78bfa]">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="text-sm text-white/85">{text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="glass relative overflow-hidden rounded-2xl p-6"
              >
                <div className={`mb-3 inline-grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${s.color} text-white shadow-lg`}>
                  <s.Icon className="h-5 w-5" />
                </div>
                <div className="font-display text-3xl font-bold text-white md:text-4xl">{s.value}</div>
                <p className="mt-1 text-xs text-white/60">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
