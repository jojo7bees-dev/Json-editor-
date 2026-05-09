import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  FileJson, 
  Plus, 
  Trash2, 
  History,
  Star,
  Search,
  Settings,
  Puzzle,
  Zap,
  Activity,
  Layers
} from 'lucide-react';
import { useFileStore } from '../store/useFileStore';
import { cn } from '../lib/utils';
import { format } from 'date-fns';

export const Sidebar: React.FC = () => {
  const { 
    isSidebarOpen, 
    toggleSidebar, 
    files, 
    activeFileId, 
    setActiveFile, 
    addFile, 
    deleteFile,
    language,
    toggleFavorite,
    editorMode,
    setEditorMode
  } = useFileStore();

  const [searchQuery, setSearchQuery] = useState('');
  const isRTL = language === 'ar';

  const activityIcons = [
    { id: 'explorer', icon: <Layers className="w-5 h-5" />, label: isRTL ? 'المستكشف' : 'Explorer', mode: 'code' },
    { id: 'search', icon: <Search className="w-5 h-5" />, label: isRTL ? 'بحث' : 'Search' },
    { id: 'plugins', icon: <Puzzle className="w-5 h-5" />, label: isRTL ? 'الإضافات' : 'Plugins', mode: 'marketplace' },
    { id: 'perf', icon: <Activity className="w-5 h-5" />, label: isRTL ? 'الأداء' : 'Performance', mode: 'stats' },
    { id: 'settings', icon: <Settings className="w-5 h-5" />, label: isRTL ? 'الإعدادات' : 'Settings' },
  ];

  const filteredFiles = files.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));

  return (
    <AnimatePresence>
      {isSidebarOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm md:hidden"
            onClick={toggleSidebar}
          />
          <motion.div
            initial={{ x: isRTL ? '100%' : '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '100%' : '-100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className={cn(
              "fixed top-0 bottom-0 z-[70] flex shadow-[20px_0_80px_rgba(0,0,0,0.5)] transition-all",
              isRTL ? "right-0 flex-row-reverse" : "left-0"
            )}
            id="nexus-side-panel"
          >
            {/* Activity Bar - Compact Navigation */}
            <div className="w-14 lg:w-16 bg-surface-variant/95 backdrop-blur-3xl border-r border-white/5 flex flex-col items-center py-6 gap-5 lg:gap-6 z-10 relative">
                {activityIcons.map((item) => (
                    <button 
                        key={item.id}
                        onClick={() => item.mode && setEditorMode(item.mode as any)}
                        className={cn(
                            "p-2.5 lg:p-3 rounded-xl lg:rounded-2xl transition-all relative group",
                            editorMode === item.mode ? "text-primary bg-primary/10 shadow-[0_0_15px_rgba(99,102,241,0.2)]" : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
                        )}
                        title={item.label}
                    >
                        {React.cloneElement(item.icon as React.ReactElement, { className: "w-5 h-5 lg:w-5 lg:h-5" })}
                        {editorMode === item.mode && (
                            <motion.div 
                                layoutId="activity-indicator" 
                                className={cn(
                                    "absolute w-0.5 lg:w-1 bg-primary rounded-full top-2 bottom-2",
                                    isRTL ? "-left-px" : "-right-px"
                                )} 
                            />
                        )}
                    </button>
                ))}
                
                <div className="mt-auto flex flex-col gap-4 items-center">
                    <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-gradient-to-tr from-primary to-accent active:scale-95 cursor-pointer shadow-lg shadow-primary/20 border border-white/10" />
                </div>
            </div>

            {/* Content Explorer Panel - Dynamic Width */}
            <div className="w-64 lg:w-72 bg-[#020203]/95 backdrop-blur-3xl p-0 flex flex-col border-r border-white/5 relative">
              <div className="p-5 lg:p-6 pb-4 flex items-center justify-between">
                <h2 className="text-[10px] font-black text-on-surface-variant uppercase tracking-[0.4em] flex items-center gap-2">
                  <Zap className="w-3.5 h-3.5 text-primary" />
                  {isRTL ? 'المهندس' : 'ENGINE'}
                </h2>
                <button onClick={toggleSidebar} className="p-2 hover:bg-white/5 rounded-lg">
                    <X className="w-4 h-4 opacity-40 hover:opacity-100" />
                </button>
              </div>

              {/* Search & Actions */}
              <div className="px-4 lg:px-6 space-y-4">
                <div className="relative">
                    <Search className="w-3 h-3 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40" />
                    <input 
                        type="text"
                        placeholder={isRTL ? 'بحث...' : 'Search...'}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white/5 border border-white/5 rounded-xl pl-8 pr-4 py-2 text-[11px] outline-none focus:border-primary/50 transition-all font-medium placeholder:opacity-20"
                    />
                </div>
                
                <button 
                    onClick={() => {
                        const name = prompt(isRTL ? 'اسم الملف الجديد:' : 'New entity name:', 'schema_v1.json');
                        if (name) addFile(name);
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-primary/10 text-primary border border-primary/20 py-2.5 rounded-xl font-black text-[9px] uppercase tracking-widest hover:bg-primary hover:text-white transition-all group"
                >
                    <Plus className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" />
                    {isRTL ? 'كيان جديد' : 'Deploy Entity'}
                </button>
              </div>

              {/* File List */}
              <div className="flex-1 overflow-y-auto px-4 py-6 space-y-1 custom-scrollbar">
                {filteredFiles.map((file) => (
                    <motion.div 
                      key={file.id}
                      layout
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        "group flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all relative overflow-hidden",
                        activeFileId === file.id 
                          ? "bg-primary text-white shadow-xl shadow-primary/20" 
                          : "hover:bg-white/5 text-on-surface-variant hover:text-on-surface"
                      )}
                      onClick={() => setActiveFile(file.id)}
                    >
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center transition-colors shadow-inner",
                        activeFileId === file.id ? "bg-white/20" : "bg-white/5 group-hover:bg-primary/20"
                      )}>
                        <FileJson className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0 pr-2">
                        <div className="font-bold truncate text-sm tracking-tight">{file.name}</div>
                        <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-[9px] font-mono opacity-50">{format(file.lastModified, 'HH:mm')}</span>
                            {file.isFavorite && <Star className="w-2.5 h-2.5 text-amber-400 fill-current" />}
                        </div>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                            onClick={(e) => { e.stopPropagation(); toggleFavorite(file.id); }}
                            className="p-1.5 hover:bg-white/10 rounded-lg"
                        >
                            <Star className={cn("w-3.5 h-3.5", file.isFavorite && "fill-current text-amber-400")} />
                        </button>
                        <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                if (confirm(isRTL ? 'هل أنت متأكد من التدمير؟' : 'Execute permanent deletion?')) deleteFile(file.id);
                            }}
                            className="p-1.5 hover:bg-error/20 text-error rounded-lg"
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                ))}
              </div>

              {/* Workspace Footer */}
              <div className="p-6 bg-white/[0.02] border-t border-white/5">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <History className="w-4 h-4 text-on-surface-variant opacity-40" />
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">{isRTL ? 'الملفات المفتوحة' : 'Open Buffer'}</span>
                    </div>
                    <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold">{files.filter(f => f.isOpen).length}</span>
                </div>
                <div className="flex items-center justify-between opacity-30 group hover:opacity-100 transition-opacity cursor-help">
                  <div className="flex flex-col">
                    <span className="text-[9px] font-bold uppercase tracking-widest leading-none mb-1">Nexus Node</span>
                    <span className="text-[9px] font-mono leading-none">0.3.0 stable</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
