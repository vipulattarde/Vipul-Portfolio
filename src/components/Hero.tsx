import { useEffect, useState } from 'react';
import { Github, Linkedin, Mail, ArrowDown, MapPin } from 'lucide-react';

const roles = [
  'Software Engineer',
  'React.js Specialist',
  'TypeScript Engineer',
  'UI/UX Enthusiast',
];

export default function Hero() {
  const [text, setText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && text === '') {
      setDeleting(false);
      setRoleIdx((roleIdx + 1) % roles.length);
    } else {
      timeout = setTimeout(() => {
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
        );
      }, deleting ? 50 : 90);
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, roleIdx]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background grid + glow */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(56,189,248,0.04)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-[120px] animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: '2s' }} />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Availability badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass mb-8 animate-fadeInUp">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" style={{ animation: 'pulse-ring 1.5s ease-out infinite' }} />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
          </span>
          <span className="text-xs text-slate-300 font-medium tracking-wide">Available for opportunities</span>
        </div>

        <h1 className="font-display font-800 text-5xl sm:text-6xl md:text-7xl text-white leading-[1.05] mb-6 animate-fadeInUp delay-100">
          Vipul <span className="text-gradient">Attarde</span>
        </h1>

        <div className="h-9 mb-6 animate-fadeInUp delay-200">
          <p className="text-xl sm:text-2xl text-slate-300 font-medium">
            {text}
            <span className="cursor-blink text-sky-400">|</span>
          </p>
        </div>

        <p className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed mb-8 animate-fadeInUp delay-300">
          I craft performant, accessible web applications with React, TypeScript, and modern
          tooling — turning complex problems into clean, intuitive user experiences.
        </p>

        <div className="flex items-center justify-center gap-4 mb-10 animate-fadeInUp delay-400">
          <a
            href="#contact"
            className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-medium transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/30 hover:-translate-y-0.5"
          >
            Get in touch
          </a>
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl glass text-slate-200 hover:text-white hover:border-white/20 transition-all duration-200 hover:-translate-y-0.5"
          >
            View work
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 animate-fadeInUp delay-500">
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
              className="w-10 h-10 rounded-lg glass flex items-center justify-center text-slate-400 hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-10 text-slate-500 text-sm animate-fadeInUp delay-500">
          <MapPin size={14} />
          <span>Indore, India</span>
        </div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-slate-500 hover:text-sky-400 transition-colors animate-float"
        aria-label="Scroll down"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
