import { useIntersection } from '../hooks/useIntersection';
import { Sparkles, Rocket, Users, Zap } from 'lucide-react';

const highlights = [
  { Icon: Rocket, title: '1.5+ Years Building', desc: 'Shipping production web apps end-to-end' },
  { Icon: Zap, title: 'Performance First', desc: 'Optimized, accessible, pixel-perfect UI' },
  { Icon: Users, title: 'Team Collaborator', desc: 'Agile teams, code reviews, mentorship' },
  { Icon: Sparkles, title: 'Always Learning', desc: 'Staying current with the React ecosystem' },
];

export default function About() {
  const { ref, visible } = useIntersection();

  return (
    <section id="about" ref={ref as React.RefObject<HTMLElement>} className="py-24 sm:py-32">
      <div className={`max-w-6xl mx-auto px-6 section-fade ${visible ? 'visible' : ''}`}>
        <div className="mb-14">
          <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-3">01 — About</p>
          <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">
            A bit about me
          </h2>
        </div>

        <div className="grid md:grid-cols-5 gap-10 items-start">
          <div className="md:col-span-3 space-y-5 text-slate-400 leading-relaxed text-base sm:text-lg">
            <p>
              I'm a <span className="text-white font-medium">Software Engineer</span> based in
              Indore with over a year and a half of hands-on experience building responsive,
              user-centric web applications. I specialize in the React ecosystem — TypeScript,
              Next.js, Redux, and Tailwind CSS — and care deeply about clean architecture and
              maintainable code.
            </p>
            <p>
              My work spans building reusable component libraries, integrating REST APIs,
              optimizing render performance, and collaborating in Agile teams to ship features
              that move the needle. I enjoy turning ambiguous requirements into polished,
              accessible interfaces.
            </p>
            <p>
              When I'm not coding, I'm exploring new tools, contributing to open source, or
              refining my eye for design. I'm currently open to roles where I can build
              meaningful products with a thoughtful team.
            </p>
          </div>

          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            {highlights.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="glass rounded-2xl p-5 hover:border-sky-400/30 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center mb-3 group-hover:bg-sky-500/20 transition-colors">
                  <Icon size={18} className="text-sky-400" />
                </div>
                <h3 className="text-white font-semibold text-sm mb-1">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
