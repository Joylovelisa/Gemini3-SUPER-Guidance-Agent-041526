import React, { useContext } from 'react';
import { AppContext } from '../App';
import { Moon, Sun, Languages } from 'lucide-react';
import { Button } from './ui/button';
import { Jackslot } from './Jackslot';
import { Switch } from './ui/switch';
import { Label } from './ui/label';

export function Header() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { state, setState } = context;

  const toggleTheme = () => {
    setState(prev => ({ ...prev, theme: prev.theme === 'light' ? 'dark' : 'light' }));
  };

  const toggleLanguage = () => {
    setState(prev => ({ ...prev, language: prev.language === 'en' ? 'zh-TW' : 'en' }));
  };

  return (
    <header className="flex items-center justify-between px-5 py-3 bg-surface border-b border-border/50 h-[54px]">
      <div className="flex items-center gap-3">
        <h1 className="text-lg font-extrabold tracking-wider wow-gradient">
          AGENTIC REVIEWER
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <Jackslot />
        
        <button 
          onClick={toggleLanguage}
          className="bg-surface border border-border/50 rounded px-2 py-1 text-[11px] font-medium cursor-pointer hover:bg-secondary/20 transition-colors"
        >
          {state.language === 'en' ? 'EN | 繁中' : '繁中 | EN'}
        </button>

        <Button 
          variant="ghost" 
          size="icon" 
          onClick={toggleTheme} 
          className="rounded-full w-8 h-8 bg-primary/20 hover:bg-primary/30"
        >
          {state.theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </Button>
      </div>
    </header>
  );
}
