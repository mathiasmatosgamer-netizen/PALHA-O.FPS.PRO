import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, Plus, Zap, Activity, Info, X } from 'lucide-react';
import { Game } from '../types';

const INITIAL_GAMES: Game[] = [
  { id: '1', name: 'Free Fire', icon: '🔥', lastPlayed: '2h ago', optimized: true, fps: 60 },
  { id: '2', name: 'PUBG Mobile', icon: '🪂', lastPlayed: '5h ago', optimized: false, fps: 45 },
  { id: '3', name: 'Genchin Impact', icon: '✨', lastPlayed: 'Yesterday', optimized: false, fps: 30 },
  { id: '4', name: 'Asphalt 9', icon: '🏎️', lastPlayed: '3 days ago', optimized: true, fps: 60 },
];

export default function GameBooster() {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [isBoosting, setIsBoosting] = useState(false);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const handleBoost = (gameId: string) => {
    setIsBoosting(true);
    setTimeout(() => {
      setGames(prev => prev.map(g => g.id === gameId ? { ...g, optimized: true, fps: 60 } : g));
      setIsBoosting(false);
      setSelectedGame(null);
    }, 3000);
  };

  return (
    <div className="space-y-6 h-full pb-8">
      {/* Game Grid */}
      <div className="grid grid-cols-2 gap-4">
        {games.map((game, i) => (
          <motion.button
            key={game.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => setSelectedGame(game)}
            className="p-5 theme-inner-card relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-3 opacity-20 transition-opacity group-hover:opacity-100">
              <Zap className={`w-5 h-5 ${game.optimized ? 'text-[#3B82F6]' : 'text-[#64748B]'}`} fill={game.optimized ? 'currentColor' : 'none'} />
            </div>
            
            <div className="text-5xl mb-3 flex justify-center">{game.icon}</div>
            <div className="font-bold text-base tracking-tight text-center text-white">{game.name}</div>
            <div className="text-[10px] text-[#94A3B8] text-center mt-1 uppercase font-black tracking-widest">
              {game.fps} FPS
            </div>
            
            {game.optimized && (
              <div className="mt-3 h-1 bg-[#3B82F6]/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  className="h-full bg-[#3B82F6]" 
                />
              </div>
            )}
          </motion.button>
        ))}

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="p-5 bg-transparent border-2 border-dashed border-[#1E293B] rounded-[24px] flex flex-col items-center justify-center gap-3 group transition-colors hover:border-[#3B82F6]/50"
        >
          <div className="w-12 h-12 rounded-full bg-[#0F172A] border border-[#1E293B] flex items-center justify-center text-[#64748B] group-hover:text-[#3B82F6] transition-colors">
            <Plus size={24} />
          </div>
          <span className="text-[10px] uppercase font-black tracking-widest text-[#94A3B8]">Add Game</span>
        </motion.button>
      </div>

      {/* Stats Summary */}
      <div className="p-6 theme-inner-card space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse shadow-[0_0_8px_#10B981]" />
          <h3 className="font-extrabold text-[10px] uppercase tracking-[0.3em] text-[#94A3B8]">Performance Engine</h3>
        </div>
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-1">
            <div className="text-[10px] text-[#64748B] uppercase font-black tracking-widest">Latency</div>
            <div className="text-2xl font-black text-[#10B981] tracking-tighter italic">24ms</div>
          </div>
          <div className="space-y-1 text-right">
            <div className="text-[10px] text-[#64748B] uppercase font-black tracking-widest">FPS Limit</div>
            <div className="text-2xl font-black text-[#3B82F6] tracking-tighter italic">120 Hz</div>
          </div>
        </div>
      </div>

      {/* Boost Modal */}
      <AnimatePresence>
        {selectedGame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#05070A]/90 backdrop-blur-md"
          >
            <motion.div
              layoutId={`modal-${selectedGame.id}`}
              className="w-full max-w-sm theme-card bg-[#0F172A] p-10 relative overflow-hidden shadow-[0_0_100px_rgba(59,130,246,0.1)]"
            >
              <button 
                onClick={() => setSelectedGame(null)}
                className="absolute top-8 right-8 text-[#64748B] hover:text-white transition-colors"
              >
                <X size={28} />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="bg-[#1E293B] p-8 rounded-[32px] mb-6 shadow-xl border border-white/5">
                  <div className="text-7xl">{selectedGame.icon}</div>
                </div>
                <h2 className="text-3xl font-black mb-2 text-white italic">{selectedGame.name}</h2>
                <p className="text-xs text-[#64748B] mb-10 uppercase tracking-widest font-bold">Priority Optimization</p>

                <div className="w-full space-y-5 mb-10">
                  {[
                    { label: 'RAM Purge', status: isBoosting ? 'Active' : 'Standby' },
                    { label: 'Network Bridge', status: isBoosting ? 'Optimizing' : 'Standby' },
                    { label: 'Thermal Guard', status: isBoosting ? 'Monitoring' : 'Standby' },
                  ].map((item, i) => (
                    <div key={item.label} className="flex justify-between items-center text-[10px]">
                      <span className="text-[#94A3B8] font-black uppercase tracking-[0.2em]">{item.label}</span>
                      <span className={`font-bold tracking-widest ${isBoosting ? 'text-[#3B82F6]' : 'text-[#64748B]'}`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isBoosting}
                  onClick={() => handleBoost(selectedGame.id)}
                  className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.3em] text-xs transition-all ${
                    isBoosting 
                    ? 'bg-[#1E293B] text-[#64748B] cursor-wait' 
                    : 'theme-button hover:brightness-110'
                  }`}
                >
                  {isBoosting ? 'BOOSTING...' : 'INITIALIZE BOOST'}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
