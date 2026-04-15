import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { ScrollArea } from './ui/scroll-area';
import { Settings2, Cpu, Sparkles, Wand2 } from 'lucide-react';

export function Studio() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { state, setState } = context;

  const updateConfig = (agent: 'summary' | 'viz' | 'skill', field: string, value: any) => {
    setState(prev => ({
      ...prev,
      [`${agent}Config`]: {
        ...prev[`${agent}Config` as keyof typeof prev] as any,
        [field]: value
      }
    }));
  };

  const models = [
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
    { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash' },
    { id: 'gemini-1.5-flash', name: 'Gemini 1.5 Flash' },
    { id: 'gemini-1.5-pro', name: 'Gemini 1.5 Pro' },
  ];

  return (
    <div className="glass rounded-xl p-4 flex flex-col h-full shadow-sm">
      <div className="card-title">
        MODEL STUDIO <span>v2.5</span>
      </div>
      
      <ScrollArea className="flex-1 -mx-4 px-4">
        <Accordion className="w-full">
          {/* Summary Agent */}
          <AccordionItem value="summary" className="border-b border-border/30">
            <AccordionTrigger className="hover:no-underline py-3">
              <div className="flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Summary Agent</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pb-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] text-muted uppercase font-bold">Active Model</Label>
                <Select 
                  value={state.summaryConfig.model} 
                  onValueChange={(v) => updateConfig('summary', 'model', v)}
                >
                  <SelectTrigger className="h-7 text-[10px] bg-surface border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {models.map(m => <SelectItem key={m.id} value={m.id} className="text-[10px]">{m.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <Label className="text-[10px] text-muted uppercase font-bold">Temperature</Label>
                  <span className="text-[10px] font-mono text-accent">{state.summaryConfig.temperature}</span>
                </div>
                <Slider 
                  value={[state.summaryConfig.temperature]} 
                  max={1} 
                  step={0.1} 
                  onValueChange={(v: any) => updateConfig('summary', 'temperature', Array.isArray(v) ? v[0] : v)}
                  className="accent-accent"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] text-muted uppercase font-bold">System Instruction</Label>
                <Textarea 
                  className="text-[10px] min-h-[80px] bg-surface border-border/50 resize-none leading-relaxed"
                  value={state.summaryConfig.systemInstruction}
                  onChange={(e) => updateConfig('summary', 'systemInstruction', e.target.value)}
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Visualization Agent */}
          <AccordionItem value="viz" className="border-b border-border/30">
            <AccordionTrigger className="hover:no-underline py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Visualization Agent</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pb-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] text-muted uppercase font-bold">Active Model</Label>
                <Select 
                  value={state.vizConfig.model} 
                  onValueChange={(v) => updateConfig('viz', 'model', v)}
                >
                  <SelectTrigger className="h-7 text-[10px] bg-surface border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {models.map(m => <SelectItem key={m.id} value={m.id} className="text-[10px]">{m.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <Label className="text-[10px] text-muted uppercase font-bold">Temperature</Label>
                  <span className="text-[10px] font-mono text-accent">{state.vizConfig.temperature}</span>
                </div>
                <Slider 
                  value={[state.vizConfig.temperature]} 
                  max={1} 
                  step={0.1} 
                  onValueChange={(v: any) => updateConfig('viz', 'temperature', Array.isArray(v) ? v[0] : v)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] text-muted uppercase font-bold">System Instruction</Label>
                <Textarea 
                  className="text-[10px] min-h-[80px] bg-surface border-border/50 resize-none leading-relaxed"
                  value={state.vizConfig.systemInstruction}
                  onChange={(e) => updateConfig('viz', 'systemInstruction', e.target.value)}
                />
              </div>
            </AccordionContent>
          </AccordionItem>

          {/* Skill Meta Agent */}
          <AccordionItem value="skill" className="border-none">
            <AccordionTrigger className="hover:no-underline py-3">
              <div className="flex items-center gap-2">
                <Wand2 className="w-3.5 h-3.5 text-accent" />
                <span className="text-[11px] font-bold uppercase tracking-wider">Skill Meta Agent</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4 pb-4">
              <div className="space-y-1.5">
                <Label className="text-[10px] text-muted uppercase font-bold">Active Model</Label>
                <Select 
                  value={state.skillConfig.model} 
                  onValueChange={(v) => updateConfig('skill', 'model', v)}
                >
                  <SelectTrigger className="h-7 text-[10px] bg-surface border-border/50">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {models.map(m => <SelectItem key={m.id} value={m.id} className="text-[10px]">{m.name}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between">
                  <Label className="text-[10px] text-muted uppercase font-bold">Temperature</Label>
                  <span className="text-[10px] font-mono text-accent">{state.skillConfig.temperature}</span>
                </div>
                <Slider 
                  value={[state.skillConfig.temperature]} 
                  max={1} 
                  step={0.1} 
                  onValueChange={(v: any) => updateConfig('skill', 'temperature', Array.isArray(v) ? v[0] : v)}
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-[10px] text-muted uppercase font-bold">System Instruction</Label>
                <Textarea 
                  className="text-[10px] min-h-[80px] bg-surface border-border/50 resize-none leading-relaxed"
                  value={state.skillConfig.systemInstruction}
                  onChange={(e) => updateConfig('skill', 'systemInstruction', e.target.value)}
                />
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </ScrollArea>

      <div className="mt-auto pt-4 border-t border-border/30">
        <Label className="text-[10px] text-muted uppercase font-bold block mb-2">Refinement Mode</Label>
        <div className="flex gap-2">
          <button className="flex-1 bg-surface border border-border/50 rounded py-1.5 text-[10px] font-bold hover:bg-secondary/20 transition-colors uppercase tracking-wider">Predictive</button>
          <button className="flex-1 bg-surface border border-border/50 rounded py-1.5 text-[10px] font-bold hover:bg-secondary/20 transition-colors uppercase tracking-wider">Semantic</button>
        </div>
      </div>
    </div>
  );
}
