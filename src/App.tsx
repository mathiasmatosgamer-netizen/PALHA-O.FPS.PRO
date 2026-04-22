import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart3, 
  Gamepad2, 
  ShieldCheck, 
  Trash2, 
  Settings, 
  Battery, 
  Cpu, 
  Zap 
} from 'lucide-react';
import { AppTab, SystemStats } from './types';
import Dashboard from './components/Dashboard';
import GameBooster from './components/GameBooster';
import Cleaner from './components/Cleaner';
import Security from './components/Security';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [stats, setStats] = useState<SystemStats>({
    ram: { used: 4.2, total: 8, percentage: 52 },
    cpu: { load: 24, temp: 42 },
    battery: { level: 85, isCharging: false, temp: 36 },
    storage: { used: 64, total: 128, percentage: 50 },
  });

  // Simulate real-time stats flux
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        cpu: { 
          load: Math.min(100, Math.max(5, prev.cpu.load + (Math.random() * 10 - 5))),
          temp: Math.min(80, Math.max(30, prev.cpu.temp + (Math.random() * 2 - 1)))
        }
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const tabs = [
    { id: 'dashboard' as const, icon: BarChart3, label: 'Stats' },
    { id: 'games' as const, icon: Gamepad2, label: 'Boost' },
    { id: 'cleaner' as const, icon: Trash2, label: 'Clean' },
    { id: 'security' as const, icon: ShieldCheck, label: 'Security' },
  ];

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#05070A] relative overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 grid-dots pointer-events-none" />

      {/* Header */}
      <header className="p-8 flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-[#3B82F6] rounded-[4px] rotate-45 shadow-[0_0_10px_#3B82F6]" />
          <h1 className="text-2xl font-extrabold tracking-tighter text-white">
            NEXUS<span className="text-[#3B82F6]">BOOST</span>
          </h1>
        </div>
        <button className="p-2 rounded-full hover:bg-white/5 transition-colors">
          <Settings className="w-6 h-6 text-[#94A3B8]" />
        </button>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto px-6 py-2 pb-28 relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {activeTab === 'dashboard' && <Dashboard stats={stats} />}
            {activeTab === 'games' && <GameBooster />}
            {activeTab === 'cleaner' && <Cleaner />}
            {activeTab === 'security' && <Security />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Bar (Thematic Status Bar) */}
      <div className="fixed bottom-6 left-6 right-6 max-w-md mx-auto z-20">
        <nav className="bg-[#0F172A]/80 backdrop-blur-xl border border-[#1E293B] rounded-[20px] h-20 flex items-center justify-around px-4 shadow-2xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="relative flex flex-col items-center justify-center p-2 group transition-all"
              >
                <div
                  className={`transition-all duration-300 ${
                    isActive ? 'text-[#3B82F6]' : 'text-[#64748B]'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5px]' : 'stroke-2'}`} />
                </div>
                <span className={`text-[9px] uppercase tracking-widest font-black mt-1 transition-all ${
                  isActive ? 'text-[#FFFFFF] opacity-100' : 'text-[#64748B] opacity-0 h-0 w-0 overflow-hidden'
                }`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
