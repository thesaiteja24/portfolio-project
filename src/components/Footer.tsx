
export default function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="py-12 px-6 md:px-12 bg-black border-t border-zinc-900 text-center text-xs text-zinc-600">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div>
          <span className="font-display font-bold text-white tracking-widest mr-2">ST</span>
          © {currentYear} Sai Teja. All rights reserved.
        </div>
        <div className="flex gap-6">
          <a href="#home" className="hover:text-white transition-colors">Back to Top</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
