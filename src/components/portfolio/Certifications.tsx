import { motion } from "framer-motion";
import { Award, BadgeCheck, Sparkles, Cloud, ShieldCheck} from "lucide-react";
import { SiPython } from "react-icons/si";

const certs = [
  { Icon: Award, title: "CCNA", org: "Cisco NETACAD", color: "from-[#8B5CF6] to-[#3B82F6]" },
   { Icon: SiPython, title:"Python Essential 1 & 2", org:"Cisco NETACAD", color: "from-[#a78bfa] to-[#8B5CF6]" },
    { Icon: ShieldCheck, title:"Introduction to Cybersecurity & Industrial Cybersecurity Essentials", org:"Cisco NETACAD", color: "from-[#a78bfa] to-[#8B5CF6]" },
  { Icon: BadgeCheck, title: "Machine Learning & DBMS", org: "NPTEL", color: "from-[#3B82F6] to-[#a78bfa]" },
  { Icon: Sparkles, title: "UI/UX Design Externship", org: "Externship Program", color: "from-[#a78bfa] to-[#8B5CF6]" },
  { Icon: Cloud, title: "AWS Academy Graduate - Cloud Foundations & Cloud Architecting", org: "Amazon Web Services", color: "from-[#8B5CF6] to-[#60a5fa]" },
 
];

export function Certifications() {
  return (
    <section id="certifications" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">Certifications</p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Verified <span className="text-gradient">credentials</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {certs.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, rotate: -0.5 }}
              className="glass group relative overflow-hidden rounded-3xl p-7 text-center"
            >
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${c.color}`} />
              <div className={`mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br ${c.color} text-white shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-transform group-hover:scale-110`}>
                <c.Icon className="h-9 w-9" />
              </div>
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-white/60">{c.org}</p>
              <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#a78bfa]">
                <BadgeCheck className="h-3.5 w-3.5" /> Verified
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
