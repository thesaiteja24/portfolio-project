import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Github, Linkedin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-zinc-950 relative border-t border-zinc-900 overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute -bottom-20 -right-20 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-zinc-800/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <p className="text-zinc-500 font-display font-semibold text-xs uppercase tracking-widest mb-3">Collaboration</p>
        <h2 className="text-3xl md:text-6xl font-display font-extrabold text-white tracking-tight mb-8">
          Let's Build Something<br />
          <span className="text-zinc-500">Extraordinary.</span>
        </h2>
        
        <p className="text-zinc-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-12">
          Seeking a premium development partner for your next venture? Drop a line to start discussing layout details, features, or architectural pipelines.
        </p>

        {/* Dynamic CTA Email Card */}
        <motion.div 
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="inline-block max-w-full"
        >
          <a 
            href="mailto:saiteja.patsa@gmail.com"
            className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 px-8 sm:px-12 py-6 sm:py-8 glass-panel glass-panel-hover rounded-3xl text-white group shadow-2xl"
          >
            <div className="p-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-300 group-hover:text-white transition-colors">
              <Mail size={32} />
            </div>
            
            <div className="text-left">
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold block mb-1">Direct Connection</span>
              <span className="text-lg sm:text-2xl font-display font-bold break-all">
                saiteja.patsa@gmail.com
              </span>
            </div>

            <div className="h-10 w-10 rounded-full bg-white text-black flex items-center justify-center transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300 shadow-lg">
              <ArrowUpRight size={20} />
            </div>
          </a>
        </motion.div>

        {/* Social connections */}
        <div className="flex justify-center gap-6 mt-20">
          <a 
            href="https://github.com/thesaiteja24" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-500 hover:text-white text-sm transition-colors duration-200"
          >
            <Github size={16} /> GitHub
          </a>
          <span className="text-zinc-800">|</span>
          <a 
            href="https://www.linkedin.com/in/saitejapatsa/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-zinc-500 hover:text-white text-sm transition-colors duration-200"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
