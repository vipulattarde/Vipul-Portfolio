import { useIntersection } from '../hooks/useIntersection';
import { GraduationCap, Award, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'B.E. — Computer Science & Engineering',
    institution: 'Sage University, Indore',
    period: '2019 — 2023',
    detail: 'Graduated with a focus on web technologies, data structures, and software engineering principles.',
  },
  
];

const certifications = [
  'Advanced + Core Java- Universal Informatics',

];

export default function Education() {
  const { ref, visible } = useIntersection();

  return (
    <section id="education" ref={ref as React.RefObject<HTMLElement>} className="py-24 sm:py-32">
      <div className={`max-w-4xl mx-auto px-6 section-fade ${visible ? 'visible' : ''}`}>
        <div className="mb-14">
          <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-3">05 — Education</p>
          <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">Background & certifications</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {education.map((e) => (
            <div key={e.degree} className="glass rounded-2xl p-6 hover:border-sky-400/30 transition-all duration-300">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0">
                  <GraduationCap size={18} className="text-sky-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-base leading-snug">{e.degree}</h3>
                  <p className="text-sky-400 text-sm mt-0.5">{e.institution}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-3">
                <Calendar size={13} />
                <span>{e.period}</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">{e.detail}</p>
            </div>
          ))}
        </div>

        <div className="glass rounded-2xl p-6">
          <h3 className="text-white font-semibold text-lg mb-4 flex items-center gap-2">
            <Award size={18} className="text-emerald-400" />
            Certifications
          </h3>
          <ul className="grid sm:grid-cols-2 gap-3">
            {certifications.map((c) => (
              <li key={c} className="flex items-start gap-2 text-slate-400 text-sm leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
