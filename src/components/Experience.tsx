import { motion } from 'framer-motion';
import { Calendar, MapPin, Star } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'React Native Developer',
      company: 'InnovateTech Labs',
      duration: 'May 2026 - Present',
      location: 'Bengaluru, India (Hybrid)',
      bullets: [
        'Architecting and developing high-performance mobile applications using React Native and TypeScript.',
        'Implementing offline-first data structures and local databases to guarantee persistent and responsive app states.',
        'Designing dynamic UI canvases, micro-interactions, and visual data maps for fitness volume tracking.',
        'Integrating native module interfaces and optimizing memory consumption for smoother cross-platform user experience.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 md:px-12 bg-zinc-950 relative border-t border-zinc-900">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-20 text-center">
          <p className="text-zinc-500 font-display font-semibold text-xs uppercase tracking-widest mb-3">Chronology</p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Work Experience
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-zinc-800 ml-4 md:ml-6 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={idx}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[9px] top-1 h-4.5 w-4.5 rounded-full bg-black border-2 border-zinc-500 group-hover:border-white transition-colors duration-300 flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-zinc-500 group-hover:bg-white transition-colors duration-300"></div>
              </div>

              {/* Exp Card */}
              <div className="glass-panel rounded-2xl p-6 md:p-8 hover:border-zinc-700 transition-colors duration-300">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-6">
                  <div>
                    <h3 className="text-lg md:text-xl font-display font-bold text-white group-hover:text-zinc-200 transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-zinc-400 font-display">
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
                    <span className="flex items-center gap-1 bg-zinc-900 px-2.5 py-1 rounded-full border border-zinc-800">
                      <Calendar size={12} /> {exp.duration}
                    </span>
                    <span className="flex items-center gap-1 bg-zinc-900 px-2.5 py-1 rounded-full border border-zinc-800">
                      <MapPin size={12} /> {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.bullets.map((bullet, bidx) => (
                    <li key={bidx} className="flex items-start gap-3 text-sm text-zinc-400 leading-relaxed">
                      <Star size={12} className="text-zinc-600 mt-1.5 flex-shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
