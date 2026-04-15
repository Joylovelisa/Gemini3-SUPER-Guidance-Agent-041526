import React, { useState, useContext } from 'react';
import { AppContext } from '../App';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Wand2, History, ChevronRight, Sparkles } from 'lucide-react';
import { generateContent } from '../lib/gemini';
import { motion, AnimatePresence } from 'framer-motion';

export function SkillImprover() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { state, addLog, abortController } = context;

  const [doc, setDoc] = useState('');
  const [skill, setSkill] = useState('');
  const [improvedSkill, setImprovedSkill] = useState('');
  const [isImproving, setIsImproving] = useState(false);

  const improveSkill = async () => {
    if (!doc || !skill) {
      addLog('error', 'Please provide both a document and a skill.md file.');
      return;
    }

    setIsImproving(true);
    abortController.current = new AbortController();
    const signal = abortController.current.signal;
    addLog('info', 'Skill Improver started: Evolving prompt protocol...');

    try {
      const result = await generateContent(
        `Document: ${doc}\n\nOriginal Skill: ${skill}\n\nImprove this skill.md and add 3 additional WOW features. Return the full improved skill.md.`,
        { ...state.skillConfig, signal }
      );
      setImprovedSkill(result || '');
      addLog('success', 'Skill evolved successfully with 3 new WOW features.');
    } catch (error: any) {
      if (error.name === 'AbortError') {
        addLog('warning', 'Skill improvement stopped by user.');
      } else {
        addLog('error', `Skill improvement failed: ${error.message}`);
      }
    } finally {
      setIsImproving(false);
      abortController.current = null;
    }
  };

  const stopImprovement = () => {
    if (abortController.current) {
      abortController.current.abort();
    }
  };

  return (
    <div className="glass rounded-xl p-4 flex flex-col gap-3 shadow-sm">
      <div className="card-title">
        SKILL META-MANAGER <span>SKILL.MD</span>
      </div>
      
      <div className="space-y-2">
        <Textarea 
          placeholder="Paste document here..." 
          className="text-[10px] min-h-[50px] bg-surface/50 border border-border/30 rounded-lg p-2 resize-none"
          value={doc}
          onChange={(e) => setDoc(e.target.value)}
        />
        <Textarea 
          placeholder="Paste skill.md here..." 
          className="text-[10px] min-h-[50px] bg-surface/50 border border-border/30 rounded-lg p-2 resize-none"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />
      </div>

      <div className="flex gap-2">
        {isImproving ? (
          <Button 
            variant="destructive" 
            size="sm" 
            className="w-full text-white font-bold text-[10px] h-8 rounded-lg shadow-sm uppercase tracking-wider"
            onClick={stopImprovement}
          >
            <History className="w-3 h-3 animate-spin mr-2" />
            Stop
          </Button>
        ) : (
          <Button 
            variant="default" 
            size="sm" 
            className="w-full bg-accent hover:bg-accent/90 text-white font-bold text-[10px] h-8 rounded-lg shadow-sm uppercase tracking-wider"
            onClick={improveSkill}
            disabled={isImproving}
          >
            <Sparkles className="w-3 h-3 mr-2" />
            Evolve Skill
          </Button>
        )}
      </div>

      <AnimatePresence>
        {improvedSkill && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-bold uppercase text-accent">Improved Protocol</span>
              <button className="text-[9px] font-bold uppercase text-muted hover:text-accent transition-colors">Apply</button>
            </div>
            <div className="bg-surface/50 p-2 rounded-lg border border-border/30 text-[9px] font-mono max-h-[120px] overflow-y-auto">
              {improvedSkill}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-2 space-y-2">
        <div className="text-[9px] text-muted font-bold uppercase tracking-wider">Use Cases</div>
        <div className="bg-surface border border-border/30 rounded p-1.5 text-[9px] font-medium cursor-pointer hover:bg-secondary/20 transition-colors">01. EU-MDR Technical File Review</div>
        <div className="bg-surface border border-border/30 rounded p-1.5 text-[9px] font-medium cursor-pointer hover:bg-secondary/20 transition-colors">02. ISO 14971 Risk Analysis</div>
      </div>
    </div>
  );
}
