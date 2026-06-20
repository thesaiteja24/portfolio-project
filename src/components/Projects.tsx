import { motion } from 'framer-motion';
import { Github, ExternalLink, Activity, Play, CheckCircle } from 'lucide-react';

export default function Projects() {
  const highlightedProjects = [
    {
      id: 'pump',
      title: 'Pump Mobile App',
      subtitle: 'Fitness Tracking & Muscle Analytics Platform',
      desc: 'A premium, high-performance mobile application engineered to track workouts, plan routines, and visualize muscle fatigue using a dynamic 7-day volume heat map.',
      features: [
        'Interactive 3D/2D Muscle Heat Map visualizing rolling 7-day fatigue volume',
        'Offline-first architecture with automatic sync & custom local database',
        'Custom routine builder and interactive workout logging page',
        'Advanced performance analytics displaying progressive overload metrics'
      ],
      tags: ['React Native', 'TypeScript', 'Node.js', 'MongoDB', 'ChartJS', 'Tailwind'],
      git: 'https://github.com/thesaiteja24',
      type: 'Mobile App',
      icon: <Activity className="text-emerald-500" size={24} />,
      gradient: 'from-emerald-500/10 to-teal-500/5',
      accentColor: 'emerald'
    },
    {
      id: 'streamify',
      title: 'Streamify Video Streaming Platform',
      subtitle: 'Low-latency Real-time Video Platform',
      desc: 'A highly scalable, modern video streaming ecosystem utilizing professional video transcoding pipelines and real-time streaming interfaces.',
      features: [
        'HLS/DASH adaptive bitrate streaming ensuring smooth playback under low bandwidth',
        'AWS transcoder pipeline converting uploaded MP4s into adaptive resolution chunks',
        'Low latency real-time video chat built using WebSockets and WebRTC',
        'Secure authentication, subscription tier controls, and dynamic stream keys'
      ],
      tags: ['React', 'Node.js', 'Express', 'FFmpeg', 'WebRTC', 'AWS S3', 'Redis', 'Tailwind'],
      git: 'https://github.com/thesaiteja24',
      type: 'Web Application',
      icon: <Play className="text-blue-500" size={24} />,
      gradient: 'from-blue-500/10 to-indigo-500/5',
      accentColor: 'blue'
    }
  ];

  const secondaryProjects = [
    {
      title: 'Wanderlust Hotel Booking',
      desc: 'A full-stack MERN platform replicating Airbnb, allowing listings management, user reviews, reservation booking, and interactive map locations.',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind'],
      git: 'https://github.com/thesaiteja24/wanderlust-mern',
    },
    {
      title: 'Retro Memory Game',
      desc: 'A clean, modern web-based logic matching game focusing on DOM rendering efficiency, smooth animations, and game state management.',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Web Audio API'],
      git: 'https://github.com/thesaiteja24',
    }
  ];

  return (
    <section id="projects" className="py-32 px-6 md:px-12 bg-black relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <p className="text-zinc-500 font-display font-semibold text-xs uppercase tracking-widest mb-3">Selected Works</p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Featured Projects
          </h2>
        </div>

        {/* Highlighted Projects List */}
        <div className="grid grid-cols-1 gap-12 mb-20">
          {highlightedProjects.map((project) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              key={project.id}
              className={`glass-panel rounded-3xl p-8 md:p-12 bg-gradient-to-br ${project.gradient} relative overflow-hidden group`}
            >
              {/* Decorative Subtle Grid overlay */}
              <div className="absolute inset-0 bg-grid bg-[size:20px_20px] opacity-10 pointer-events-none"></div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left side: details */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="p-3 bg-zinc-950 rounded-2xl border border-zinc-800">
                      {project.icon}
                    </div>
                    <span className="text-xs font-semibold tracking-widest text-zinc-400 uppercase bg-zinc-950 px-3 py-1 rounded-full border border-zinc-900">
                      {project.type}
                    </span>
                  </div>

                  <h3 className="text-2xl md:text-4xl font-display font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm font-semibold text-zinc-400 mb-6 font-display uppercase tracking-wider">
                    {project.subtitle}
                  </p>
                  
                  <p className="text-zinc-400 text-sm md:text-base leading-relaxed mb-8">
                    {project.desc}
                  </p>

                  <div className="space-y-3 mb-8">
                    {project.features.map((feat, fidx) => (
                      <div key={fidx} className="flex items-start gap-3">
                        <CheckCircle size={16} className={`mt-0.5 text-zinc-500 flex-shrink-0`} />
                        <span className="text-zinc-300 text-xs md:text-sm">{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs bg-zinc-950 text-zinc-400 border border-zinc-800/80 px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <a
                      href={project.git}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-white text-black hover:bg-zinc-200 transition-colors duration-300 rounded-full font-bold text-xs tracking-wider uppercase inline-flex items-center gap-2"
                    >
                      <Github size={14} /> Code Base
                    </a>
                  </div>
                </div>

                {/* Right side: Mock Interface Representation */}
                <div className="relative flex justify-center items-center h-full">
                  {project.id === 'pump' ? (
                    /* Mock Workout tracker screen */
                    <div className="w-full max-w-[340px] aspect-[9/18] rounded-[40px] bg-zinc-950 border-4 border-zinc-800 p-4 shadow-2xl relative overflow-hidden">
                      <div className="w-24 h-4 bg-zinc-800 rounded-full mx-auto mb-4"></div>
                      <div className="flex justify-between items-center mb-6">
                        <div>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Sai's Fitness</span>
                          <h4 className="text-sm font-bold text-white">Pump Workout</h4>
                        </div>
                        <Activity className="text-emerald-500 animate-pulse" size={16} />
                      </div>

                      {/* Simulated Muscle Heat Map Card */}
                      <div className="glass-panel rounded-2xl p-3 mb-4 bg-emerald-500/5 border-emerald-500/20">
                        <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-wider block mb-1">Muscle Activation Map</span>
                        <div className="h-28 rounded-lg bg-zinc-900 border border-zinc-800/80 flex flex-col justify-center items-center gap-2 p-2">
                          {/* Visual mockup representation of chest/shoulder activation */}
                          <div className="flex gap-2">
                            <span className="w-4 h-4 rounded-full bg-emerald-500/80 flex items-center justify-center text-[7px] font-bold text-black">Chest</span>
                            <span className="w-4 h-4 rounded-full bg-emerald-400/60 flex items-center justify-center text-[7px] font-bold text-black">Delts</span>
                            <span className="w-4 h-4 rounded-full bg-zinc-700 flex items-center justify-center text-[7px] font-bold text-white">Tricep</span>
                          </div>
                          <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full w-[78%]"></div>
                          </div>
                          <span className="text-[8px] text-zinc-500">Weekly Target: 78% Achieved</span>
                        </div>
                      </div>

                      {/* Workout log list mockup */}
                      <div className="space-y-2">
                        <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-wider block">Today's Routine</span>
                        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-2 flex justify-between items-center text-[10px]">
                          <div>
                            <span className="font-semibold text-white block">Incline Dumbbell Press</span>
                            <span className="text-[9px] text-zinc-500">4 sets x 10 reps (80 lbs)</span>
                          </div>
                          <span className="text-emerald-400 font-bold">+10 lbs</span>
                        </div>
                        <div className="bg-zinc-900/60 border border-zinc-800/80 rounded-xl p-2 flex justify-between items-center text-[10px]">
                          <div>
                            <span className="font-semibold text-white block">Weighted Dips</span>
                            <span className="text-[9px] text-zinc-500">3 sets x 8 reps (+45 lbs)</span>
                          </div>
                          <span className="text-emerald-400 font-bold">PR!</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Mock Video Platform screen */
                    <div className="w-full aspect-[16/10] rounded-2xl bg-zinc-950 border-2 border-zinc-800 shadow-2xl relative overflow-hidden flex flex-col">
                      {/* Top bar mockup */}
                      <div className="h-6 bg-zinc-900 border-b border-zinc-800 flex items-center gap-1.5 px-3">
                        <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                        <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                        <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                        <span className="text-[8px] text-zinc-500 ml-4 font-mono">streamify-sandbox-session</span>
                      </div>
                      
                      {/* Body */}
                      <div className="flex-1 grid grid-cols-3 gap-2 p-2">
                        {/* Video viewport (col-span-2) */}
                        <div className="col-span-2 rounded-lg bg-zinc-900 border border-zinc-800 flex flex-col justify-between p-2 relative overflow-hidden">
                          {/* Simulated stream indicator */}
                          <div className="flex justify-between items-start">
                            <span className="bg-red-600 text-white font-bold text-[8px] px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse flex items-center gap-1">
                              ● LIVE
                            </span>
                            <span className="bg-black/60 text-zinc-300 text-[8px] px-1 rounded">1080p60 HLS</span>
                          </div>
                          
                          {/* Play button simulated overlay */}
                          <div className="self-center p-3 bg-white/10 backdrop-blur-md rounded-full border border-white/20 hover:scale-105 transition-transform duration-300">
                            <Play size={20} className="text-white fill-white ml-0.5" />
                          </div>

                          {/* Controls progress bar */}
                          <div className="w-full space-y-1">
                            <div className="w-full bg-zinc-800 h-1 rounded-full overflow-hidden">
                              <div className="bg-blue-500 h-full w-[45%]"></div>
                            </div>
                            <div className="flex justify-between text-[7px] text-zinc-500">
                              <span>01:14:22</span>
                              <span>02:30:00</span>
                            </div>
                          </div>
                        </div>

                        {/* Real-time WebRTC Chat mockup */}
                        <div className="rounded-lg bg-zinc-900/60 border border-zinc-800/80 p-2 flex flex-col justify-between">
                          <span className="text-[8px] font-bold text-zinc-400 uppercase tracking-widest border-b border-zinc-800 pb-1 block">Live Room Chat</span>
                          
                          {/* Messages */}
                          <div className="flex-1 flex flex-col justify-end gap-1.5 py-1">
                            <div className="text-[8px]">
                              <span className="font-bold text-blue-400">Alex:</span> <span className="text-zinc-300">Stream delay is below 1s! 🔥</span>
                            </div>
                            <div className="text-[8px]">
                              <span className="font-bold text-emerald-400">DevUser:</span> <span className="text-zinc-300">transcoder feels super responsive</span>
                            </div>
                            <div className="text-[8px]">
                              <span className="font-bold text-zinc-400">System:</span> <span className="text-zinc-500">Subscribed at Tier 2</span>
                            </div>
                          </div>

                          {/* Chat input */}
                          <div className="h-4 rounded bg-zinc-950 border border-zinc-800 flex items-center justify-between px-1.5">
                            <span className="text-[7px] text-zinc-600">Send message...</span>
                            <span className="text-[7px] text-zinc-500 font-mono">↵</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Secondary Projects Grid */}
        <div className="border-t border-zinc-900 pt-20">
          <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-10">Additional Repositories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {secondaryProjects.map((project, idx) => (
              <div key={idx} className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-bold text-white mb-2">{project.title}</h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">{project.desc}</p>
                </div>
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-[10px] bg-zinc-950 text-zinc-500 border border-zinc-900 px-2 py-0.5 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.git}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-white font-semibold hover:text-zinc-300 transition-colors"
                  >
                    View Code <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
