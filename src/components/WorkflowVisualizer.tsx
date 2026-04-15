import React, { useContext } from 'react';
import { AppContext } from '../App';
import { motion } from 'framer-motion';
import { Check, Loader2, AlertCircle, XCircle } from 'lucide-react';

export function WorkflowVisualizer() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { workflow } = context;

  return (
    <div className="p-4 relative">
      <div className="flex items-center justify-between relative">
        {/* Connecting Line */}
        <div className="absolute top-[16px] left-[20px] right-[20px] h-[2px] bg-border/50 z-0" />
        
        {workflow.map((step, index) => (
          <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
            <motion.div
              initial={false}
              animate={{
                borderColor: (step.status === 'success' || step.status === 'loading') ? 'var(--sakura-accent)' : 'rgba(248,187,208,0.5)',
                backgroundColor: (step.status === 'success' || step.status === 'loading') ? 'var(--sakura-primary)' : 'var(--surface)',
                color: (step.status === 'success' || step.status === 'loading') ? 'white' : '#636e72'
              }}
              className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-[10px] font-bold shadow-sm"
            >
              {step.status === 'loading' ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                index + 1
              )}
            </motion.div>
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">
              {step.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
