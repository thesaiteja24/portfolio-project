import { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-4 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2 group">
          <div className="h-9 w-9 rounded-lg bg-white text-black flex items-center justify-center font-bold font-display text-lg tracking-wider transition-transform duration-300 group-hover:scale-105">
            ST
          </div>
          <span className="font-display font-bold text-white tracking-widest text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            SAI TEJA
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex gap-6">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-zinc-400 hover:text-white transition-colors duration-200 text-sm font-medium tracking-wide"
              >
                {item.name}
              </a>
            ))}
          </div>

          <span className="h-4 w-[1px] bg-zinc-800"></span>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a href="https://github.com/thesaiteja24" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors duration-200">
              <Github size={18} />
            </a>
            <a href="https://www.linkedin.com/in/saitejapatsa/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors duration-200">
              <Linkedin size={18} />
            </a>
            <a href="mailto:saiteja.patsa@gmail.com" className="text-zinc-400 hover:text-white transition-colors duration-200">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-4">
          <a href="mailto:saiteja.patsa@gmail.com" className="text-zinc-400 hover:text-white transition-colors">
            <Mail size={18} />
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] bg-black/95 backdrop-blur-xl z-40 border-t border-zinc-900 flex flex-col justify-start px-8 py-12 gap-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-zinc-300 hover:text-white text-2xl font-semibold tracking-wide"
            >
              {item.name}
            </a>
          ))}
          <div className="h-[1px] bg-zinc-800 my-4"></div>
          <div className="flex gap-6 justify-center">
            <a href="https://github.com/thesaiteja24" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white flex items-center gap-2">
              <Github size={20} /> <span className="text-sm">GitHub</span>
            </a>
            <a href="https://www.linkedin.com/in/saitejapatsa/" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white flex items-center gap-2">
              <Linkedin size={20} /> <span className="text-sm">LinkedIn</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
