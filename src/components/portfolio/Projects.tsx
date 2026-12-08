import { motion } from "framer-motion";
import {Github, Bot, ShieldAlert, Network } from "lucide-react";

const projects = [
  {
    Icon: Bot,
    title: "AI Agent",
    desc: "An AI-powered agent that understands user queries and autonomously executes tools using Gemini Function Calling.",
    features: ["Function Calling", "Real-Time APIs", "Mathematical Operations", "Conversational Memory"],
    tech: ["JavaScript", "Gemini API"],
    accent: "from-[#8B5CF6] to-[#3B82F6]",
    githubLink:""
  },
  {
    Icon: ShieldAlert,
    title: "Cyberbullying Detection System",
    desc: "Machine Learning based system for detecting harmful and abusive online text content.",
    features: ["Text Classification", "NLP Processing", "Harmful Content Detection"],
    tech: ["Python", "Machine Learning"],
    accent: "from-[#3B82F6] to-[#a78bfa]",
    githubLink:"/"
  },
    {
    Icon: Network,
    title: "Intranet Network Infrastructure",
    desc: "Simulated enterprise network in Cisco Packet Tracer with VLAN segmentation, inter-VLAN routing, access control and secure device management.",
    features: ["VLANs & Router-on-a-Stick", "DHCP, DNS & HTTP Services", "ACL, SSH & Port Security"],
    tech: ["Cisco Packet Tracer", "Networking"],
    accent: "from-[#8B5CF6] to-[#3B82F6]",
    githubLink: "https://github.com/tanusharma1928-stack/Intranet-Network-Infrastructure"
  },
];

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">Projects</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Featured <span className="text-gradient">work</span>
          </h2>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ y: -8 }}
              className="glass-strong group relative overflow-hidden rounded-3xl p-7"
            >
              <div className={`absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gradient-to-br ${p.accent} opacity-20 blur-3xl transition-opacity group-hover:opacity-40`} />

              <div className={`mb-5 inline-grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${p.accent} text-white shadow-[0_0_30px_rgba(139,92,246,0.4)]`}>
                <p.Icon className="h-7 w-7" />
              </div>

              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{p.desc}</p>

              <div className="mt-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">Features</p>
                <div className="flex flex-wrap gap-2">
                  {p.features.map((f) => (
                    <span key={f} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a78bfa]">Tech</p>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-gradient-to-r from-[#8B5CF6]/20 to-[#3B82F6]/20 px-2.5 py-1 text-xs font-medium text-white">
                      {t}
                    </span>
                  ))}
                </div>

                  <div className="mt-6 flex gap-3">
                <a href={p.githubLink} className="btn-ghost text-xs">
                  <Github className="h-4 w-4" /> GitHub
                </a>
              
              </div>
              </div>

            
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
