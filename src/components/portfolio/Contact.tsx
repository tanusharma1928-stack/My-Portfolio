import { motion, AnimatePresence } from "framer-motion";
import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Mail, MapPin, Github, Linkedin } from "lucide-react";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const { name, email, company, subject, message } = form;
    setSent(true);
    setTimeout(() => {
      window.location.href = `mailto:tanusharma1928@gmail.com?subject=${encodeURIComponent(
        subject || `Hiring Opportunity from ${name}`,
      )}&body=${encodeURIComponent(`Name: ${name}\r\nEmail: ${email}\r\nCompany: ${company}\r\n\r\n${message}`)}`;
      setTimeout(() => setSent(false), 1500);
    }, 1400);
  };

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section id="contact" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a78bfa]">
            Contact
          </p>
          <h2 className="font-display text-4xl font-bold md:text-5xl">
            Let's <span className="text-gradient">build something</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-white/60">
            Have a role, project, or just want to say hi? Drop me a message.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
          <motion.aside
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-strong flex flex-col justify-between rounded-3xl p-8"
          >
            <div>
              <h3 className="font-display text-2xl font-bold">Get in touch</h3>
              <p className="mt-3 text-sm text-white/65">
                Open to internships, freelance, and collaboration opportunities.
              </p>

              <ul className="mt-8 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href="mailto:tanusharma1928@gmail.com"
                    className="text-white/85 hover:text-white"
                  >
                    tanusharma1928@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#a78bfa] text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-white/85">India</span>
                </li>
              </ul>
            </div>

            <div className="mt-10 flex gap-3">
              <a
                href="https://github.com/tanusharma1928-stack"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-all hover:border-[#8B5CF6]/50 hover:text-[#a78bfa]"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/tanu-sharma-2b362b3a1"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-all hover:border-[#3B82F6]/50 hover:text-[#60a5fa]"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:tanusharma1928@gmail.com"
                className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-white/80 transition-all hover:border-[#a78bfa]/50 hover:text-[#a78bfa]"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </motion.aside>

          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="glass-strong relative overflow-hidden rounded-3xl p-8"
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Name" value={form.name} onChange={set("name")} required />
              <Field
                label="Email"
                type="email"
                value={form.email}
                onChange={set("email")}
                required
              />
              <Field label="Company" value={form.company} onChange={set("company")} />
              <Field label="Subject" value={form.subject} onChange={set("subject")} />
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-xs font-medium text-white/70">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={set("message")}
                onInput={(e) => {
                  const t = e.currentTarget;
                  t.style.height = "auto";
                  t.style.height = `${t.scrollHeight}px`;
                }}
                className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white resize-none overflow-hidden placeholder:text-white/30 outline-none transition-all focus:border-[#8B5CF6]/60 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(139,92,246,0.15)]"
                placeholder="Tell me about your project or opportunity..."
              />
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-xs text-white/50">I'll get back to you within 24 hours.</p>
              <button type="submit" className="btn-primary">
                <Send className="h-4 w-4" /> Send Message
              </button>
            </div>

            <AnimatePresence>
              {sent && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 grid place-items-center rounded-3xl bg-[#0A0A0A]/85 backdrop-blur-md"
                >
                  <motion.div
                    initial={{ scale: 0.6 }}
                    animate={{ scale: 1 }}
                    className="flex flex-col items-center gap-3 text-center"
                  >
                    <span className="grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] text-white shadow-[0_0_50px_rgba(139,92,246,0.7)]">
                      <CheckCircle2 className="h-10 w-10" />
                    </span>
                    <h3 className="font-display text-2xl font-bold">Opening your email...</h3>
                    <p className="text-sm text-white/65">Thanks for reaching out!</p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  type = "text",
  value,
  onChange,
  required,
}: {
  label: string;
  type?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-xs font-medium text-white/70">
        {label}
        {required && <span className="text-[#a78bfa]"> *</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-all focus:border-[#8B5CF6]/60 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(139,92,246,0.15)]"
        placeholder={label}
      />
    </div>
  );
}
