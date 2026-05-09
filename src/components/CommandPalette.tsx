import React, { useState, useEffect } from 'react';
import { useFileStore } from '../store/useFileStore';
import { Search, Command, FileJson, Zap, Settings, X, Terminal, Sparkles, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

export const CommandPalette: React.FC = () => {
  const { isCommandPaletteOpen, toggleCommandPalette, setEditorMode, files, setActiveFile, language } = useFileStore();
  const [query, setQuery] = useState('');
  const isRTL = language === 'ar';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        toggleCommandPalette();
      }
      if (e.key === 'Escape' && isCommandPaletteOpen) {
        toggleCommandPalette();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCommandPaletteOpen]);

  const actions = [
    { id: 'open_editor', label: isRTL ? 'فتح المحرر' : 'Open Editor', icon: <FileJson />, action: () => setEditorMode('code') },
    { id: 'open_tree', label: isRTL ? 'عرض الشجرة' : 'Open Tree View', icon: <Layout />, action: () => setEditorMode('tree') },
    { id: 'open_terminal', label: isRTL ? 'فتح بيئة التشغيل' : 'Open Terminal', icon: <Terminal />, action: () => setEditorMode('terminal') },
    { id: 'open_ai', label: isRTL ? 'إصلاح ذكي بالـ AI' : 'AI Performance Fix', icon: <Sparkles />, action: () => { /* AI Logic */ } },
    { id: 'open_settings', label: isRTL ? 'الإعدادات' : 'System Settings', icon: <Settings />, action: () => {} },
  ];

  const filteredActions = actions.filter(a => a.label.toLowerCase().includes(query.toLowerCase()));
  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));

  if (!isCommandPaletteOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-md"
          onClick={toggleCommandPalette}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-[calc(100%-32px)] max-w-xl bg-[#09090B]/90 backdrop-blur-3xl border border-white/10 rounded-[2.5rem] shadow-[0_30px_80px_rgba(0,0,0,0.8)] overflow-hidden relative z-10 m-4 sm:m-0"
        >
          <div className="p-4 sm:p-8 space-y-6">
            <div className="relative">
              <Search className="w-5 h-5 absolute left-5 top-1/2 -translate-y-1/2 text-primary" />
              <input 
                autoFocus
                type="text" 
                placeholder={isRTL ? 'إدخال أمر التنفيذ...' : 'Execute command chain...'}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-white/5 border border-white/5 rounded-3xl pl-14 pr-14 py-4 sm:py-5 text-sm sm:text-lg font-bold outline-none focus:border-primary/50 transition-all placeholder:opacity-30"
              />
              <button 
                onClick={toggleCommandPalette}
                className="absolute right-5 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-xl"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6 max-h-[50vh] overflow-y-auto no-scrollbar p-1">
              {filteredActions.length > 0 && (
                <div>
                  <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                    <Zap className="w-3 h-3 text-primary" />
                    Commands
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {filteredActions.map((action) => (
                      <button 
                        key={action.id}
                        onClick={() => { action.action(); toggleCommandPalette(); }}
                        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-primary/10 hover:text-primary transition-all text-left group"
                      >
                        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          {action.icon}
                        </div>
                        <span className="flex-1 font-bold text-sm">{action.label}</span>
                        <div className="px-3 py-1 bg-white/5 rounded-lg text-[9px] font-mono opacity-40 uppercase">Action</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {filteredFiles.length > 0 && (
                <div>
                  <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-[0.3em] mb-4 flex items-center gap-2">
                    <FileJson className="w-3 h-3 text-secondary" />
                    Explorer
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {filteredFiles.map((file) => (
                      <button 
                        key={file.id}
                        onClick={() => { setActiveFile(file.id); toggleCommandPalette(); }}
                        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-secondary/10 hover:text-secondary transition-all text-left group"
                      >
                        <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                          <FileJson className="w-5 h-5" />
                        </div>
                        <div className="flex-1">
                            <div className="font-bold text-sm">{file.name}</div>
                            <div className="text-[10px] opacity-40 uppercase tracking-tighter">Nexus Workspace File</div>
                        </div>
                        <Command className="w-4 h-4 opacity-20" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
            
            <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">
              <div className="flex gap-4">
                <span className="bg-white/5 px-2 py-1 rounded">ESC TO EXIT</span>
                <span className="bg-white/5 px-2 py-1 rounded text-primary">ENTER TO SELECT</span>
              </div>
              <span className="opacity-40">Nexus-IDE Control Core</span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
