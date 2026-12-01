import { motion } from "framer-motion";
import type { CSSProperties } from "react";

const groups = [
  {
    title: "Programming Languages",
    color: "#8B5CF6",
    skills: ["C++", "Python", "JavaScript"],
  },
  {
    title: "Frontend Development",
    color: "#60a5fa",
    skills: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend Development",
    color: "#38bdf8",
    skills: ["Node.js", "Express.js"],
  },
  {
    title: "Database",
    color: "#8E77D5",
    skills: ["MySQL", "DBMS"],
  },
  {
    title: "Cloud",
    color: "#804FC6",
    skills: ["AWS Cloud Foundations"],
  },
  {
    title: "Networking",
    color: "#a78bfa",
    skills: ["CCNA", "Routing & Switching", "LAN/WAN", "Network Security"],
  },
  {
    title: "Tools & Technologies",
    color: "#3B82F6",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "IntelliJ IDEA",
      "Cisco Packet Tracer",
      "Wireshark",
    ],
  },
  {
    title: "Core Concepts",
    color: "#c084fc",
    skills: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (OOP)",
      "Computer Networks",
      "Problem Solving",
    ],
  },
];

export function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">
            Skills
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            My <span className="text-gradient">tech stack</span>
          </h2>
        </motion.div>

        {/* Masonry layout: cards flow into columns and keep their natural height */}
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {groups.map((g, idx) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              style={{ "--c": g.color } as CSSProperties}
              className="glass group relative mb-6 break-inside-avoid overflow-hidden rounded-2xl p-6 transition-all hover:border-[var(--c)]/40"
            >
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-15 blur-3xl transition-opacity group-hover:opacity-35"
                style={{ background: g.color }}
              />
              <h3
                className="relative mb-5 font-display text-lg font-semibold"
                style={{ color: g.color }}
              >
                {g.title}
              </h3>

              <ul className="relative flex flex-wrap gap-2.5">
                {g.skills.map((name) => (
                  <li
                    key={name}
                    className="rounded-lg border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-white/85 transition-colors duration-300 hover:border-[var(--c)] hover:text-white"
                  >
                    {name}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
