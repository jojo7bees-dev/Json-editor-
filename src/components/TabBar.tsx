import React from 'react';
import { useFileStore } from '../store/useFileStore';
import { X, FileJson, Plus, Monitor } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const TabBar: React.FC = () => {
  const { openTabs, activeFileId, setActiveFile, closeTab, files, language, addFile } = useFileStore();
  const isRTL = language === 'ar';

  if (openTabs.length === 0) {
      return (
          <div className="flex bg-[#050505] border-b border-white/5 h-14 items-center px-6 gap-3">
              <Monitor className="w-4 h-4 text-primary opacity-20" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] opacity-20">Quantum Buffer Empty</span>
          </div>
      );
  }

  return (
    <div className="flex bg-[#050505] border-b border-white/5 h-14 overflow-x-auto no-scrollbar scroll-smooth items-center px-4 gap-1.5" id="nexus-tab-bar">
      <AnimatePresence mode="popLayout">
          {openTabs.map((tabId) => {
            const file = files.find(f => f.id === tabId);
            if (!file) return null;
            
            const isActive = activeFileId === tabId;

            return (
              <motion.div
                layout
                initial={{ opacity: 0, y: 10, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                key={tabId}
                onClick={() => setActiveFile(tabId)}
                className={cn(
                  "flex-none flex items-center h-10 px-4 gap-3 rounded-xl cursor-pointer transition-all group relative border border-transparent",
                  isActive 
                    ? "bg-white/5 border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.4)]" 
                    : "hover:bg-white/[0.02] text-on-surface-variant/60"
                )}
                id={`nexus-tab-${tabId}`}
              >
                <div className={cn(
                    "w-1.5 h-1.5 rounded-full transition-all duration-500",
                    isActive ? "bg-primary shadow-[0_0_8px_rgba(99,102,241,0.6)] scale-110" : "bg-white/20"
                )} />
                <span className={cn(
                  "text-[11px] font-bold truncate max-w-[140px] tracking-tight uppercase tracking-widest",
                  isActive ? "text-on-surface" : ""
                )}>
                  {file.name}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tabId);
                  }}
                  className="p-1 hover:bg-white/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all hover:text-error"
                >
                  <X className="w-3 h-3" />
                </button>
                
                {isActive && (
                  <motion.div 
                    layoutId="nexus-tab-glow"
                    className="absolute -bottom-px left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent"
                  />
                )}
              </motion.div>
            );
          })}
      </AnimatePresence>
      
      <button 
        onClick={() => {
          const name = prompt(isRTL ? 'إسم الوحدة الجديدة:' : 'New Module Name:', 'nexus_v1.json');
          if (name) addFile(name);
        }}
        className="flex-none w-10 h-10 rounded-xl flex items-center justify-center hover:bg-white/5 text-on-surface-variant hover:text-primary transition-all border border-transparent hover:border-white/5 active:scale-95 ml-2"
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
};
