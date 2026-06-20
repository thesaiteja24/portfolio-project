import { motion } from 'framer-motion';
import { ArrowUpRight, Code, Smartphone, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6 md:px-12 grid-bg">
      {/* Decorative premium glows */}
      <div className="absolute top-[20%] left-[10%] w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-zinc-800/10 rounded-full blur-[120px] pointer-events-none animate-glow"></div>
      <div className="absolute bottom-[20%] right-[10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-zinc-900/20 rounded-full blur-[120px] pointer-events-none" style={{ animation: 'glow 12s infinite alternate-reverse' }}></div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        {/* Available for hire tag */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel text-xs font-semibold tracking-wider text-zinc-300 uppercase mb-8"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for New Projects
        </motion.div>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-zinc-400 font-display font-medium text-lg tracking-[0.2em] uppercase mb-6"
        >
          Sai Teja Patsa
        </motion.p>

        {/* Heading */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-6xl md:text-8xl font-display font-extrabold tracking-tight text-white mb-8 leading-[1.05]"
        >
          Crafting Digital<br />
          <span className="text-zinc-500 selection:text-white">Masterpieces.</span>
        </motion.h1>

        {/* Short Bio */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-zinc-400 max-w-2xl mx-auto text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-12"
        >
          I am a Full Stack and Mobile Developer specializing in building high-performance web and mobile experiences. Currently focused on building luxury-grade, high-performance visual solutions.
        </motion.p>

        {/* Call to Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a 
            href="#projects" 
            className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-zinc-200 transition-colors duration-300 rounded-full font-bold text-sm tracking-wide flex items-center justify-center gap-2 group shadow-[0_4px_20px_rgba(255,255,255,0.15)]"
          >
            Explore Projects
            <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
          <a 
            href="#contact" 
            className="w-full sm:w-auto px-8 py-4 glass-panel glass-panel-hover text-white rounded-full font-bold text-sm tracking-wide flex items-center justify-center gap-2"
          >
            Get In Touch
          </a>
        </motion.div>

        {/* Feature quick details */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="grid grid-cols-3 gap-4 max-w-3xl mx-auto mt-24 border-t border-zinc-900 pt-8"
        >
          <div className="flex flex-col items-center gap-2">
            <Smartphone size={20} className="text-zinc-500" />
            <span className="text-xs text-zinc-400 font-medium">Mobile Development</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Code size={20} className="text-zinc-500" />
            <span className="text-xs text-zinc-400 font-medium">Full Stack Architecture</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Zap size={20} className="text-zinc-500" />
            <span className="text-xs text-zinc-400 font-medium">Optimized UX/UI</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
