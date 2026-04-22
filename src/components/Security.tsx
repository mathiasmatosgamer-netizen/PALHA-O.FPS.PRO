import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, ShieldAlert, Lock, Fingerprint, Eye, EyeOff, CheckCircle, Shield } from 'lucide-react';

export default function Security() {
  const [isScanning, setIsScanning] = useState(false);
  const [threatLevel, setThreatLevel] = useState<'safe' | 'warning' | 'danger'>('safe');
  const [results, setResults] = useState<{ id: string; title: string; status: string; ok: boolean }[]>([
    { id: '1', title: 'Malware Database', status: 'Updated', ok: true },
    { id: '2', title: 'Payment Protection', status: 'Active', ok: true },
    { id: '3', title: 'Suspicious Apps', status: '1 Detected', ok: false },
    { id: '4', title: 'Wi-Fi Network', status: 'Encrypted', ok: true },
    { id: '5', title: 'Private Permissions', status: '2 High Risk', ok: false },
  ]);

  const startScan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setThreatLevel('safe');
      setResults(prev => prev.map(r => ({ ...r, ok: true, status: 'Verified' })));
    }, 5000);
  };

  return (
    <div className="space-y-6 h-full pb-8">
      {/* Security Shield */}
      <section className="relative flex flex-col items-center py-10">
        <div className="relative">
          <motion.div
            animate={isScanning ? { scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
            className={`absolute inset-[-40px] rounded-full blur-[60px] ${
              threatLevel === 'safe' ? 'bg-[#3B82F6]/20' : 'bg-amber-500/20'
            }`}
          />
          
          <div className={`relative w-44 h-44 rounded-full bg-[#0F172A] border-4 flex items-center justify-center transition-colors shadow-2xl ${
            threatLevel === 'safe' ? 'border-[#3B82F6]/30' : 'border-amber-500/30'
          }`}>
            <AnimatePresence mode="wait">
              <motion.div
                key={threatLevel + isScanning}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.5 }}
              >
                {isScanning ? (
                  <Shield className="w-20 h-20 text-[#3B82F6] animate-pulse" />
                ) : threatLevel === 'safe' ? (
                  <ShieldCheck className="w-20 h-20 text-[#3B82F6]" />
                ) : (
                  <ShieldAlert className="w-20 h-20 text-amber-500" />
                )}
              </motion.div>
            </AnimatePresence>
            
            {isScanning && (
              <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <motion.circle
                  cx="88"
                  cy="88"
                  r="84" 
                  stroke="currentColor"
                  fill="transparent"
                  strokeWidth="4"
                  className="text-[#3B82F6]"
                  strokeDasharray="527"
                  animate={{ strokeDashoffset: [527, 0] }}
                  transition={{ duration: 5, ease: "linear" }}
                />
              </svg>
            )}
          </div>
        </div>

        <div className="mt-8 text-center">
          <h2 className={`text-2xl font-black uppercase tracking-tighter italic ${threatLevel === 'safe' ? 'text-white' : 'text-amber-500'}`}>
            {isScanning ? 'System Protocol' : threatLevel === 'safe' ? 'Network Secured' : 'Anomaly Detected'}
          </h2>
          <p className="text-[#64748B] text-[10px] font-black mt-2 uppercase tracking-[0.4em]">
            {isScanning ? 'Executing Security Audit...' : 'Nexus Core: Operational'}
          </p>
        </div>
      </section>

      {/* Security Status List */}
      <div className="space-y-4">
        {results.map((res, i) => (
          <motion.div
            key={res.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-5 theme-inner-card flex items-center justify-between border-l-[6px] ${
              res.ok ? 'border-l-[#3B82F6]' : 'border-l-amber-500'
            }`}
          >
            <div className="flex items-center gap-5">
              <div className={`p-2.5 rounded-xl bg-[#0F172A] border border-[#1E293B] ${res.ok ? 'text-[#3B82F6]' : 'text-amber-500'}`}>
                {res.ok ? <Lock size={20} /> : <EyeOff size={20} />}
              </div>
              <div className="font-bold text-sm text-white">{res.title}</div>
            </div>
            <div className={`text-[10px] font-black uppercase tracking-[0.2em] ${res.ok ? 'text-[#64748B]' : 'text-amber-500'}`}>
              {res.status}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={startScan}
        disabled={isScanning}
        className="w-full py-5 rounded-[20px] bg-[#1E293B] border border-[#1E293B] font-black uppercase tracking-[0.3em] text-[10px] hover:border-[#3B82F6]/50 transition-all text-[#3B82F6] hover:bg-[#3B82F6]/5 shadow-xl"
      >
        {isScanning ? 'SCANNING DATABASE...' : 'START SYSTEM AUDIT'}
      </motion.button>
    </div>
  );
}
