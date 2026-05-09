import React from 'react';
import { useFileStore } from '../store/useFileStore';
import { History, Clock, RotateCcw, ChevronRight, FileJson } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export const LocalHistory: React.FC = () => {
  const { activeFileId, files, updateFileContent, language } = useFileStore();
  const file = files.find(f => f.id === activeFileId);
  const isRTL = language === 'ar';

  if (!file) return null;

  const handleRestore = (historyItem: any) => {
    if (confirm(isRTL ? 'هل أنت متأكد من استعادة هذه النسخة؟' : 'Are you sure you want to restore this version?')) {
      updateFileContent(file.id, historyItem.content, `Restored from ${historyItem.label}`);
    }
  };

  return (
    <div className="h-full flex flex-col bg-surface" id="nexus-local-history">
      <div className="p-6 border-b border-surface-variant bg-secondary-container flex flex-col gap-4">
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tighter flex items-center gap-2">
                <History className="text-primary" />
                {isRTL ? 'سجل التعديلات' : 'Git-like Local History'}
            </h2>
            <div className="bg-primary/10 text-primary px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                {file.history.length} snapshots
            </div>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
            Every change is tracked with millisecond precision. Zero-loss engineering environment.
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
        {file.history.slice().reverse().map((item, idx) => (
          <motion.div
            key={item.timestamp}
            initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="bg-secondary-container/30 border border-white/5 rounded-3xl p-5 flex flex-col gap-4 hover:border-primary/30 transition-all group"
          >
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-surface/50 rounded-2xl flex items-center justify-center text-primary border border-white/5 group-hover:scale-110 transition-transform">
                        {item.label === 'Initial' ? <FileJson /> : <Clock />}
                    </div>
                    <div className="flex flex-col">
                        <span className="font-bold text-on-surface text-sm uppercase tracking-tight">{item.label}</span>
                        <span className="text-[10px] text-on-surface-variant font-mono">{formatDistanceToNow(item.timestamp, { addSuffix: true })}</span>
                    </div>
                </div>
                <button 
                  onClick={() => handleRestore(item)}
                  className="p-3 bg-primary text-white rounded-xl shadow-lg shadow-primary/20 opacity-0 group-hover:opacity-100 transition-all active:scale-95 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restore
                </button>
            </div>

            <div className="bg-black/40 rounded-2xl p-4 border border-white/5 font-mono text-[10px] text-on-surface-variant line-clamp-3 overflow-hidden opacity-60">
                {item.content}
            </div>

            <div className="flex items-center gap-4 text-[9px] font-bold uppercase tracking-widest text-primary/40">
                <span>ID: {item.timestamp.toString(36).toUpperCase()}</span>
                <span>SIZE: {(item.content.length / 1024).toFixed(2)} KB</span>
                <ChevronRight className="w-3 h-3 ml-auto opacity-40" />
            </div>
          </motion.div>
        ))}

        {file.history.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center p-12 text-center opacity-20">
             <History className="w-16 h-16 mb-4" />
             <p className="font-bold uppercase tracking-[0.3em] text-xs">No history recorded yet</p>
          </div>
        )}
      </div>
    </div>
  );
};
