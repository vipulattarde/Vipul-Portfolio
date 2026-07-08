import { useIntersection } from '../hooks/useIntersection';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'Full-featured online store with product catalog, cart, Stripe checkout, order tracking, and an admin dashboard. Built for scale with optimized rendering and SSR.',
    tags: ['React', 'TypeScript', 'Next.js', 'Stripe', 'Tailwind'],
    gradient: 'from-sky-500/20 to-blue-600/20',
    accent: 'sky',
  },
  {
    title: 'SaaS Analytics Dashboard',
    description:
      'Real-time analytics dashboard with interactive charts, customizable widgets, role-based access, and CSV export. Handles 10k+ data points with smooth performance.',
    tags: ['React', 'Redux Toolkit', 'Recharts', 'Node.js', 'PostgreSQL'],
    gradient: 'from-emerald-500/20 to-teal-600/20',
    accent: 'emerald',
  },
  {
    title: 'Task Management App',
    description:
      'Kanban-style project manager with drag-and-drop boards, real-time collaboration, notifications, and team workspaces. Offline-first with optimistic updates.',
    tags: ['React', 'Zustand', 'Supabase', 'dnd-kit'],
    gradient: 'from-amber-500/20 to-orange-600/20',
    accent: 'amber',
  },
  {
    title: 'Social Learning Platform',
    description:
      'Community-driven learning app with course progress tracking, discussion forums, live sessions, and gamified badges. Responsive and accessible across devices.',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Tailwind'],
    gradient: 'from-rose-500/20 to-pink-600/20',
    accent: 'rose',
  },
  {
    title: 'Developer Portfolio Template',
    description:
      'Open-source, themeable portfolio starter with dark mode, blog support, and CMS integration. 200+ GitHub stars and actively maintained.',
    tags: ['React', 'Vite', 'MDX', 'Framer Motion'],
    gradient: 'from-violet-500/20 to-indigo-600/20',
    accent: 'violet',
  },
  {
    title: 'Real-Time Chat Application',
    description:
      'WebSocket-powered chat with typing indicators, read receipts, file sharing, and group channels. End-to-end encrypted with a clean, modern UI.',
    tags: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
    gradient: 'from-cyan-500/20 to-sky-600/20',
    accent: 'cyan',
  },
];

export default function Projects() {
  const { ref, visible } = useIntersection();

  return (
    <section id="projects" ref={ref as React.RefObject<HTMLElement>} className="py-24 sm:py-32 bg-white/[0.015]">
      <div className={`max-w-6xl mx-auto px-6 section-fade ${visible ? 'visible' : ''}`}>
        <div className="mb-14">
          <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-3">04 — Projects</p>
          <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">Things I've built</h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            A selection of projects that showcase my approach to building full-stack web applications.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group glass rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
            >
              {/* Thumbnail */}
              <div className={`relative h-40 bg-gradient-to-br ${p.gradient} flex items-center justify-center overflow-hidden`}>
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:24px_24px]" />
                <span className="font-display font-700 text-5xl text-white/15 group-hover:text-white/25 transition-colors duration-300">
                  {p.title.charAt(0)}
                </span>
                {/* Hover actions */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                  <a
                    href="#"
                    aria-label="Live demo"
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                  <a
                    href="#"
                    aria-label="Source code"
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-sky-400 transition-colors">
                  {p.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/5 text-slate-400 text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
