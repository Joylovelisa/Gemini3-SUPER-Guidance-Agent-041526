import React, { useState, useContext, useRef } from 'react';
import { AppContext } from '../App';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ScrollArea } from './ui/scroll-area';
import { WorkflowVisualizer } from './WorkflowVisualizer';
import { Play, Square, Upload, FileText, BarChart3, Code2, Layout, Search } from 'lucide-react';
import { generateContent, searchWeb } from '../lib/gemini';
import ReactMarkdown from 'react-markdown';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';

import { ExecutionInsights } from './ExecutionInsights';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const sampleData = [
  { name: 'FDA', value: 400 },
  { name: 'EMA', value: 300 },
  { name: 'NMPA', value: 200 },
  { name: 'PMDA', value: 278 },
];

const COLORS = ['#f8bbd0', '#ff80ab', '#f48fb1', '#ffab91'];

export function Stage() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { state, addLog, workflow, setWorkflow, isExecuting, setIsExecuting, abortController } = context;

  const [input, setInput] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [results, setResults] = useState<{
    summary?: string;
    infographicPrompt?: string;
    skill?: string;
    useCases?: string;
  }>({});

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        addLog('info', `Image uploaded: ${file.name}`);
      };
      reader.readAsDataURL(file);
    }
  };

  const runWorkflow = async () => {
    if (!input && !image) {
      addLog('error', 'Please provide text or an image input.');
      return;
    }

    setIsExecuting(true);
    abortController.current = new AbortController();
    const signal = abortController.current.signal;

    try {
      // Step 1: Summary Agent
      setWorkflow(prev => prev.map(s => s.id === 'summary' ? { ...s, status: 'loading' } : s));
      addLog('info', 'Summary Agent started: Searching web and analyzing...');
      
      const summary = await searchWeb(
        `Create a comprehensive summary in markdown (2000-3000 words) about: ${input}. Include regulatory insights if applicable.`,
        { ...state.summaryConfig, signal }
      );
      
      setResults(prev => ({ ...prev, summary }));
      setWorkflow(prev => prev.map(s => s.id === 'summary' ? { ...s, status: 'success', result: summary } : s));
      addLog('success', 'Summary Agent completed.');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 }, colors: ['#ff80ab', '#ffffff'] });

      // Step 2: Infographic Agent
      setWorkflow(prev => prev.map(s => s.id === 'infographic' ? { ...s, status: 'loading' } : s));
      addLog('info', 'Infographic Agent started: Designing visual prompts...');
      
      const infographicPrompt = await generateContent(
        `Based on this summary: ${summary}\n\nCreate a comprehensive prompt in markdown (1000-2000 words) that describes 5 WOW infographics. The prompt should include data structures for Recharts.`,
        { ...state.vizConfig, signal }
      );
      
      setResults(prev => ({ ...prev, infographicPrompt }));
      setWorkflow(prev => prev.map(s => s.id === 'infographic' ? { ...s, status: 'success', result: infographicPrompt } : s));
      addLog('success', 'Infographic Agent completed.');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 }, colors: ['#ff80ab', '#ffffff'] });

      // Step 3: Skill Meta Agent
      setWorkflow(prev => prev.map(s => s.id === 'skill' ? { ...s, status: 'loading' } : s));
      addLog('info', 'Skill Meta Agent started: Generating skill.md protocol...');
      
      const skill = await generateContent(
        `Create a skill.md file that defines a protocol for generating 5 similar infographics based on the previous results.`,
        { ...state.skillConfig, signal }
      );
      
      setResults(prev => ({ ...prev, skill }));
      setWorkflow(prev => prev.map(s => s.id === 'skill' ? { ...s, status: 'success', result: skill } : s));
      addLog('success', 'Skill Meta Agent completed.');
      confetti({ particleCount: 40, spread: 50, origin: { y: 0.8 }, colors: ['#ff80ab', '#ffffff'] });

      // Step 4: Use Case Agent
      setWorkflow(prev => prev.map(s => s.id === 'usecases' ? { ...s, status: 'loading' } : s));
      addLog('info', 'Use Case Agent started: Creating real-world scenarios...');
      
      const useCases = await generateContent(
        `Based on this skill: ${skill}\n\nCreate 3 comprehensive use cases and their expected results.`,
        { ...state.skillConfig, signal }
      );
      
      setResults(prev => ({ ...prev, useCases }));
      setWorkflow(prev => prev.map(s => s.id === 'usecases' ? { ...s, status: 'success', result: useCases } : s));
      addLog('success', 'Workflow completed successfully!');
      confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#f8bbd0', '#ff80ab', '#ffffff'] });

    } catch (error: any) {
      if (error.name === 'AbortError') {
        addLog('warning', 'Workflow execution stopped by user.');
        setWorkflow(prev => prev.map(s => s.status === 'loading' ? { ...s, status: 'cancelled' } : s));
      } else {
        addLog('error', `Workflow failed: ${error.message}`);
        setWorkflow(prev => prev.map(s => s.status === 'loading' ? { ...s, status: 'error' } : s));
      }
    } finally {
      setIsExecuting(false);
      abortController.current = null;
    }
  };

  const stopWorkflow = () => {
    if (abortController.current) {
      abortController.current.abort();
    }
  };

  return (
    <div className="flex flex-col gap-3 h-full overflow-hidden">
      {/* Input Section */}
      <div className="glass rounded-xl p-4 flex flex-col gap-3 shadow-sm min-h-[300px]">
        <div className="card-title">
          ANALYSIS STAGE <span>REGULATORY CONTEXT</span>
        </div>
        <div className="relative flex-1">
          <Textarea
            placeholder={state.language === 'en' ? "Paste regulatory description or data here..." : "在此貼上監管描述或數據..."}
            className="h-full bg-surface/50 border border-border/50 rounded-lg p-3 text-[11px] font-medium resize-none focus-visible:ring-accent/30 leading-relaxed"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          {image && (
            <div className="absolute bottom-3 right-3 w-16 h-16 rounded-lg overflow-hidden border-2 border-accent/50 shadow-lg">
              <img src={image} alt="Uploaded" className="w-full h-full object-cover" />
              <button 
                onClick={() => setImage(null)}
                className="absolute top-0 right-0 bg-destructive text-white p-0.5 rounded-bl-lg"
              >
                <Square className="w-2.5 h-2.5 fill-current" />
              </button>
            </div>
          )}
        </div>

        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-border/50 p-3 text-center rounded-lg text-[10px] font-bold text-muted cursor-pointer hover:bg-secondary/10 transition-colors bg-background/50"
        >
          Drag & Drop Image or PDF for Visual Context
        </div>
        <input 
          type="file" 
          ref={fileInputRef} 
          className="hidden" 
          accept="image/*" 
          onChange={handleImageUpload} 
        />

        <div className="flex gap-3 pt-2">
          {isExecuting ? (
            <Button 
              className="bg-destructive hover:bg-destructive/90 text-white font-bold text-[11px] h-10 px-6 rounded-lg shadow-sm flex-1"
              onClick={stopWorkflow}
            >
              <Square className="w-3.5 h-3.5 mr-2 fill-current" />
              {state.language === 'en' ? 'STOP' : '停止'}
            </Button>
          ) : (
            <Button 
              className="bg-accent hover:bg-accent/90 text-white font-bold text-[11px] h-10 px-6 rounded-lg shadow-sm flex-1 uppercase tracking-wider"
              onClick={runWorkflow}
            >
              <Play className="w-3.5 h-3.5 mr-2 fill-current" />
              {state.language === 'en' ? 'START AGENTIC ANALYSIS' : '開始代理分析'}
            </Button>
          )}
        </div>
      </div>

      {/* Execution Pipeline Section */}
      <div className="glass rounded-xl p-4 flex flex-col gap-3 shadow-sm flex-1 overflow-hidden">
        <div className="card-title">
          EXECUTION PIPELINE <span>PHASE 2: VISUALIZATION</span>
        </div>
        
        <WorkflowVisualizer />
        
        {results.summary && <ExecutionInsights />}

        <Tabs defaultValue="summary" className="flex-1 flex flex-col overflow-hidden">
          <TabsList className="grid grid-cols-5 bg-surface/50 border border-border/50 rounded-lg p-1 h-9 mb-3">
            <TabsTrigger value="summary" className="text-[9px] font-bold uppercase rounded-md data-[state=active]:bg-accent data-[state=active]:text-white">Summary</TabsTrigger>
            <TabsTrigger value="infographic" className="text-[9px] font-bold uppercase rounded-md data-[state=active]:bg-accent data-[state=active]:text-white">Viz</TabsTrigger>
            <TabsTrigger value="skill" className="text-[9px] font-bold uppercase rounded-md data-[state=active]:bg-accent data-[state=active]:text-white">Skill</TabsTrigger>
            <TabsTrigger value="usecases" className="text-[9px] font-bold uppercase rounded-md data-[state=active]:bg-accent data-[state=active]:text-white">Cases</TabsTrigger>
            <TabsTrigger value="wow" className="text-[9px] font-bold uppercase rounded-md data-[state=active]:bg-accent data-[state=active]:text-white">WOW</TabsTrigger>
          </TabsList>

          <ScrollArea className="flex-1 bg-surface/30 rounded-lg border border-border/30 p-3">
            <AnimatePresence mode="wait">
              <TabsContent value="summary" className="mt-0 focus-visible:ring-0">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-pink prose-xs dark:prose-invert max-w-none">
                  <ReactMarkdown>{results.summary || (state.language === 'en' ? 'No summary generated yet.' : '尚未生成摘要。')}</ReactMarkdown>
                </motion.div>
              </TabsContent>
              
              <TabsContent value="infographic" className="mt-0 focus-visible:ring-0">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-surface/50 p-3 rounded-lg border border-border/30 h-[180px]">
                      <h4 className="text-[9px] font-bold uppercase mb-2 opacity-50">Regulatory Distribution</h4>
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sampleData}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.05)" />
                          <XAxis dataKey="name" fontSize={8} axisLine={false} tickLine={false} />
                          <YAxis fontSize={8} axisLine={false} tickLine={false} />
                          <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }} />
                          <Bar dataKey="value" fill="var(--sakura-accent)" radius={[2, 2, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="bg-surface/50 p-3 rounded-lg border border-border/30 h-[180px]">
                      <h4 className="text-[9px] font-bold uppercase mb-2 opacity-50">Market Share</h4>
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={sampleData} innerRadius={40} outerRadius={55} paddingAngle={5} dataKey="value">
                            {sampleData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  <div className="prose prose-pink prose-xs dark:prose-invert max-w-none">
                    <ReactMarkdown>{results.infographicPrompt || 'No visualization prompt generated yet.'}</ReactMarkdown>
                  </div>
                </motion.div>
              </TabsContent>

              <TabsContent value="skill" className="mt-0 focus-visible:ring-0">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-pink prose-xs dark:prose-invert max-w-none">
                  <ReactMarkdown>{results.skill || 'No skill protocol generated yet.'}</ReactMarkdown>
                </motion.div>
              </TabsContent>
              
              <TabsContent value="usecases" className="mt-0 focus-visible:ring-0">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="prose prose-pink prose-xs dark:prose-invert max-w-none">
                  <ReactMarkdown>{results.useCases || 'No use cases generated yet.'}</ReactMarkdown>
                </motion.div>
              </TabsContent>
              
              <TabsContent value="wow" className="mt-0 focus-visible:ring-0">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
                  <Layout className="w-10 h-10 mx-auto text-accent opacity-20 mb-3" />
                  <h3 className="text-sm font-bold opacity-50 uppercase tracking-widest">WOW Editorial Report</h3>
                  <p className="text-[10px] opacity-40">Complete executive presentation will appear here.</p>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </ScrollArea>
        </Tabs>
      </div>
    </div>
  );
}

