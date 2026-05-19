import { motion } from 'motion/react';
import { useBirthData } from '../../hooks/useBirthData';
import { CURRENT_ALIGNMENTS, MOON_DATA, DAILY_OVERVIEW } from '../../data/astrologyData';
import { Layout } from './Layout';
import { MapPin, Calendar, Clock, Sparkles, ArrowRight, Moon, Zap, User, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { data } = useBirthData();

  return (
    <Layout>
      <div className="space-y-12 pb-20">
        {/* Hero Section */}
        <header className="space-y-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-brand-primary/10 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-brand-primary border border-brand-primary/10"
          >
            <Sparkles className="w-3 h-3" />
            Archetypal Intelligence
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-stone-900 tracking-tight max-w-3xl leading-[1.1]"
          >
            Sovereign <span className="text-brand-primary">Self-Actualization</span> Dashboard
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-stone-500 text-lg md:text-xl max-w-2xl font-medium leading-relaxed italic"
          >
            Your blueprints for navigating the inner frontier with precision.
          </motion.p>
        </header>

        {/* Top Feature Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Identity Blueprint - Lg Spans 4 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:col-span-4 glass-card p-10 flex flex-col items-center text-center relative"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <User className="w-32 h-32" />
            </div>
            
            <div className="w-20 h-20 bg-stone-100 rounded-3xl flex items-center justify-center mb-6 border border-stone-200">
              <User className="w-10 h-10 text-stone-400" />
            </div>

            <div className="text-[10px] uppercase tracking-[0.3em] text-brand-primary font-black mb-1">Active Profile</div>
            <h2 className="text-3xl font-black text-stone-900 mb-6">{data.name}</h2>
            
            <div className="w-full space-y-3 mb-8">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-stone-400 border-b border-stone-100 pb-2">
                <span>Status</span>
                <span className="text-brand-primary">Ready</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-stone-400">Born</span>
                <span className="text-stone-700">{data.birthDate}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium">
                <span className="text-stone-400">At</span>
                <span className="text-stone-700">{data.birthTime}</span>
              </div>
              <div className="flex justify-between items-center text-sm font-medium text-right">
                <span className="text-stone-400">Coord</span>
                <span className="text-stone-700 truncate max-w-[120px]">{data.birthLocation}</span>
              </div>
            </div>

            <button className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95">
              Refresh Ephemeris
            </button>
          </motion.div>

          {/* Daily Sky Lane - Lg Spans 8 */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Daily Overview Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-10 flex flex-col justify-between border-brand-primary/10 bg-brand-primary/5"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-brand-primary/10 rounded-2xl flex items-center justify-center text-brand-primary">
                    <Zap className="w-5 h-5 fill-current" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Daily Frequency</h3>
                </div>
                <p className="text-2xl font-bold text-stone-900 leading-tight mb-4">
                  {DAILY_OVERVIEW.summary}
                </p>
                <div className="p-4 bg-white/40 rounded-2xl border border-white/60 text-xs text-stone-600 font-bold leading-relaxed italic">
                  {DAILY_OVERVIEW.mechanical_tone}
                </div>
              </div>
              <div className="mt-8 pt-6 border-t border-brand-primary/10 flex justify-between items-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-brand-primary">Focus: {DAILY_OVERVIEW.focus}</span>
                <Sparkles className="w-4 h-4 text-brand-primary opacity-40" />
              </div>
            </motion.div>

            {/* Moon Phase Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-10 flex flex-col justify-between border-brand-secondary/10 bg-brand-secondary/5"
            >
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-brand-secondary/10 rounded-2xl flex items-center justify-center text-brand-secondary">
                    <Moon className="w-5 h-5 fill-current" />
                  </div>
                  <h3 className="text-lg font-black uppercase tracking-tight">Lunar Rhythm</h3>
                </div>
                <div className="flex items-end justify-between mb-4">
                  <div>
                    <p className="text-3xl font-black text-stone-900">{MOON_DATA.phase}</p>
                    <p className="text-sm font-bold text-brand-secondary uppercase tracking-widest">In {MOON_DATA.sign}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-black text-stone-400 uppercase tracking-widest">Illumination</p>
                    <p className="text-2xl font-medium text-stone-800">{MOON_DATA.illumination}</p>
                  </div>
                </div>
                <p className="text-xs text-stone-500 font-medium leading-relaxed italic">{MOON_DATA.energy}</p>
              </div>
              <div className="mt-8 p-4 bg-brand-secondary/10 rounded-2xl border border-brand-secondary/20 text-[10px] items-center gap-2 flex">
                <span className="text-brand-secondary font-black uppercase tracking-widest shrink-0">Action:</span>
                <span className="text-stone-700 font-bold truncate">{MOON_DATA.advice}</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Current Alignments Lane */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-3xl font-black text-stone-900 tracking-tight">Tactical Alignments</h2>
              <p className="text-stone-500 font-medium italic text-sm">Real-time sky context for May 18, 2026</p>
            </div>
            <div className="flex gap-2 p-1 bg-stone-200/50 rounded-2xl border border-stone-300 w-fit">
              <button className="px-5 py-2 bg-white text-stone-900 text-[10px] font-black rounded-xl uppercase tracking-widest shadow-sm">Current</button>
              <button className="px-5 py-2 text-stone-400 text-[10px] font-black rounded-xl uppercase tracking-widest">Upcoming</button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CURRENT_ALIGNMENTS.map((alignment, index) => (
              <motion.div
                key={alignment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card flex flex-col p-8 group hover:bg-white/80 border-stone-200"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm ${
                    index % 3 === 0 ? 'bg-brand-primary/10 text-brand-primary' : 
                    index % 3 === 1 ? 'bg-brand-secondary/10 text-brand-secondary' : 
                    'bg-brand-primary/5 text-stone-600'
                  }`}>
                    {alignment.planet === 'Mars' ? '♂' : alignment.planet === 'Venus' ? '♀' : alignment.planet === 'Mercury' ? '☿' : '♃'}
                  </div>
                  <div>
                    <h4 className="text-xs font-black uppercase tracking-[0.2em] text-stone-400 leading-none mb-1">{alignment.planet}</h4>
                    <p className="text-lg font-black text-stone-800 leading-none">In {alignment.sign}</p>
                  </div>
                </div>

                <p className="text-sm text-stone-600 leading-relaxed font-bold italic mb-8">
                  "{alignment.energy}"
                </p>

                <div className="mt-auto space-y-3">
                  <div className="text-[9px] text-stone-400 uppercase tracking-[0.3em] font-black">Strategic Task</div>
                  <div className="p-4 bg-brand-primary/5 border border-brand-primary/10 rounded-2xl text-[11px] text-stone-700 font-bold leading-relaxed shadow-sm">
                    {alignment.advice}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Major Routes Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
          <Link to="/birthchart" className="glass-card p-10 bg-white/40 border-slate-200 hover:scale-[1.02] active:scale-95 transition-all text-center group">
            <div className="w-16 h-16 bg-brand-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-sm">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-stone-900">Birth Chart</h3>
            <p className="text-sm text-stone-400 font-medium italic mt-2">Archetypal Blueprint</p>
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Explore <ArrowRight className="w-3 h-3" />
            </div>
          </Link>

          <Link to="/humandesign" className="glass-card p-10 bg-white/40 border-slate-200 hover:scale-[1.02] active:scale-95 transition-all text-center group">
            <div className="w-16 h-16 bg-brand-secondary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-secondary group-hover:text-white transition-all duration-500 shadow-sm">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-stone-900">Human Design</h3>
            <p className="text-sm text-stone-400 font-medium italic mt-2">Mechanical Strategy</p>
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-secondary opacity-0 group-hover:opacity-100 transition-opacity">
              Explore <ArrowRight className="w-3 h-3" />
            </div>
          </Link>

          <Link to="/lifepath" className="glass-card p-10 bg-white/40 border-slate-200 hover:scale-[1.02] active:scale-95 transition-all text-center group">
            <div className="w-16 h-16 bg-brand-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all duration-500 shadow-sm">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-stone-900">Life Path</h3>
            <p className="text-sm text-stone-400 font-medium italic mt-2">Frequency Vibration</p>
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-brand-primary opacity-0 group-hover:opacity-100 transition-opacity">
              Explore <ArrowRight className="w-3 h-3" />
            </div>
          </Link>

          <Link to="/about" className="glass-card p-10 bg-white/40 border-slate-200 hover:scale-[1.02] active:scale-95 transition-all text-center group">
            <div className="w-16 h-16 bg-stone-100 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:bg-stone-900 group-hover:text-white transition-all duration-500 shadow-sm">
              <Info className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-stone-900">Framework</h3>
            <p className="text-sm text-stone-400 font-medium italic mt-2">Methodology / Vision</p>
            <div className="mt-6 flex items-center justify-center gap-2 text-[10px] font-black uppercase tracking-widest text-stone-900 opacity-0 group-hover:opacity-100 transition-opacity">
              Read More <ArrowRight className="w-3 h-3" />
            </div>
          </Link>
        </section>
      </div>
    </Layout>
  );
}
