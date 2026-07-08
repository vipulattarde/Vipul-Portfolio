import { useEffect, useRef } from 'react';
import { useIntersection } from '../hooks/useIntersection';

const skillGroups = [
  {
    title: 'Frontend',
    skills: [
      { name: 'React.js', level: 92 },
      { name: 'TypeScript', level: 88 },
      { name: 'Next.js', level: 82 },
      { name: 'Redux ', level: 85 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'HTML5 / CSS3', level: 94 },
    ],
  },
  {
    title: 'Backend & Tools',
    skills: [
      { name: 'Node.js / Express', level: 78 },
      { name: 'REST APIs', level: 86 },
      { name: 'MongoDB', level: 75 },
      { name: 'Git / GitHub', level: 88 },
      { name: 'Java', level: 75 },
      { name: 'Pyton', level: 65 },
    ],
  },
];

const tags = [
  'JavaScript', 'TypeScript', 'React', 'Next.js', 'Redux Toolkit', 'Zustand',
  'Tailwind CSS', 'Sass', 'Node.js', 'Express', 'REST', 'GraphQL',
  'MongoDB', 'PostgreSQL', 'Supabase', 'Firebase', 'Git', 'GitHub Actions',
  'Jest', 'React Testing Library', 'Vite', 'Webpack', 'Figma', 'Agile/Scrum',
];

export default function Skills() {
  const { ref, visible } = useIntersection();
  const barsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible || !barsRef.current) return;
    const fills = barsRef.current.querySelectorAll<HTMLElement>('.skill-bar-fill');
    fills.forEach((f) => {
      const target = f.dataset.level ?? '0';
      f.style.setProperty('--target-width', `${target}%`);
      requestAnimationFrame(() => f.classList.add('animate'));
    });
  }, [visible]);

  return (
    <section id="skills" ref={ref as React.RefObject<HTMLElement>} className="py-24 sm:py-32 bg-white/[0.015]">
      <div className={`max-w-6xl mx-auto px-6 section-fade ${visible ? 'visible' : ''}`}>
        <div className="mb-14">
          <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-3">02 — Skills</p>
          <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">Technologies I work with</h2>
        </div>

        <div ref={barsRef} className="grid md:grid-cols-2 gap-10 mb-14">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-white font-semibold text-lg mb-6 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                {group.title}
              </h3>
              <div className="space-y-5">
                {group.skills.map(({ name, level }) => (
                  <div key={name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-slate-300 text-sm font-medium">{name}</span>
                      <span className="text-slate-500 text-xs">{level}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-sky-400 to-emerald-400"
                        data-level={level}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tag cloud */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Also in my toolkit</h3>
          <div className="flex flex-wrap gap-2.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3.5 py-1.5 rounded-lg glass text-slate-300 text-sm hover:text-sky-400 hover:border-sky-400/30 transition-all duration-200 cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
