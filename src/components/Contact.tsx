import { useState } from 'react';
import { useIntersection } from '../hooks/useIntersection';
import { Github, Linkedin, Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

const contactInfo = [
  { Icon: Mail, label: 'Email', value: 'vuipulattarde98@gmail.com', href: 'mailto:vipulattarde98@gmail.com' },
  { Icon: Phone, label: 'Phone', value: '+91 89620 80335', href: 'tel:+918962080335' },
  { Icon: MapPin, label: 'Location', value: 'India', href: null },
  { Icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/vipulattarde', href: 'https://linkedin.com/in/vipulattarde' },
];

export default function Contact() {
  const { ref, visible } = useIntersection();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:attardevipul02@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" ref={ref as React.RefObject<HTMLElement>} className="py-24 sm:py-32 bg-white/[0.015]">
      <div className={`max-w-5xl mx-auto px-6 section-fade ${visible ? 'visible' : ''}`}>
        <div className="mb-14 text-center">
          <p className="text-sky-400 text-sm font-medium tracking-widest uppercase mb-3">06 — Contact</p>
          <h2 className="font-display font-700 text-3xl sm:text-4xl text-white">Let's work together</h2>
          <p className="text-slate-400 mt-3 max-w-lg mx-auto">
            Have a project in mind or just want to say hi? I'm always open to discussing new opportunities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact info */}
          <div className="space-y-4">
            {contactInfo.map(({ Icon, label, value, href }) => {
              const content = (
                <div className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-sky-400/30 transition-all duration-300 group">
                  <div className="w-11 h-11 rounded-xl bg-sky-500/10 flex items-center justify-center group-hover:bg-sky-500/20 transition-colors shrink-0">
                    <Icon size={18} className="text-sky-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-slate-500 text-xs uppercase tracking-wide">{label}</p>
                    <p className="text-white text-sm font-medium truncate">{value}</p>
                  </div>
                </div>
              );
              return href ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="block">
                  {content}
                </a>
              ) : (
                <div key={label}>{content}</div>
              );
            })}

            <a
              href="https://github.com/vipulattarde"
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-sky-400/30 transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-xl bg-sky-500/10 flex items-center justify-center group-hover:bg-sky-500/20 transition-colors shrink-0">
                <Github size={18} className="text-sky-400" />
              </div>
              <div>
                <p className="text-slate-500 text-xs uppercase tracking-wide">GitHub</p>
                <p className="text-white text-sm font-medium">github.com/vipulattarde</p>
              </div>
            </a>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 space-y-5">
            <div>
              <label className="block text-slate-400 text-sm mb-1.5">Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-sky-400/50 focus:ring-1 focus:ring-sky-400/30 transition-colors"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1.5">Email</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-sky-400/50 focus:ring-1 focus:ring-sky-400/30 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-slate-400 text-sm mb-1.5">Message</label>
              <textarea
                required
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-sky-400/50 focus:ring-1 focus:ring-sky-400/30 transition-colors resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-medium text-sm transition-all duration-200 hover:shadow-lg hover:shadow-sky-500/25"
            >
              {sent ? (
                <>
                  <CheckCircle2 size={16} /> Opening your email client...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
