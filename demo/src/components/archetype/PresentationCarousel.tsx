import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, X } from 'lucide-react';

interface Slide {
  title: string;
  description: string;
  focus?: string;
  center?: string;
}

interface PresentationCarouselProps {
  slides: Slide[];
  onComplete: () => void;
}

export function PresentationCarousel({ slides, onComplete }: PresentationCarouselProps) {
  const [current, setCurrent] = useState(0);

  const next = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      onComplete();
    }
  };

  const prev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const slide = slides[current];

  return (
    <div className="fixed inset-0 z-[100] bg-white/95 backdrop-blur-2xl flex items-center justify-center p-6">
      <button 
        onClick={onComplete}
        className="absolute top-8 right-8 p-2 rounded-full bg-stone-900/5 hover:bg-stone-900/10 transition-colors"
      >
        <X className="w-6 h-6 text-stone-800" />
      </button>

      <div className="max-w-2xl w-full">
        <div className="mb-12 flex justify-center gap-2">
          {slides.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === current ? 'w-12 bg-brand-primary' : i < current ? 'w-6 bg-brand-primary/40' : 'w-6 bg-stone-200'
              }`}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.05, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="glass-card text-center p-12 min-h-[400px] flex flex-col justify-center border-white shadow-2xl shadow-stone-200"
          >
            {slide.focus && <span className="text-brand-primary font-mono text-xs uppercase tracking-[0.3em] font-bold mb-4 block">{slide.focus}</span>}
            {slide.center && <span className="text-brand-secondary font-mono text-xs uppercase tracking-[0.3em] font-bold mb-4 block">{slide.center} Center</span>}
            
            <h2 className="text-4xl font-bold mb-6 tracking-tight text-stone-800">{slide.title}</h2>
            <p className="text-xl text-stone-600 leading-relaxed mb-12 max-w-lg mx-auto font-medium">
              {slide.description}
            </p>

            <div className="flex items-center justify-between gap-4">
              <button 
                onClick={prev}
                disabled={current === 0}
                className={`p-4 rounded-full border border-stone-200 transition-colors ${current === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-stone-100'}`}
              >
                <ChevronLeft className="w-6 h-6 text-stone-600" />
              </button>
              
              <button onClick={next} className="btn-primary flex items-center gap-3 group px-8 py-4">
                {current === slides.length - 1 ? 'Finish Journey' : 'Next Transmission'}
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
        
        <div className="mt-8 text-center">
          <button onClick={onComplete} className="text-stone-400 hover:text-brand-primary text-xs uppercase tracking-widest font-bold transition-colors">
            Skip presentation
          </button>
        </div>
      </div>
    </div>
  );
}
