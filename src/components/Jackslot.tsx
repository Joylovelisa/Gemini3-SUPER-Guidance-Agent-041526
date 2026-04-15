import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../App';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeStyle } from '../types';
import { Button } from './ui/button';
import { Flower } from 'lucide-react';

const FLOWER_STYLES: ThemeStyle[] = [
  'sakura', 'rose', 'lotus', 'lavender', 'sunflower', 
  'orchid', 'tulip', 'lily', 'daisy', 'peony', 
  'hibiscus', 'marigold', 'jasmine', 'camellia', 'magnolia', 
  'violet', 'poppy', 'bluebell', 'dahlia', 'wisteria'
];

export function Jackslot() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { state, setState, addLog } = context;
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayStyle, setDisplayStyle] = useState<ThemeStyle>(state.flowerStyle);

  const spin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    addLog('info', 'Spinning theme slot machine...');

    let count = 0;
    const maxCount = 20;
    const interval = setInterval(() => {
      const randomStyle = FLOWER_STYLES[Math.floor(Math.random() * FLOWER_STYLES.length)];
      setDisplayStyle(randomStyle);
      count++;
      
      if (count >= maxCount) {
        clearInterval(interval);
        setIsSpinning(false);
        setState(prev => ({ ...prev, flowerStyle: randomStyle }));
        addLog('success', `Theme set to: ${randomStyle.toUpperCase()}`);
      }
    }, 100);
  };

  return (
    <div className="flex items-center gap-2 bg-[#f1f2f6] px-3 py-1 rounded-full border border-border/50">
      <div className="min-w-[80px] text-center">
        <AnimatePresence mode="wait">
          <motion.span
            key={displayStyle}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="text-[11px] font-bold uppercase tracking-wider text-accent"
          >
            ✿ {displayStyle}
          </motion.span>
        </AnimatePresence>
      </div>
      <button 
        onClick={spin} 
        disabled={isSpinning}
        className="text-accent hover:scale-110 transition-transform disabled:opacity-50"
      >
        <Flower className={`w-3.5 h-3.5 ${isSpinning ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
}
