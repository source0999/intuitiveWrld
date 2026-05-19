import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layout } from './Layout';
import { HUMAN_DESIGN_SLIDES } from '../../data/archetypeData';
import { PresentationCarousel } from './PresentationCarousel';
import { Play, Zap, Shield, Briefcase, Activity } from 'lucide-react';

export default function HumanDesignPage() {
  const [showGuided, setShowGuided] = useState(true);

  const centers = [
    { name: 'Head', defined: false },
    { name: 'Ajna', defined: true },
    { name: 'Throat', defined: true },
    { name: 'G-Center', defined: true },
    { name: 'Heart', defined: false },
    { name: 'Spleen', defined: true },
    { name: 'Sacral', defined: true },
    { name: 'Solar Plexus', defined: true },
    { name: 'Root', defined: false },
  ];

  return (
    <Layout>
      <div className="space-y-12 pb-20">
        <AnimatePresence>
          {showGuided && (
            <PresentationCarousel 
              slides={HUMAN_DESIGN_SLIDES} 
              onComplete={() => setShowGuided(false)} 
            />
          )}
        </AnimatePresence>

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-secondary/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-brand-secondary border border-brand-secondary/10">
              Human Design
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-stone-900 tracking-tight">Mechanical <span className="text-brand-secondary">Strategy</span></h1>
            <p className="text-stone-500 font-medium italic">The unique architecture of your energy system.</p>
          </div>
          <button 
            onClick={() => setShowGuided(true)}
            className="btn-secondary flex items-center gap-2 w-fit px-6"
          >
            <Play className="w-4 h-4 fill-current" />
            Restart Journey
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Content */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-card p-10 bg-brand-primary/[0.03] border-brand-primary/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-primary shadow-sm border border-brand-primary/5">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary leading-none mb-1">Energy Type</h3>
                    <p className="text-3xl font-black text-stone-900">Generator</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">
                    <span>Strategy</span>
                    <span className="text-brand-primary">To Respond</span>
                  </div>
                  <p className="text-sm text-stone-600 font-medium italic bg-white/40 p-4 rounded-2xl border border-white/60">
                    "Your power lies in your response to life's invitations. Wait for the 'Uhn-huh' in your gut before initiating."
                  </p>
                </div>
              </div>

              <div className="glass-card p-10 bg-brand-secondary/[0.03] border-brand-secondary/10">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-brand-secondary shadow-sm border border-brand-secondary/5">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-secondary leading-none mb-1">Inner Authority</h3>
                    <p className="text-3xl font-black text-stone-900">Emotional</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">
                    <span>Mechanism</span>
                    <span className="text-brand-secondary">Solar Plexus Clarity</span>
                  </div>
                  <p className="text-sm text-stone-600 font-medium italic bg-white/40 p-4 rounded-2xl border border-white/60">
                    "Respect the emotional wave. There is no truth in the now — wait for the wave to pass for neutral clarity."
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card p-10 bg-white/60">
              <div className="flex items-center gap-3 mb-8 border-b border-stone-200 pb-6">
                <Zap className="w-6 h-6 text-brand-primary" />
                <h3 className="text-2xl font-black text-stone-900">Defined Centers</h3>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {centers.map(center => (
                  <div 
                    key={center.name} 
                    className={`p-4 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all duration-500 ${
                      center.defined ? 'bg-brand-primary/10 border-brand-primary/20 text-stone-800' : 'bg-transparent border-stone-100 text-stone-300'
                    }`}
                  >
                    <span className={`text-[10px] font-black uppercase tracking-widest text-center ${center.defined ? 'text-brand-primary' : 'text-stone-300'}`}>{center.name}</span>
                    {center.defined ? <Zap className="w-4 h-4 fill-current" /> : <div className="w-4 h-4 rounded-full border border-stone-100" />}
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card p-10 bg-white/60">
              <div className="flex items-center gap-3 mb-8 border-b border-stone-200 pb-6">
                <Briefcase className="w-6 h-6 text-brand-secondary" />
                <h3 className="text-2xl font-black text-stone-900">Active Channels</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-[2rem] bg-brand-primary/5 border border-brand-primary/10 flex gap-6 hover:bg-brand-primary/[0.08] transition-colors group">
                  <div className="text-2xl font-black text-brand-primary font-mono group-hover:scale-110 transition-transform">20-34</div>
                  <div>
                    <p className="text-sm font-black text-stone-900 uppercase tracking-tight">Channel of Charisma</p>
                    <p className="text-xs text-stone-500 mt-1 font-bold italic">"Consistency in action and manifesting through the sacral response."</p>
                  </div>
                </div>
                <div className="p-6 rounded-[2rem] bg-brand-secondary/5 border border-brand-secondary/10 flex gap-6 hover:bg-brand-secondary/[0.08] transition-colors group">
                  <div className="text-2xl font-black text-brand-secondary font-mono group-hover:scale-110 transition-transform">13-33</div>
                  <div>
                    <p className="text-sm font-black text-stone-900 uppercase tracking-tight">Channel of the Prodigal</p>
                    <p className="text-xs text-stone-500 mt-1 font-bold italic">"Collecting and sharing stories for collective growth."</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-card p-10 text-center bg-white/40 border-stone-200">
              <h4 className="text-[10px] font-black text-stone-400 mb-2 uppercase tracking-[0.3em]">Profile</h4>
              <p className="text-5xl font-black text-stone-900">4 / 6</p>
              <p className="text-xs text-brand-primary font-black mt-3 uppercase tracking-[0.2em]">Opportunist Role Model</p>
              <div className="mt-8 pt-8 border-t border-stone-100 text-xs text-stone-500 leading-relaxed text-left font-bold italic">
                "The first 30 years were experimental. You are now in the phase of observation from the roof before stepping down as a realized authority."
              </div>
            </div>

            <div className="glass-card p-10 border-brand-secondary/20 bg-brand-secondary/5">
              <h4 className="text-[10px] font-black text-brand-secondary mb-6 uppercase tracking-[0.3em]">Incarnation Cross</h4>
              <p className="text-xl font-black mb-3 text-stone-900 leading-tight">Right Angle Cross of Sphinx</p>
              <div className="p-4 bg-white/40 rounded-2xl border border-white/60 text-xs text-stone-600 font-bold leading-relaxed italic">
                "You are here to give direction to the collective using your unique perspective of the past and future."
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
