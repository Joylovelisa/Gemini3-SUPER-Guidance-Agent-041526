
export type Language = 'en' | 'zh-TW';

export type ThemeStyle = 
  | 'sakura' | 'rose' | 'lotus' | 'lavender' | 'sunflower' 
  | 'orchid' | 'tulip' | 'lily' | 'daisy' | 'peony' 
  | 'hibiscus' | 'marigold' | 'jasmine' | 'camellia' | 'magnolia' 
  | 'violet' | 'poppy' | 'bluebell' | 'dahlia' | 'wisteria';

export interface ModelConfig {
  model: string;
  temperature: number;
  systemInstruction: string;
}

export interface AppState {
  language: Language;
  theme: 'light' | 'dark';
  flowerStyle: ThemeStyle;
  summaryConfig: ModelConfig;
  vizConfig: ModelConfig;
  skillConfig: ModelConfig;
}

export interface WorkflowStep {
  id: string;
  name: string;
  status: 'idle' | 'loading' | 'success' | 'error' | 'cancelled';
  result?: string;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  level: 'info' | 'success' | 'error' | 'warning';
  message: string;
}
