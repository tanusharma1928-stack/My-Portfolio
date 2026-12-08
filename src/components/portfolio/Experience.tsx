import { motion } from "framer-motion";
import { Trophy, Palette, Network, Code2 } from "lucide-react";

const items = [
  {
    Icon: Trophy,
    title: "Competitive Programming",
    org: "Codeforces, Hackerrank & Online Judges",
    points: [
      "Solved 100+ Codeforces problems",
      "Strong problem-solving skills",
      "Algorithmic thinking",
      "Data Structures & Algorithms",
      "Solve 55+ SQL Challenges on Hackerrank",
    ],
  },
  {
    Icon: Palette,
    title: "UI/UX Design Externship",
    org: "Design Externship Program",
    points: ["Wireframing", "Design Thinking", "User Research", "Prototyping"],
  },
  {
    Icon: Network,
    title: "CCNA Training",
    org: "Cisco Networking Academy",
    points: [
      "9 Month Cisco Networking Training",
      "Router & Switch Configuration",
      "IP Addressing",
      "Troubleshooting",
      "Network Security",
    ],
  },
 {
  Icon: Code2,
  title: "Web Development",
  org: "Personal & Academic Projects",
  points: [
    "Built responsive websites with HTML, CSS & JavaScript",
    "Styled modern UIs with Tailwind CSS & Bootstrap",
    "Developed this portfolio with React & TanStack Start",
    "Version control with Git & GitHub",
    "Deployed projects on Vercel",
  ],
},
];

export function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">Experience</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            My <span className="text-gradient">journey</span>
          </h2>
        </motion.div>

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-[#8B5CF6]/60 via-[#3B82F6]/60 to-transparent md:left-1/2" />

          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative mb-10 md:mb-14 md:w-1/2 ${i % 2 === 0 ? "md:pr-12" : "md:ml-auto md:pl-12"}`}
            >
              <span
                className={`absolute top-6 grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-[#0A0A0A] text-[#a78bfa] shadow-[0_0_25px_rgba(139,92,246,0.5)] ${
                  i % 2 === 0 ? "left-0 md:-right-6 md:left-auto" : "left-0 md:-left-6"
                }`}
              >
                <it.Icon className="h-5 w-5" />
              </span>

              <div className="glass ml-16 rounded-2xl p-6 md:ml-0">
                <h3 className="font-display text-xl font-bold text-white">{it.title}</h3>
                <p className="mt-1 text-sm text-[#a78bfa]">{it.org}</p>
                <ul className="mt-4 space-y-2 text-sm text-white/70">
                  {it.points.map((p) => (
                    <li key={p} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6]" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
