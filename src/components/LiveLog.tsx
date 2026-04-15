import React, { useContext, useEffect, useRef } from 'react';
import { AppContext } from '../App';
import { ScrollArea } from './ui/scroll-area';
import { Terminal } from 'lucide-react';

export function LiveLog() {
  const context = useContext(AppContext);
  if (!context) return null;
  const { logs } = context;
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-[#1e272e] text-[#0be881] font-mono p-3 rounded-lg flex-1 text-[10px] overflow-hidden flex flex-col">
      <ScrollArea className="flex-1" ref={scrollRef}>
        <div className="space-y-1">
          {logs.length === 0 && (
            <div className="opacity-50 italic">Waiting for agent activity...</div>
          )}
          {logs.map((log) => (
            <div key={log.id} className="border-l-2 border-[#0be881] pl-2 py-0.5">
              <span className="opacity-70 mr-2">[{log.timestamp.toLocaleTimeString()}]</span>
              <span className={`
                ${log.level === 'info' ? 'text-[#0be881]' : ''}
                ${log.level === 'success' ? 'text-[#0be881]' : ''}
                ${log.level === 'error' ? 'text-[#ff5e57]' : ''}
                ${log.level === 'warning' ? 'text-[#ffd32a]' : ''}
              `}>
                {log.message}
              </span>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
