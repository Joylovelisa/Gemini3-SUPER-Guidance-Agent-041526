import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { LiveLog } from './LiveLog';
import { SkillImprover } from './SkillImprover';
import { Activity, Zap, ShieldCheck, Bug } from 'lucide-react';
import { motion } from 'framer-motion';

export function Monitor() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { state } = context;

  const wowModules = [
    { id: 'pathway', name: 'Predictive Pathway', icon: Zap, color: 'text-yellow-500' },
    { id: 'harmonizer', name: 'Semantic Harmonizer', icon: ShieldCheck, color: 'text-green-500' },
    { id: 'debugger', name: 'NC Auto-Debugger', icon: Bug, color: 'text-red-500' },
  ];

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* WOW Modules */}
      <div className="glass rounded-xl p-4 flex flex-col gap-3 shadow-sm">
        <div className="card-title">
          WOW MODULES <span>ACTIVE</span>
        </div>
        <div className="space-y-2">
          {wowModules.map((mod) => (
            <motion.div
              key={mod.id}
              whileHover={{ x: 4 }}
              className="flex items-center justify-between p-2.5 rounded-lg bg-surface/50 border border-border/30 hover:bg-secondary/20 cursor-pointer transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <mod.icon className={`w-3.5 h-3.5 ${mod.color}`} />
                <span className="text-[10px] font-bold uppercase tracking-wider">{mod.name}</span>
              </div>
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Skill Improver */}
      <SkillImprover />

      {/* Live Log */}
      <div className="glass rounded-xl p-4 flex flex-col gap-3 shadow-sm flex-1 overflow-hidden">
        <div className="card-title">
          LIVE AGENT MONITOR <span>LOGS</span>
        </div>
        <LiveLog />
      </div>
    </div>
  );
}
