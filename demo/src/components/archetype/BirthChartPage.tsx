import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout } from './Layout';
import { PresentationCarousel } from './PresentationCarousel';
import { ASTROLOGY_SLIDES } from '../../data/astrologyData';
import { Sparkles, ArrowRight, Play, Info, Zap } from 'lucide-react';

export default function BirthChartPage() {
  const [showGuided, setShowGuided] = useState(true);

  return (
    <Layout>
      <div className="space-y-12 pb-20">
        <AnimatePresence>
          {showGuided && (
            <PresentationCarousel 
              slides={ASTROLOGY_SLIDES} 
              onComplete={() => setShowGuided(false)} 
            />
          )}
        </AnimatePresence>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary border border-brand-primary/10">
              Astrology
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-stone-900 tracking-tight">Identity <span className="text-brand-primary">Synthesis</span></h1>
            <p className="text-stone-500 font-medium italic">A deep-layer view of your core mechanics.</p>
          </div>
          <button 
            onClick={() => setShowGuided(true)}
            className="btn-secondary flex items-center gap-2 w-fit px-6"
          >
            <Play className="w-4 h-4 fill-current" />
            Replay Analysis
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Chart Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 space-y-8"
          >
            {/* Primary Placements */}
            <div className="glass-card p-10 bg-white/60">
              <div className="flex items-center gap-3 mb-8 border-b border-stone-200 pb-6">
                <Sparkles className="w-6 h-6 text-brand-primary" />
                <h3 className="text-2xl font-black text-stone-900 leading-none">Primary Placements</h3>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
                <div className="space-y-2 group">
                  <p className="text-[10px] uppercase font-black text-stone-400 tracking-[0.3em]">Sun</p>
                  <p className="text-3xl font-black text-brand-primary group-hover:scale-105 transition-transform origin-left">Capricorn</p>
                  <div className="px-3 py-1 bg-brand-primary/5 rounded-lg text-[10px] text-brand-primary font-black uppercase tracking-widest w-fit">10th House</div>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[10px] uppercase font-black text-stone-400 tracking-[0.3em]">Moon</p>
                  <p className="text-3xl font-black text-brand-secondary group-hover:scale-105 transition-transform origin-left">Pisces</p>
                  <div className="px-3 py-1 bg-brand-secondary/5 rounded-lg text-[10px] text-brand-secondary font-black uppercase tracking-widest w-fit">12th House</div>
                </div>
                <div className="space-y-2 group">
                  <p className="text-[10px] uppercase font-black text-stone-400 tracking-[0.3em]">Ascendant</p>
                  <p className="text-3xl font-black text-stone-900 group-hover:scale-105 transition-transform origin-left">Aries</p>
                  <div className="px-3 py-1 bg-stone-100 rounded-lg text-[10px] text-stone-500 font-black uppercase tracking-widest w-fit">1st House</div>
                </div>
              </div>
            </div>

            {/* Aspect Patterns */}
            <div className="glass-card p-10 bg-white/60">
              <div className="flex items-center gap-3 mb-8 border-b border-stone-200 pb-6">
                <div className="w-10 h-10 bg-stone-100 rounded-2xl flex items-center justify-center">
                  <Zap className="w-5 h-5 text-stone-400" />
                </div>
                <h3 className="text-2xl font-black text-stone-900 leading-none">Psychological Patterns</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                <div className="flex gap-6 p-6 md:p-8 rounded-[2rem] bg-brand-primary/5 border border-brand-primary/10 hover:bg-brand-primary/[0.08] transition-colors">
                  <div className="w-1.5 h-auto bg-brand-primary rounded-full shrink-0" />
                  <div>
                    <h4 className="font-black text-lg text-stone-900">Sun Square Ascendant</h4>
                    <p className="text-sm text-stone-600 leading-relaxed mt-2 font-bold italic">
                      "A friction between how you are perceived and who you truly are. Provides the necessary tension for self-mastery and leadership development."
                    </p>
                  </div>
                </div>
                <div className="flex gap-6 p-6 md:p-8 rounded-[2rem] bg-brand-secondary/5 border border-brand-secondary/10 hover:bg-brand-secondary/[0.08] transition-colors">
                  <div className="w-1.5 h-auto bg-brand-secondary rounded-full shrink-0" />
                  <div>
                    <h4 className="font-black text-lg text-stone-900">Moon Trine Venus</h4>
                    <p className="text-sm text-stone-600 leading-relaxed mt-2 font-bold italic">
                      "A harmonious flow between emotional needs and relational desires. Ease in creative expression and intuitive empathy."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-card p-8 bg-white/40 border-stone-200">
              <h4 className="text-[10px] font-black text-brand-primary mb-6 uppercase tracking-[0.3em]">House Emphasis</h4>
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-stone-400">Career & Status</span>
                    <span className="text-stone-900">40%</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div className="h-full w-[40%] bg-brand-primary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-stone-400">Unconscious</span>
                    <span className="text-stone-900">35%</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div className="h-full w-[35%] bg-brand-secondary" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                    <span className="text-stone-400">Identity</span>
                    <span className="text-stone-900">25%</span>
                  </div>
                  <div className="h-1.5 bg-stone-100 rounded-full overflow-hidden">
                    <div className="h-full w-[25%] bg-brand-primary/40" />
                  </div>
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-stone-100">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-stone-400 mb-4">Dominant Elements</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-stone-100 rounded-lg text-[10px] font-bold text-stone-600 uppercase tracking-widest border border-stone-200">Fire</span>
                  <span className="px-3 py-1 bg-stone-100 rounded-lg text-[10px] font-bold text-stone-600 uppercase tracking-widest border border-stone-200">Water</span>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 border-brand-secondary/20 bg-brand-secondary/5">
              <div className="w-10 h-10 bg-brand-secondary/10 rounded-2xl flex items-center justify-center mb-6 text-brand-secondary">
                <Info className="w-5 h-5" />
              </div>
              <h4 className="text-[10px] font-black text-brand-secondary mb-4 uppercase tracking-[0.3em]">Actualization Focus</h4>
              <p className="text-base text-stone-700 leading-relaxed font-black italic">
                "Your chart suggests a path of The Compassionate Leader. Integrating your Aries drive with Pisces empathy is your lifelong mission."
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
