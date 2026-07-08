import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-sky-400 to-emerald-400 flex items-center justify-center">
            <span className="text-white font-display font-700 text-xs">VA</span>
          </div>
          <p className="text-slate-500 text-sm">
            Vipul Attarde — Built with React, TypeScript & Tailwind CSS
          </p>
        </div>

        <div className="flex items-center gap-4">
          {[
            { Icon: Github, href: 'https://github.com/vipulattarde', label: 'GitHub' },
            { Icon: Linkedin, href: 'https://linkedin.com/in/vipulattarde', label: 'LinkedIn' },
            { Icon: Mail, href: 'mailto:attardevipul02@gmail.com', label: 'Email' },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-9 h-9 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200"
            >
              <Icon size={16} />
            </a>
          ))}
          <a
            href="#hero"
            aria-label="Back to top"
            className="w-9 h-9 rounded-lg bg-sky-500/10 flex items-center justify-center text-sky-400 hover:bg-sky-500/20 transition-colors"
          >
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
      <p className="text-center text-slate-600 text-xs mt-6">
        © {new Date().getFullYear()} Vipul Attarde. All rights reserved.
      </p>
    </footer>
  );
}
