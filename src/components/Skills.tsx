import { motion } from 'framer-motion';
import { Code2, Server, Smartphone, Wrench } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: <Code2 className="text-white" size={20} />,
      skills: ['React / Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Redux Toolkit', 'HTML5 / CSS3']
    },
    {
      title: 'Backend',
      icon: <Server className="text-white" size={20} />,
      skills: ['Node.js', 'Express', 'MongoDB', 'PostgreSQL', 'Redis', 'RESTful APIs']
    },
    {
      title: 'Mobile',
      icon: <Smartphone className="text-white" size={20} />,
      skills: ['React Native', 'TypeScript', 'Flutter / Dart', 'Android / iOS APIs', 'Offline Storage', 'App Store Deployment']
    },
    {
      title: 'Tools & DevOps',
      icon: <Wrench className="text-white" size={20} />,
      skills: ['Git / GitHub', 'Docker', 'AWS (S3/CloudFront)', 'WebRTC / WebSockets', 'FFmpeg Transcoding', 'CI/CD Pipelines']
    }
  ];

  return (
    <section id="skills" className="py-32 px-6 md:px-12 bg-black relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20">
          <p className="text-zinc-500 font-display font-semibold text-xs uppercase tracking-widest mb-3">Capabilities</p>
          <h2 className="text-3xl md:text-5xl font-display font-extrabold text-white tracking-tight">
            Technical Stack
          </h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              key={idx}
              className="glass-panel glass-panel-hover rounded-2xl p-6 flex flex-col gap-6"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl">
                  {category.icon}
                </div>
                <h3 className="font-display font-bold text-white text-base">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-col gap-2">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-center gap-2 text-zinc-400 text-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-zinc-700"></span>
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
