import { motion } from "framer-motion";
import { useState } from "react";
import {
  Award,
  BadgeCheck,
  Sparkles,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Link as LinkIcon,
  ChevronDown,
  Bot,
  ChartNetwork,
  Trophy,
} from "lucide-react";
import { SiPython } from "react-icons/si";

const certs = [
  {
    Icon: Award,
    title: "Introduction to Networks",
    org: "Cisco NETACAD",
    color: "from-[#8B5CF6] to-[#3B82F6]",
    link: "/certificates/CCNA-_Introduction_to_Networks.pdf",
  },
  {
    Icon: Award,
    title: "Switching, Routing and Wireless Essentials",
    org: "Cisco NETACAD",
    color: "from-[#8B5CF6] to-[#3B82F6]",
    link: "/certificates/CCNA-_Switching-_Routing-_and_Wireless_Essentials.pdf",
  },
  {
    Icon: Award,
    title: "Enterprise Networking, Security and Automation",
    org: "Cisco NETACAD",
    color: "from-[#8B5CF6] to-[#3B82F6]",
    link: "/certificates/CCNA-ENSA.pdf",
  },
  {
    Icon: SiPython,
    title: "Python Essential 1 & 2",
    org: "Cisco NETACAD",
    color: "from-[#a78bfa] to-[#8B5CF6]",
    links: [
      { label: "PE1 Certificate", href: "/certificates/Python_Essentials_1_certificate.pdf" },
      { label: "PE2 Certificate", href: "/certificates/Python_Essentials_2_certificate.pdf" },
    ],
  },
  {
    Icon: ShieldCheck,
    title: "Introduction to Cybersecurity & Industrial Cybersecurity Essentials",
    org: "Cisco NETACAD",
    color: "from-[#a78bfa] to-[#8B5CF6]",
    links: [
      {
        label: "Part 1 Certificate",
        href: "/certificates/Introduction_to_Cybersecurity_certificate.pdf",
      },
      {
        label: "Part 2 Certificate",
        href: "/certificates/Industrial_Cybersecurity_Essentials_certificate.pdf",
      },
    ],
  },
  {
    Icon: Bot,
    title: "Introduction to Modern AI",
    org: "Cisco NETACAD",
    color: "from-[#a78bfa] to-[#8B5CF6]",
    link: "/certificates/Introduction_to_Modern_AI_certificate.pdf",
  },
  {
    Icon: ChartNetwork,
    title: "Introduction to Data Science",
    org: "Cisco NETACAD",
    color: "from-[#a78bfa] to-[#8B5CF6]",
    link: "/certificates/Introduction_to_Data_Science_certificate.pdf",
  },
  {
    Icon: BadgeCheck,
    title: "Machine Learning & DBMS",
    org: "NPTEL",
    color: "from-[#3B82F6] to-[#a78bfa]",
    links: [
      { label: "ML", href: "/certificates/NPTEL_ML_CERTIFICATE.pdf" },
      {
        label: "DBMS",
        href: "/certificates/NPTEL_DBMS_Certificate.pdf",
      },
    ],
  },
  {
    Icon: Cloud,
    title: "AWS Academy Graduate - Cloud Foundations & Cloud Architecting",
    org: "Amazon Web Services",
    color: "from-[#8B5CF6] to-[#60a5fa]",
    links: [
      { label: "Cloud Foundations", href: "/certificates/Cloud_Foundations.pdf" },
      {
        label: "Clous Architecting",
        href: "/certificates/Cloud_Architecting.pdf",
      },
    ],
  },
  {
    Icon: BrainCircuit,
    title: "Generative AI",
    org: "Nasscom",
    color: "from-[#8B5CF6] to-[#60a5fa]",
    link: "/certificates/GEN_AI_Nasscom.png",
  },
   {
    Icon: Sparkles,
    title: "UI/UX Design Externship",
    org: "Externship Program",
    color: "from-[#a78bfa] to-[#8B5CF6]",
    link: "/certificates/Externship_Certificate.jpeg",
  },
  {
    Icon: Award,
    title: "Thinkathon",
    org: "Medicaps University",
    color: "from-[#8B5CF6] to-[#60a5fa]",
    link: "/certificates/Thinkathon.pdf",
  },
  {
    Icon: Trophy,
    title: "Hostel Premier League",
    org: "Medicaps University",
    color: "from-[#8B5CF6] to-[#60a5fa]",
    link: "/certificates/HPL Medicaps Certificate.jpeg",
  },
];

export function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? certs : certs.slice(0, 6);
  return (
    <section id="certifications" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">
            Certifications
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Verified <span className="text-gradient">credentials</span>
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3 select-none">
          {visible.map((c, i) => (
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
              <div
                className={`mx-auto mb-5 grid h-20 w-20 place-items-center rounded-2xl bg-gradient-to-br ${c.color} text-white shadow-[0_0_40px_rgba(139,92,246,0.4)] transition-transform group-hover:scale-110`}
              >
                <c.Icon className="h-9 w-9" />
              </div>
              <h3 className="font-display text-xl font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-white/60">{c.org}</p>
              {/* <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#a78bfa]">
                {c.link ? (
                  <>
                    <LinkIcon className="h-3.5 w-3.5" /> View Certificate
                  </>
                ) : (
                  <>
                    <BadgeCheck className="h-3.5 w-3.5" /> Verified
                  </>
                )}
              </div> */}
              <div className="mt-auto flex flex-wrap justify-center gap-2 pt-5">
                {(c.links ?? (c.link ? [{ label: "View Certificate", href: c.link }] : [])).map(
                  (l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[#a78bfa] transition-colors hover:border-[#a78bfa]/60 hover:bg-white/10 hover:text-white"
                    >
                      <LinkIcon className="h-3.5 w-3.5" /> {l.label}
                    </a>
                  ),
                )}
              </div>
            </motion.div>
          ))}
        </div>
        {certs.length > 5 && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setShowAll((v) => !v)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/80 transition-colors hover:border-[#8B5CF6]/60 hover:text-white"
            >
              {showAll ? "Show less" : `Show all certifications`}
              <ChevronDown
                className={`h-4 w-4 transition-transform ${showAll ? "rotate-180" : ""}`}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
