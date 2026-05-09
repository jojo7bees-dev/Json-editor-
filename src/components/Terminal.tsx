import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Play, Trash2, Cpu, Activity } from 'lucide-react';
import { useFileStore } from '../store/useFileStore';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export const Terminal: React.FC = () => {
  const { logs, addLog, clearLogs, language } = useFileStore();
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const isRTL = language === 'ar';

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    addLog(`> ${input}`, 'info', 'USER');

    const cmd = input.toLowerCase().trim();
    if (cmd === 'help') {
      addLog('Available commands: help, clear, ping, system, analyze, repair', 'info', 'HELP');
    } else if (cmd === 'clear') {
      clearLogs();
    } else if (cmd === 'ping') {
      addLog('PONG - Nexus Core is responsive (8ms latency)', 'success', 'NET');
    } else if (cmd === 'system') {
      addLog('CPU: 8-core ARM | RAM: 12GB Alloc | Engine: Nexus-PRO-v3', 'info', 'SYS');
    } else {
      addLog(`Command not recognized: ${cmd}`, 'error', 'CORE');
    }

    setInput('');
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] font-mono text-[11px] leading-relaxed select-text" id="nexus-terminal">
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-white/5 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-error/60" />
            <div className="w-2 h-2 rounded-full bg-amber-400/60" />
            <div className="w-2 h-2 rounded-full bg-emerald-400/60" />
          </div>
          <span className="font-black text-[9px] text-on-surface-variant uppercase tracking-[0.3em] hidden xs:inline">{isRTL ? 'بيئة التشغيل' : 'Nexus Runtime'}</span>
        </div>
        <div className="flex items-center gap-4 text-on-surface-variant opacity-60 text-[9px] font-bold">
            <div className="flex items-center gap-1"><Cpu className="w-2.5 h-2.5 text-primary" /> 14%</div>
            <div className="flex items-center gap-1"><Activity className="w-2.5 h-2.5 text-secondary" /> 230MB</div>
            <button onClick={clearLogs} className="hover:text-error transition-colors p-1"><Trash2 className="w-3 h-3" /></button>
        </div>
      </div>

      {/* Terminal Logs */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-1.5 custom-scrollbar"
      >
        <AnimatePresence>
          {logs.map((log) => (
            <motion.div 
              key={log.id}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-3 border-b border-white/[0.02] pb-1"
            >
              <span className="text-on-surface-variant/40 whitespace-nowrap">[{new Date(log.timestamp).toLocaleTimeString()}]</span>
              <span className={cn(
                "font-bold uppercase min-w-[60px]",
                log.level === 'error' ? 'text-error' : 
                log.level === 'warn' ? 'text-amber-400' : 
                log.level === 'success' ? 'text-emerald-400' : 'text-primary'
              )}>
                {log.source}:
              </span>
              <span className={cn(
                "break-all",
                log.level === 'error' ? 'text-error/80' : 
                log.level === 'warn' ? 'text-amber-400/80' : 
                log.level === 'success' ? 'text-emerald-400/80' : 'text-on-surface/90'
              )}>
                {log.message}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Terminal Input */}
      <form onSubmit={handleCommand} className="p-3 bg-white/5 border-t border-white/5 flex items-center gap-3">
        <span className="text-primary font-bold">nexus@root:~ $</span>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="flex-1 bg-transparent outline-none text-on-surface"
          placeholder="Type 'help' for commands..."
          autoFocus
        />
        <button type="submit" className="text-emerald-400 hover:text-emerald-300 transition-colors">
            <Play className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
