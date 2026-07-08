import { useIntersection } from '../hooks/useIntersection';
import { Briefcase, ChevronRight } from 'lucide-react';

const experiences = [
  {
    role: 'Sports Data Analyst',
    company: 'Privan Sports',
    period: 'Feb 2025 — Present',
    location: 'Nashik, Maharashtra',
    points: [
      'Worked on data-driven workflows supporting backend systems and application logic.',
      'Performed data validation and transformation to improve data consistency and accuracy.',
      'Analyzed sports datasets and maintained high-quality structured information for application usage.',
      'Collaborated with technical teams to identify issues, optimize workflows, and improve system performance.',
    ],
  },
  {
    role: 'Technical Associate',
    company: 'Nelco Network (Randstad India)',
    period: 'Nov 2023 — Jun 2024',
    location: 'Mumbai, Maharashtra',
    points: [
      'Debugged client-server applications and resolved frontend/backend integration issues.',
      'Assisted in improving system usability by analyzing user-facing issues and application behavior.',
      'Worked with logs and system responses to troubleshoot performance-related problems.',
      'Collaborated with teams to ensure smooth technical operations and issue resolution.',
    ],
  },
];

export default function Experience() {
  const { ref, visible } = useIntersection();

  return (
    <section
      id="experience"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 sm:py-32"
    >
      <div
        className={`max-w-4xl mx-auto px-6 section-fade ${
          visible ? 'visible' : ''
        }`}
      >
        <div className="mb-14">
          <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-3">
            03 — Experience
          </p>

          <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">
            Where I've worked
          </h2>
        </div>

        <div className="relative">

          <div className="absolute left-4 sm:left-0 top-2 bottom-2 w-px bg-gradient-to-b from-sky-400/50 via-sky-400/20 to-transparent" />

          <div className="space-y-12">

            {experiences.map((exp, i) => (

              <div 
                key={i}
                className="relative pl-12 sm:pl-8"
              >

                <div className="absolute left-4 sm:left-0 top-1.5 -translate-x-1/2 w-3 h-3 rounded-full bg-sky-400 ring-4 ring-sky-400/20" />


                <div className="glass rounded-2xl p-6 hover:border-sky-400/30 transition-all duration-300">

                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">

                    <div>
                      <h3 className="text-white font-semibold text-lg">
                        {exp.role}
                      </h3>

                      <p className="text-sky-400 text-sm font-medium">
                        {exp.company}
                      </p>

                    </div>


                    <div className="text-right">

                      <p className="text-slate-400 text-xs font-medium">
                        {exp.period}
                      </p>

                      <p className="text-slate-500 text-xs">
                        {exp.location}
                      </p>

                    </div>

                  </div>


                  <ul className="space-y-2 mt-4">

                    {exp.points.map((point, j) => (

                      <li
                        key={j}
                        className="flex gap-2 text-slate-400 text-sm leading-relaxed"
                      >

                        <ChevronRight
                          size={16}
                          className="text-sky-400 mt-0.5 shrink-0"
                        />

                        <span>{point}</span>

                      </li>

                    ))}

                  </ul>


                </div>

              </div>

            ))}

          </div>

        </div>


        <div className="mt-12 flex items-center gap-2 text-slate-500 text-sm">

          <Briefcase size={16}/>

          <span>
            Open to React Full Stack Developer opportunities — let's build something great.
          </span>

        </div>


      </div>

    </section>
  );
}