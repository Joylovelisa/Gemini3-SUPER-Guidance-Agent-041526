import React from 'react';

export function BentoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[250px_1fr_250px] gap-3 h-full p-3 overflow-hidden">
      {/* Left Column: Studio */}
      <div className="flex flex-col gap-3 h-full overflow-hidden">
        {React.Children.toArray(children)[0]}
      </div>
      
      {/* Middle Column: Stage */}
      <div className="flex flex-col gap-3 h-full overflow-hidden">
        {React.Children.toArray(children)[1]}
      </div>
      
      {/* Right Column: Monitor */}
      <div className="flex flex-col gap-3 h-full overflow-hidden">
        {React.Children.toArray(children)[2]}
      </div>
    </div>
  );
}
