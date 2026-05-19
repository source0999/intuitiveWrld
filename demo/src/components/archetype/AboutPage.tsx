import { Layout } from './Layout';
import { motion } from 'motion/react';
import { ShieldCheck, Database, Brain, Sparkles } from 'lucide-react';

export default function AboutPage() {
  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-16 pb-20">
        <header className="space-y-4 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-900/5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-stone-500 border border-stone-200">
            <Sparkles className="w-3 h-3" />
            Core Framework
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-stone-900">The <span className="text-brand-primary">Logic</span> of Intuition</h1>
          <p className="text-xl text-stone-500 italic font-medium max-w-2xl mx-auto">A psychological and tactical approach to archetypal systems.</p>
        </header>

        <section className="space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-12 space-y-8 bg-white/60 border-stone-200"
          >
            <div className="flex items-center gap-4 text-brand-primary border-b border-stone-100 pb-6">
              <Database className="w-8 h-8" />
              <h2 className="text-3xl font-black tracking-tight">Methodology</h2>
            </div>
            <div className="space-y-6">
              <p className="text-stone-600 leading-relaxed font-bold italic text-lg">
                "Intuitive Wrld leverages established archetypal frameworks to provide a mirror for self-actualization. We utilize high-fidelity reference data based on precise astronomical ephemeris and classical calculation methods."
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
                <div className="p-6 rounded-[2rem] bg-stone-50 border border-stone-100 italic">
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-2">Astrology</p>
                  <p className="text-xs text-stone-500 font-bold leading-relaxed">Placidus house system & Western Tropical zodiac frameworks.</p>
                </div>
                <div className="p-6 rounded-[2rem] bg-stone-50 border border-stone-100 italic">
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-secondary mb-2">Human Design</p>
                  <p className="text-xs text-stone-500 font-bold leading-relaxed">Standard iChing, Kabbalah, and Astrology synthesis mechanics.</p>
                </div>
                <div className="p-6 rounded-[2rem] bg-stone-50 border border-stone-100 italic">
                  <p className="text-[10px] font-black uppercase tracking-widest text-brand-primary mb-2">Numerology</p>
                  <p className="text-xs text-stone-500 font-bold leading-relaxed">Pythagorean Life Path reduction for frequency analysis.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-12 space-y-8 bg-brand-primary/[0.03] border-brand-primary/10"
          >
            <div className="flex items-center gap-4 text-brand-primary border-b border-brand-primary/10 pb-6">
              <ShieldCheck className="w-8 h-8" />
              <h2 className="text-3xl font-black tracking-tight text-stone-900">Sovereignty First</h2>
            </div>
            <div className="space-y-6">
              <p className="text-stone-700 leading-relaxed font-black italic text-2xl">
                "We reject deterministic fortune telling. Archetypes are not shackles; they are maps to help you navigate your unique psyche."
              </p>
              <div className="p-8 rounded-[2.5rem] bg-white/60 border border-white/80 shadow-sm">
                <p className="text-sm text-stone-600 font-bold leading-relaxed">
                  Our philosophy is grounded in <strong>Sovereignty</strong>: you are the final authority on your life. These systems are used as reflective tools, not fate engines. Choice is the primary mechanical function of the human experience.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-12 space-y-8 bg-brand-secondary/[0.03] border-brand-secondary/10"
          >
            <div className="flex items-center gap-4 text-brand-secondary border-b border-brand-secondary/10 pb-6">
              <Brain className="w-8 h-8" />
              <h2 className="text-3xl font-black tracking-tight text-stone-900">Future Horizon</h2>
            </div>
            <div className="space-y-4">
              <p className="text-lg text-stone-600 font-black uppercase tracking-tight text-opacity-80">
                Plans are underway to integrate live ephemeris feeds and generative AI analysis that synthesizes all three archetypes into a single "Self-Actualization Protocol."
              </p>
              <div className="inline-flex px-4 py-2 bg-brand-secondary/10 text-brand-secondary rounded-full text-[10px] font-black uppercase tracking-widest">
                Development Roadmap: Active
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </Layout>
  );
}

