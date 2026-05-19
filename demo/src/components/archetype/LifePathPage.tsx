import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout } from './Layout';
import { LIFE_PATH_SLIDES } from '../../data/archetypeData';
import { PresentationCarousel } from './PresentationCarousel';
import { Play, Hash, Target, Zap, Waves } from 'lucide-react';

export default function LifePathPage() {
  const [showGuided, setShowGuided] = useState(true);

  return (
    <Layout>
      <div className="space-y-12 pb-20">
        <AnimatePresence>
          {showGuided && (
            <PresentationCarousel 
              slides={LIFE_PATH_SLIDES} 
              onComplete={() => setShowGuided(false)} 
            />
          )}
        </AnimatePresence>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary border border-brand-primary/10">
              Numerology
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-stone-900 tracking-tight">Life Path <span className="text-brand-primary">Frequency</span></h1>
            <p className="text-stone-500 font-medium italic">The numerical vibration of your chosen evolutionary path.</p>
          </div>
          <button 
            onClick={() => setShowGuided(true)}
            className="btn-secondary flex items-center gap-2 w-fit px-6"
          >
            <Play className="w-4 h-4 fill-current" />
            Restart Journey
          </button>
        </header>

        <div className="max-w-4xl mx-auto space-y-12">
          {/* Main Hero Path Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card flex flex-col items-center py-24 bg-gradient-to-br from-brand-primary/[0.04] to-transparent border-brand-primary/10 relative overflow-hidden shadow-2xl shadow-stone-200/50"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5 text-brand-primary">
              <Hash className="w-48 h-48" />
            </div>

            <div className="space-y-1 text-center mb-12">
              <h3 className="text-[10px] font-black text-brand-primary uppercase tracking-[0.4em]">Path Calculation</h3>
              <div className="text-9xl font-black text-stone-900 drop-shadow-2xl">7</div>
            </div>
            
            <h4 className="text-4xl font-black tracking-tight mb-4 text-stone-900">The Seeker Analyst</h4>
            <p className="text-xl text-stone-500 max-w-lg text-center leading-relaxed font-bold italic px-6">
              "Master of the mysteries, frequency 7 represents the bridge between the seen and the unseen world."
            </p>
          </motion.div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="glass-card p-10 space-y-8 bg-white/60">
              <div className="flex items-center gap-3 border-b border-stone-100 pb-6">
                <Target className="w-6 h-6 text-brand-primary" />
                <h3 className="text-2xl font-black text-stone-900">Core Strengths</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <div className="w-1.5 h-auto bg-brand-primary rounded-full shrink-0" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-1">Analytical Mastery</p>
                    <p className="text-sm text-stone-700 font-bold leading-relaxed italic">Ability to see through facades and understand complex systems intuitively.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-1.5 h-auto bg-brand-primary rounded-full shrink-0" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-1">Spiritual Depth</p>
                    <p className="text-sm text-stone-700 font-bold leading-relaxed italic">Naturally drawn to the "why" behind the "what" in all situations.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="w-1.5 h-auto bg-brand-primary rounded-full shrink-0" />
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-stone-400 mb-1">Quiet Authority</p>
                    <p className="text-sm text-stone-700 font-bold leading-relaxed italic">Influence through accumulated wisdom rather than outward volume.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass-card p-10 space-y-8 bg-white/60">
              <div className="flex items-center gap-3 border-b border-stone-100 pb-6">
                <Waves className="w-6 h-6 text-brand-secondary" />
                <h3 className="text-2xl font-black text-stone-900 leading-tight">Evolutionary Challenge</h3>
              </div>
              <div className="space-y-6">
                <p className="text-lg text-stone-700 leading-relaxed font-black italic">
                  The primary challenge for frequency 7 is overcoming <span className="text-brand-primary">isolation and skepticism.</span>
                </p>
                <p className="text-sm text-stone-500 font-medium leading-relaxed italic">
                  "You may feel like an outsider, but your status is precisely what allows you to see the Truth that those inside the matrix miss."
                </p>
                <div className="p-6 rounded-[2rem] bg-brand-secondary/5 border border-brand-secondary/10 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Target className="w-4 h-4 text-brand-secondary" />
                    <p className="text-[10px] text-brand-secondary font-black uppercase tracking-widest">Tactical Practice</p>
                  </div>
                  <p className="text-xs italic text-stone-700 leading-relaxed font-black">
                    Schedule 1 hour of total digital silence daily to allow your deep-processing mind to integrate information.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
