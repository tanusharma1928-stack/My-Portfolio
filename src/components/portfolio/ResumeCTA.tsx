import { motion } from "framer-motion";
import { FileDown } from "lucide-react";

export function ResumeCTA() {
  return (
    <section className="relative scroll-mt-24 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-strong relative overflow-hidden rounded-3xl p-10 text-center md:p-14"
        >
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute left-1/4 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/30 blur-3xl" />
            <div className="absolute right-1/4 top-1/2 h-64 w-64 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3B82F6]/30 blur-3xl" />
          </div>

          <div className="mx-auto mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_0_40px_rgba(139,92,246,0.6)]">
            <FileDown className="h-8 w-8" />
          </div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">
            Interested in learning more about my <span className="text-gradient">experience and skills</span>?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-white/65">
            Grab a copy of my resume — it's the fastest way to see my journey at a glance.
          </p>
          <a href="/tanus-resume.pdf" download className="btn-primary mt-8">
            <FileDown className="h-4 w-4" /> Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
