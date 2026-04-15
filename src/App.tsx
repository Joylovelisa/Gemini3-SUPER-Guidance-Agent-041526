import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { BentoLayout } from './components/BentoLayout';
import { Header } from './components/Header';
import { Studio } from './components/Studio';
import { Stage } from './components/Stage';
import { Monitor } from './components/Monitor';
import { AppState, LogEntry, WorkflowStep, ThemeStyle, Language } from './types';
import { Toaster } from './components/ui/sonner';
import confetti from 'canvas-confetti';

interface AppContextType {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  logs: LogEntry[];
  addLog: (level: LogEntry['level'], message: string) => void;
  workflow: WorkflowStep[];
  setWorkflow: React.Dispatch<React.SetStateAction<WorkflowStep[]>>;
  isExecuting: boolean;
  setIsExecuting: React.Dispatch<React.SetStateAction<boolean>>;
  abortController: React.MutableRefObject<AbortController | null>;
}

export const AppContext = createContext<AppContextType | null>(null);

export default function App() {
  const [state, setState] = useState<AppState>({
    language: 'zh-TW',
    theme: 'light',
    flowerStyle: 'sakura',
    summaryConfig: {
      model: 'gemini-2.5-flash',
      temperature: 0.7,
      systemInstruction: 'You are a regulatory expert summary agent. Provide a 2000-3000 word markdown summary.',
    },
    vizConfig: {
      model: 'gemini-2.5-flash',
      temperature: 0.4,
      systemInstruction: 'You are a visualization engineer. Create complex prompts for infographics.',
    },
    skillConfig: {
      model: 'gemini-2.5-flash',
      temperature: 0.5,
      systemInstruction: 'You are a meta-prompting expert. Create and evolve skill.md protocols.',
    },
  });

  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [workflow, setWorkflow] = useState<WorkflowStep[]>([
    { id: 'summary', name: 'Summary Agent', status: 'idle' },
    { id: 'infographic', name: 'Infographic Agent', status: 'idle' },
    { id: 'skill', name: 'Skill Meta Agent', status: 'idle' },
    { id: 'usecases', name: 'Use Case Agent', status: 'idle' },
  ]);
  const [isExecuting, setIsExecuting] = useState(false);
  const abortController = useRef<AbortController | null>(null);

  const addLog = (level: LogEntry['level'], message: string) => {
    setLogs(prev => [{
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
      level,
      message,
    }, ...prev].slice(0, 100));
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
    document.body.setAttribute('data-flower', state.flowerStyle);
  }, [state.theme, state.flowerStyle]);

  return (
    <AppContext.Provider value={{
      state, setState, logs, addLog, workflow, setWorkflow, isExecuting, setIsExecuting, abortController
    }}>
      <div className="min-h-screen bg-background text-foreground font-sans transition-colors duration-300">
        <div className="max-w-[1600px] mx-auto p-4 md:p-6 space-y-6">
          <Header />
          <BentoLayout>
            <Studio />
            <Stage />
            <Monitor />
          </BentoLayout>
        </div>
        <Toaster />
      </div>
    </AppContext.Provider>
  );
}
