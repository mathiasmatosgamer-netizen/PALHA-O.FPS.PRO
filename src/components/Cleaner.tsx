import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, ShieldCheck, Database, FileText, Smartphone, AlertCircle, CheckCircle2 } from 'lucide-react';

export default function Cleaner() {
  const [isScanning, setIsScanning] = useState(false);
  const [isCleaned, setIsCleaned] = useState(false);
  const [junkFound, setJunkFound] = useState<{ id: string; name: string; size: string; icon: any }[]>([
    { id: '1', name: 'System Cache', size: '1.2 GB', icon: Database },
    { id: '2', name: 'Ad Junk', size: '450.2 MB', icon: FileText },
    { id: '3', name: 'Residual Files', size: '89.1 MB', icon: Smartphone },
    { id: '4', name: 'Duplicate Images', size: '1.4 GB', icon: AlertCircle },
  ]);

  const startScan = () => {
    setIsScanning(true);
    setIsCleaned(false);
    setTimeout(() => {
      setIsScanning(false);
    }, 4000);
  };

  const handleClean = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setIsCleaned(true);
      setJunkFound([]);
    }, 3000);
  };

  const totalSize = junkFound.reduce((acc, item) => {
    const val = parseFloat(item.size);
    return acc + (item.size.includes('GB') ? val * 1024 : val);
  }, 0);

  const formattedTotal = totalSize > 1024 
    ? `${(totalSize / 1024).toFixed(1)} GB` 
    : `${totalSize.toFixed(1)} MB`;

  return (
    <div className="space-y-6 h-full relative">
      {/* Hero Cleaner Area */}
      <section className="flex flex-col items-center py-10 relative">
        <div className="relative w-44 h-44 flex items-center justify-center">
          {/* Animated Circles */}
          <motion.div 
            animate={isScanning ? { rotate: 360, scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className={`absolute inset-0 rounded-full border-4 border-dashed ${isScanning ? 'border-[#3B82F6]' : 'border-[#1E293B]'}`}
          />
          <motion.div 
            animate={isScanning ? { rotate: -360 } : {}}
            transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            className={`absolute inset-4 rounded-full border-2 border-dashed ${isScanning ? 'border-[#3B82F6]/40' : 'border-[#1E293B]/40'}`}
          />
          
          <div className={`p-10 rounded-full bg-[#0F172A] border-4 transition-all shadow-2xl ${isCleaned ? 'border-[#10B981] text-[#10B981]' : 'border-[#1E293B] text-[#3B82F6]'}`}>
            {isCleaned ? <CheckCircle2 size={56} /> : <Trash2 size={56} />}
          </div>
        </div>

        <div className="mt-10 text-center">
          {isCleaned ? (
            <>
              <h2 className="text-3xl font-black text-[#10B981] italic tracking-tighter">STORAGE PURGED</h2>
              <p className="text-[#64748B] text-[10px] uppercase tracking-[0.4em] font-black mt-2">Zero Residual Files Detected</p>
            </>
          ) : (
            <>
              <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase">{isScanning ? 'Purging Hub' : 'Analysis Mode'}</h2>
              <p className="text-[#64748B] text-[10px] uppercase tracking-[0.4em] font-black mt-2">
                {junkFound.length > 0 ? `${formattedTotal} Redundant Data identified` : 'Nexus Storage Optimized'}
              </p>
            </>
          )}
        </div>
      </section>

      {/* Junk List */}
      {!isCleaned && (
        <div className="space-y-4">
          {junkFound.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 theme-inner-card flex items-center justify-between group hover:border-[#3B82F6]/50 transition-colors"
            >
              <div className="flex items-center gap-5">
                <div className="p-3 bg-[#0F172A] rounded-xl text-[#3B82F6] border border-[#1E293B]">
                  <item.icon size={24} />
                </div>
                <div>
                  <div className="font-bold text-base tracking-tight text-white">{item.name}</div>
                  <div className="text-[10px] text-[#64748B] uppercase font-black tracking-widest mt-1">Recommended Clean</div>
                </div>
              </div>
              <div className="text-base font-black text-[#E2E8F0] tracking-tighter">{item.size}</div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Action Button */}
      <div className="sticky bottom-0 pb-6 pt-12">
        {!isScanning ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={junkFound.length > 0 ? handleClean : startScan}
            className={`w-full py-5 rounded-[20px] font-black uppercase tracking-[0.3em] text-xs transition-all ${
              junkFound.length > 0
                ? 'theme-button hover:brightness-110'
                : 'bg-[#1E293B] text-[#64748B] border border-white/5 shadow-inner'
            }`}
          >
            {junkFound.length > 0 ? `PURGE ${formattedTotal}` : 'RE-SCAN SYSTEM'}
          </motion.button>
        ) : (
          <div className="w-full py-5 rounded-[20px] bg-[#1E293B] flex items-center justify-center gap-4">
             <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse" />
             <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse [animation-delay:0.2s]" />
             <div className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse [animation-delay:0.4s]" />
             <span className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.3em]">Processing Purge</span>
          </div>
        )}
      </div>
    </div>
  );
}
