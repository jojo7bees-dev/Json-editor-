import React, { useMemo } from 'react';
import { Menu, Search, Download, Terminal as TerminalIcon, Sparkles, Command, Shield, Cpu, Activity, LayoutGrid, Zap } from 'lucide-react';
import { useFileStore } from './store/useFileStore';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { TreeView } from './components/TreeView';
import { TabBar } from './components/TabBar';
import { RestClient } from './components/RestClient';
import { JsonStats } from './components/JsonStats';
import { Terminal } from './components/Terminal';
import { Marketplace } from './components/Marketplace';
import { CommandPalette } from './components/CommandPalette';
import { LocalHistory } from './components/LocalHistory';
import { Visualizer } from './components/Visualizer';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const { 
    files, 
    activeFileId, 
    updateFileContent, 
    toggleSidebar, 
    editorMode,
    language,
    workspaceName,
    toggleCommandPalette
  } = useFileStore();

  const activeFile = useMemo(() => 
    files.find(f => f.id === activeFileId), 
    [files, activeFileId]
  );

  const parsedData = useMemo(() => {
    if (!activeFile) return null;
    try {
      return JSON.parse(activeFile.content);
    } catch (e) {
      return null;
    }
  }, [activeFile?.content]);

  const isRTL = language === 'ar';

  const renderContent = () => {
    if (!activeFile && !['terminal', 'marketplace'].includes(editorMode)) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center gap-12 bg-[#050507] relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.05),transparent_70%)]" />
              
              <div className="relative group">
                <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 border-2 border-primary/20 border-dashed rounded-full scale-150 opacity-20" 
                />
                <div className="p-16 bg-white/[0.02] backdrop-blur-3xl rounded-[4rem] border border-white/5 shadow-2xl relative z-10 transform group-hover:scale-105 transition-transform duration-700">
                    <Zap className="w-24 h-24 text-primary filter drop-shadow-[0_0_30px_rgba(99,102,241,0.6)]" />
                </div>
              </div>

              <div className="space-y-6 max-w-xl relative z-10">
                <h2 className="text-6xl font-black tracking-tighter bg-gradient-to-br from-white via-white to-white/30 bg-clip-text text-transparent italic">
                    NEXUS <span className="text-primary tracking-normal not-italic">ULTRA</span>
                </h2>
                <div className="flex flex-col gap-2">
                    <p className="text-xs font-black uppercase tracking-[0.6em] text-primary/60">
                        {isRTL ? 'بيئة هندسة البيانات المتكاملة' : 'Advanced Data Orchestration System'}
                    </p>
                    <div className="h-1 w-24 bg-primary mx-auto rounded-full opacity-20" />
                </div>

                <div className="grid grid-cols-3 gap-3 pt-8">
                    <DashboardCard icon={<Cpu className="w-4 h-4" />} label="V3 Core" value="Active" color="text-emerald-400" />
                    <DashboardCard icon={<Shield className="w-4 h-4" />} label="Security" value="Encrypted" color="text-primary" />
                    <DashboardCard icon={<Activity className="w-4 h-4" />} label="Latency" value="1.2ms" color="text-amber-400" />
                </div>

                <button 
                    onClick={toggleCommandPalette}
                    className="w-full mt-10 p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-between group hover:bg-primary/20 hover:border-primary/40 transition-all font-black text-[11px] uppercase tracking-widest shadow-2xl"
                >
                    <div className="flex items-center gap-4">
                        <Command className="w-5 h-5 text-primary" />
                        <span>{isRTL ? 'بدء التشغيل السريع' : 'Initialize Command Master'}</span>
                    </div>
                    <div className="bg-white/10 px-4 py-1.5 rounded-xl border border-white/5 opacity-50 group-hover:opacity-100 transition-opacity">
                        CTRL + K
                    </div>
                </button>
              </div>
            </div>
        );
    }

    switch (editorMode) {
      case 'code':
        return <Editor value={activeFile?.content || ''} onChange={(val) => updateFileContent(activeFile!.id, val)} />;
      case 'tree':
        return <TreeView data={parsedData} />;
      case 'api':
        return <RestClient />;
      case 'stats':
        return <JsonStats data={parsedData} />;
      case 'terminal':
        return <Terminal />;
      case 'marketplace':
        return <Marketplace />;
      case 'visualizer':
        return <Visualizer />;
      case 'history':
        return <LocalHistory />;
      default:
        return <Editor value={activeFile?.content || ''} onChange={(val) => updateFileContent(activeFile!.id, val)} />;
    }
  };

  return (
    <div 
      className={cn(
        "flex flex-col h-screen bg-[#030304] text-on-surface selection:bg-primary/40 antialiased overflow-hidden font-sans",
        isRTL ? "rtl" : "ltr"
      )}
      dir={isRTL ? 'rtl' : 'ltr'}
    >
      {/* Cinematic Background FX */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-[10%] -left-[10%] w-[40vw] h-[40vw] bg-primary/20 blur-[200px] opacity-40 animate-pulse" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[50vw] h-[50vw] bg-secondary/10 blur-[200px] opacity-30" />
      </div>

      <Sidebar />
      <CommandPalette />
      
      {/* Top Global Header - Minimalist Pro */}
      <header className="h-16 lg:h-20 flex items-center justify-between px-4 lg:px-8 bg-[#050506]/60 backdrop-blur-3xl border-b border-white/5 flex-none relative z-[50] shadow-2xl">
        <div className="flex items-center gap-3 lg:gap-8">
          <button 
            onClick={toggleSidebar}
            className="p-3 lg:p-4 bg-white/5 rounded-xl lg:rounded-2xl hover:bg-primary/20 hover:text-primary transition-all active:scale-90 border border-white/5 group shadow-inner"
            id="nexus-sidebar-trigger"
          >
            <Menu className="w-5 h-5 lg:w-7 lg:h-7 group-hover:rotate-90 transition-transform" />
          </button>
          
          <div className="flex flex-col">
            <div className="flex items-center gap-2 lg:gap-3">
                <h1 className="font-black text-lg lg:text-2xl tracking-tighter bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent truncate max-w-[120px] lg:max-w-none">
                    {activeFile?.name || 'Nexus Pro'}
                </h1>
                <div className={cn(
                    "w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full shadow-[0_0_15px_rgba(0,0,0,0.5)]",
                    parsedData === null && activeFile ? "bg-error animate-pulse shadow-error/40" : "bg-emerald-500 shadow-emerald-500/40"
                )} />
            </div>
            <div className="flex items-center gap-2">
                <span className="text-[8px] lg:text-[9px] font-black uppercase tracking-[0.3em] lg:tracking-[0.4em] opacity-30 truncate max-w-[80px] lg:max-w-none">
                    {workspaceName}
                </span>
                <span className="text-[8px] lg:text-[9px] opacity-20">•</span>
                <span className="text-[8px] lg:text-[9px] font-mono text-primary font-bold uppercase tracking-widest">{editorMode}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:gap-6">
          <div className="hidden lg:flex items-center gap-8 mr-8">
             <HeaderStat icon={<Activity className="w-3.5 h-3.5" />} label="RAM" value="23% used" />
             <HeaderStat icon={<LayoutGrid className="w-3.5 h-3.5" />} label="STREAMS" value="0 ACTIVE" />
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
              <button 
                onClick={toggleCommandPalette}
                className="p-2.5 lg:p-3 bg-white/5 rounded-xl lg:rounded-2xl hover:bg-white/10 transition-all border border-white/5 text-on-surface-variant hover:text-white"
              >
                  <Search className="w-4 h-4 lg:w-5 lg:h-5" />
              </button>
              <button className="bg-primary hover:bg-primary/90 text-white px-4 lg:px-8 py-2.5 lg:py-3.5 rounded-xl lg:rounded-2xl text-[9px] lg:text-[11px] font-black uppercase tracking-[0.1em] lg:tracking-[0.2em] transition-all shadow-[0_10px_30px_rgba(99,102,241,0.3)] lg:shadow-[0_15px_40px_rgba(99,102,241,0.4)] flex items-center gap-2 lg:gap-3 border border-white/20 hover:scale-105 active:scale-95 group overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                <Download className="w-3.5 h-3.5 lg:w-4 lg:h-4" />
                <span className="hidden sm:inline">{isRTL ? 'نشر المحرك' : 'Deploy Module'}</span>
                <span className="sm:hidden">{isRTL ? 'نشر' : 'Deploy'}</span>
              </button>
          </div>
        </div>
      </header>
      
      <TabBar />

      <main className="flex-1 min-h-0 relative overflow-hidden flex flex-col bg-transparent z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeFile?.id}-${editorMode}`}
            initial={{ opacity: 0, x: 20, scale: 0.98, filter: 'blur(20px)' }}
            animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, x: -20, scale: 0.98, filter: 'blur(20px)' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="h-full w-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Modern Status Footer */}
      <footer className="h-6 lg:h-8 bg-surface-variant/40 backdrop-blur-3xl text-on-surface-variant flex items-center justify-between px-4 lg:px-8 text-[7px] lg:text-[9px] font-black uppercase tracking-[0.2em] lg:tracking-[0.3em] border-t border-white/5 z-40">
         <div className="flex gap-4 lg:gap-8 items-center">
            <div className="flex gap-1 lg:gap-2 items-center"><span className="opacity-40">ENV:</span> <span className="text-primary truncate max-w-[40px] lg:max-w-none">PROD</span></div>
            <div className="hidden sm:flex gap-2 items-center"><span className="opacity-40">CLOCK:</span> {new Date().toLocaleTimeString()}</div>
         </div>
         <div className="flex gap-4 lg:gap-8 items-center">
            <div className="flex gap-1 lg:gap-2 items-center"><span className="opacity-40">ACCESS:</span> <span className="text-secondary truncate max-w-[60px] lg:max-w-none">ROOT@NEXUS</span></div>
            <div className="flex gap-1.5 lg:gap-2 items-center text-emerald-400">
                <span className="w-1 h-1 lg:w-1.5 lg:h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                <span className="hidden xs:inline">UPLINK SECURE</span>
                <span className="xs:hidden">SECURE</span>
            </div>
         </div>
      </footer>

      <style>{`
        .rtl { direction: rtl; }
        .ltr { direction: ltr; }
        ::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .floating { animation: float 6s infinite ease-in-out; }
      `}</style>
    </div>
  );
}

const DashboardCard = ({ icon, label, value, color }: any) => (
    <div className="bg-white/5 p-4 rounded-3xl border border-white/5 text-left backdrop-blur-xl group hover:border-primary/30 transition-all">
        <div className="text-[9px] text-on-surface-variant font-black uppercase tracking-widest mb-2 flex items-center gap-2">
            {React.cloneElement(icon, { size: 12 })}
            {label}
        </div>
        <div className={cn("text-sm font-black", color)}>{value}</div>
    </div>
);

const HeaderStat = ({ icon, label, value }: any) => (
    <div className="flex flex-col gap-1 items-end opacity-40 hover:opacity-100 transition-opacity">
        <div className="flex items-center gap-2 text-[8px] font-black uppercase tracking-widest text-primary">
            {icon}
            {label}
        </div>
        <span className="text-[10px] font-mono font-bold leading-none">{value}</span>
    </div>
);
