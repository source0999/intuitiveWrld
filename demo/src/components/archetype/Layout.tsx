import { ReactNode } from 'react';
import { TopNav } from './TopNav';
import { AccuracyDisclaimer } from './AccuracyDisclaimer';
import { motion } from 'motion/react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-brand-bg text-stone-800 relative overflow-x-hidden flex flex-col">
      {/* Background Visual Tokens */}
      <div className="fixed top-[-10%] left-[-10%] w-[60%] h-[60%] bg-brand-primary/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-brand-secondary/[0.03] rounded-full blur-[150px] pointer-events-none" />
      
      <TopNav />
      
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {children}
        </motion.div>
      </main>
      
      {/* Immersive Footer */}
      <footer className="relative z-20 p-6 md:p-12 mt-auto">
        <div className="max-w-7xl mx-auto space-y-8 border-t border-stone-200 pt-12">
          <div className="flex flex-col md:flex-row justify-between gap-12">
            <div className="max-w-sm space-y-4">
              <div className="text-xl font-black tracking-tight text-stone-900 leading-none">Intuitive Wrld</div>
              <p className="text-xs text-stone-500 font-bold leading-relaxed italic opacity-80 uppercase tracking-widest">
                <AccuracyDisclaimer />
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-primary">Mechanical Docs</div>
                <div className="flex flex-col gap-2">
                  <span className="text-xs text-stone-400 font-bold hover:text-stone-600 transition-colors cursor-default border-b border-transparent w-fit">Ephemeris v4.2</span>
                  <span className="text-xs text-stone-400 font-bold hover:text-stone-600 transition-colors cursor-default border-b border-transparent w-fit">Stability Build</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-stone-900">Current Context</div>
                <div className="text-xs text-stone-400 font-bold leading-none">
                  May 18, 2026 // 23:55 GMT
                </div>
              </div>
            </div>
          </div>
          
          <div className="pt-8 border-t border-stone-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-black uppercase tracking-[0.3em] text-stone-400">
            <div>© 2026 Intuitive Wrld // Sovereign Intelligence</div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
              Pulse: Synced
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
