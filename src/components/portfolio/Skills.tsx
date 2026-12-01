import { motion } from "framer-motion";
import { Code, Globe, Database, Wrench, Network } from "lucide-react";

const groups = [
  {
    Icon: Code,
    title: "Programming",
    color: "#8B5CF6",
    skills: [
      { name: "C++", level: 88 },
      { name: "Python", level: 82 },
      { name: "JavaScript", level: 85 },
    ],
  },
  {
    Icon: Globe,
    title: "Web Development",
    color: "#3B82F6",
    skills: [
      { name: "HTML5", level: 95 },
      { name: "CSS3", level: 90 },
      { name: "Tailwind CSS", level: 88 },
      { name: "Bootstrap", level: 82 },
    ],
  },
  {
    Icon: Database,
    title: "Database",
    color: "#a78bfa",
    skills: [{ name: "MySQL", level: 80 }],
  },
  {
    Icon: Wrench,
    title: "Tools",
    color: "#60a5fa",
    skills: [
      { name: "Git", level: 85 },
      { name: "GitHub", level: 88 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 78 },
      { name: "IntelliJ IDEA", level: 75 },
    ],
  },
  {
    Icon: Network,
    title: "Networking",
    color: "#8B5CF6",
    skills: [
      { name: "CCNA", level: 85 },
      { name: "Routing & Switching", level: 82 },
      { name: "LAN/WAN", level: 80 },
      { name: "Network Security", level: 78 },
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
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">Skills</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            My <span className="text-gradient">tech stack</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, idx) => (
            <motion.div
              key={g.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass group relative overflow-hidden rounded-2xl p-6 transition-all hover:border-[#8B5CF6]/40"
            >
              <div
                className="absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-40"
                style={{ background: g.color }}
              />
              <div className="mb-5 flex items-center gap-3">
                <span
                  className="grid h-11 w-11 place-items-center rounded-xl text-white"
                  style={{ background: `linear-gradient(135deg, ${g.color}, ${g.color}99)`, boxShadow: `0 0 20px ${g.color}66` }}
                >
                  <g.Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-xl font-bold">{g.title}</h3>
              </div>

              <ul className="space-y-3">
                {g.skills.map((s) => (
                  <li key={s.name}>
                    <div className="mb-1 flex justify-between text-xs text-white/70">
                      <span>{s.name}</span>
                      <span>{s.level}%</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: `linear-gradient(90deg, ${g.color}, #fff8)` }}
                      />
                    </div>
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
