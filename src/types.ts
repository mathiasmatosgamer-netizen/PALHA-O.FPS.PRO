export type AppTab = 'dashboard' | 'games' | 'cleaner' | 'security' | 'stats';

export interface Game {
  id: string;
  name: string;
  icon: string;
  lastPlayed: string;
  optimized: boolean;
  fps: number;
}

export interface ScanResult {
  id: string;
  type: 'junk' | 'cache' | 'large_file' | 'malware' | 'permission';
  title: string;
  description: string;
  size?: string;
  severity: 'low' | 'medium' | 'high';
}

export interface SystemStats {
  ram: {
    used: number;
    total: number;
    percentage: number;
  };
  cpu: {
    load: number;
    temp: number;
  };
  battery: {
    level: number;
    isCharging: boolean;
    temp: number;
  };
  storage: {
    used: number;
    total: number;
    percentage: number;
  };
}
