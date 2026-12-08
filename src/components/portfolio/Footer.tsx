import { Github, Linkedin, Mail, Heart } from "lucide-react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
  { label: "Experience", href: "#experience" },
  { label: "Certificates", href: "#certifications" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#0A0A0A]/60 py-12 backdrop-blur-xl">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-[#8B5CF6] to-[#3B82F6] font-bold text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]">
              TS
            </span>
            <div>
              <p className="font-display text-lg font-bold">Tanu Sharma</p>
              <p className="text-xs text-white/60">Computer Science Engineering Student</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm text-white/55">
            Building modern web experiences, one line of code at a time.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#a78bfa]">Quick Links</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm text-white/70">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-white">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#a78bfa]">Connect</h4>
          <div className="flex gap-3">
            <a href="https://github.com/tanusharma1928-stack" aria-label="GitHub" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 transition-all hover:border-[#8B5CF6]/50 hover:text-[#a78bfa]">
              <Github className="h-4.5 w-4.5" />
            </a>
            <a href="https://www.linkedin.com/in/tanu-sharma-2b362b3a1" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 transition-all hover:border-[#3B82F6]/50 hover:text-[#60a5fa]">
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a href="mailto:tanusharma1928@gmail.com" aria-label="Email" className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 transition-all hover:border-[#a78bfa]/50 hover:text-[#a78bfa]">
              <Mail className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-6 pt-6 text-xs text-white/50 md:flex-row">
        <p>© 2026 Tanu Sharma. All Rights Reserved.</p>
        <p className="flex items-center gap-1.5">
          Made with <Heart className="h-3.5 w-3.5 fill-[#8B5CF6] text-[#8B5CF6]" /> & lots of coffee
        </p>
      </div>
    </footer>
  );
}
