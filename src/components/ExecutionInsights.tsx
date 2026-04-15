import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Globe, CheckCircle2 } from 'lucide-react';

export function ExecutionInsights() {
  return (
    <div className="grid grid-cols-3 gap-3 mb-4">
      <motion.div 
        whileHover={{ y: -2 }}
        className="bg-surface p-3 rounded-lg text-center border-l-4 border-accent shadow-sm"
      >
        <div className="text-base font-extrabold text-accent">98.4%</div>
        <div className="text-[9px] text-muted uppercase font-bold tracking-wider">Quality</div>
      </motion.div>

      <motion.div 
        whileHover={{ y: -2 }}
        className="bg-surface p-3 rounded-lg text-center border-l-4 border-accent shadow-sm"
      >
        <div className="text-base font-extrabold text-accent">GLOBAL</div>
        <div className="text-[9px] text-muted uppercase font-bold tracking-wider">Coverage</div>
      </motion.div>

      <motion.div 
        whileHover={{ y: -2 }}
        className="bg-surface p-3 rounded-lg text-center border-l-4 border-accent shadow-sm"
      >
        <div className="text-base font-extrabold text-accent">A+</div>
        <div className="text-[9px] text-muted uppercase font-bold tracking-wider">Compliance</div>
      </motion.div>
    </div>
  );
}
