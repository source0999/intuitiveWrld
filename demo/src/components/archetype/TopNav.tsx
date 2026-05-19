import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';

export function TopNav() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const links = [
    { name: 'Dashboard', path: '/' },
    { name: 'Birth Chart', path: '/birthchart' },
    { name: 'Human Design', path: '/humandesign' },
    { name: 'Life Path', path: '/lifepath' },
    { name: 'About', path: '/about' },
  ];

  return (
    <nav className="glass-nav h-20 px-6 md:px-12 flex items-center justify-between z-50">
      <Link to="/" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-brand-primary rounded-2xl flex items-center justify-center font-bold text-white shadow-xl shadow-brand-primary/20 group-hover:scale-105 transition-transform duration-500">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-bold tracking-tight text-stone-900 leading-tight">Intuitive Wrld</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-brand-primary font-black opacity-60">Sovereign Intel</span>
        </div>
      </Link>
      
      {/* Desktop Navigation */}
      <div className="hidden lg:flex items-center gap-2 p-1.5 bg-stone-200/40 rounded-full border border-stone-200/60">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden sm:block px-4 py-1.5 bg-white/40 border border-white/60 rounded-full text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold shadow-sm">
          Live Build v4.0
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden p-3 bg-white/40 border border-white/60 rounded-2xl text-brand-primary shadow-sm active:scale-95 transition-all"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-24 left-6 right-6 lg:hidden glass-card p-4 z-40 border-stone-200 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-6 py-4 rounded-2xl text-sm font-bold transition-all ${
                    location.pathname === link.path 
                      ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
