import React from 'react';
import { motion } from 'motion/react';
import { Cpu, MemoryStick as Memory, Battery, HardDrive, Thermometer, ShieldAlert } from 'lucide-react';
import { SystemStats } from '../types';

interface DashboardProps {
  stats: SystemStats;
}

export default function Dashboard({ stats }: DashboardProps) {
  return (
    <div className="space-y-8 h-full flex flex-col items-center">
      {/* Top Health Status (Radial Stat) */}
      <section className="relative flex flex-col items-center py-4">
        <div className="relative w-64 h-64 flex items-center justify-center rounded-full border-[12px] border-[#1E293B] radial-stats-bg">
          <svg className="absolute inset-[-12px] w-[calc(100%+24px)] h-[calc(100%+24px)] transform -rotate-90 pointer-events-none">
            <motion.circle
              cx="134"
              cy="134"
              r="128"
              stroke="#3B82F6"
              fill="transparent"
              strokeWidth="12"
              strokeDasharray="804.25"
              initial={{ strokeDashoffset: 804.25 }}
              animate={{ strokeDashoffset: 804.25 - (804.25 * 92) / 100 }}
              strokeLinecap="round"
            />
          </svg>
          <div className="flex flex-col items-center justify-center text-center z-10">
            <span className="text-xs text-[#94A3B8] uppercase tracking-[0.2em] font-bold mb-1">
              Health Score
            </span>
            <span className="text-7xl font-extrabold text-white leading-none">
              92
            </span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 px-12 py-4 theme-button text-sm uppercase tracking-widest"
        >
          Boost System
        </motion.button>
      </section>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 gap-4 w-full">
        {[
          { label: 'CPU Temp', value: `${stats.cpu.temp}°C`, icon: Cpu, color: 'text-[#F59E0B]', bg: 'bg-[#F59E0B]/10' },
          { label: 'Storage', value: `${stats.storage.total - stats.storage.used}GB Free`, icon: HardDrive, color: 'text-[#3B82F6]', bg: 'bg-[#3B82F6]/10' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 theme-inner-card flex items-center gap-4"
          >
            <div className={`p-3 rounded-xl ${item.bg} ${item.color}`}>
              <item.icon size={24} />
            </div>
            <div>
              <div className="text-[10px] text-[#94A3B8] font-bold tracking-widest uppercase mb-1">
                {item.label}
              </div>
              <div className="text-lg font-bold text-white tracking-tight">
                {item.value}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Progress Bar Item */}
      <div className="w-full theme-inner-card p-6 mt-auto">
        <div className="flex justify-between items-end mb-3">
          <div>
            <div className="text-[10px] text-[#94A3B8] font-bold tracking-widest uppercase mb-1">Memory Optimization</div>
            <div className="text-sm font-bold text-white">RAM Usage: {Math.round(stats.ram.percentage)}%</div>
          </div>
          <div className="text-[10px] font-mono text-[#3B82F6] font-bold">STABLE</div>
        </div>
        <div className="w-full h-2 bg-[#0F172A] rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${stats.ram.percentage}%` }}
            className="h-full bg-[#3B82F6] rounded-full" 
          />
        </div>
      </div>
    </div>
  );
}
