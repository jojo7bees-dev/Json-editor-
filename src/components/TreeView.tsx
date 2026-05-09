import React, { useState } from 'react';
import { ChevronRight, ChevronDown, Braces, Hash, Type, ToggleLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface TreeItemProps {
  label: string;
  value: any;
  depth: number;
}

const TreeItem: React.FC<TreeItemProps> = ({ label, value, depth }) => {
  const [isOpen, setIsOpen] = useState(depth < 2);
  const isObject = typeof value === 'object' && value !== null;
  const isArray = Array.isArray(value);

  const getTypeIcon = () => {
    if (isArray) return <Braces className="w-3.5 h-3.5 text-primary" />;
    if (isObject) return <Braces className="w-3.5 h-3.5 text-secondary" />;
    if (typeof value === 'number') return <Hash className="w-3.5 h-3.5 text-amber-400" />;
    if (typeof value === 'boolean') return <ToggleLeft className="w-3.5 h-3.5 text-emerald-400" />;
    return <Type className="w-3.5 h-3.5 text-cyan-400" />;
  };

  return (
    <div className="flex flex-col">
      <div 
        className={cn(
          "flex items-center gap-2.5 py-2 px-3 hover:bg-white/5 rounded-xl cursor-pointer android-transition group",
          depth > 0 && "ml-4"
        )}
        onClick={() => isObject && setIsOpen(!isOpen)}
        id={`tree-item-${label}`}
      >
        {isObject ? (
          isOpen ? <ChevronDown className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-primary transition-colors" /> : <ChevronRight className="w-3.5 h-3.5 text-on-surface-variant group-hover:text-primary transition-colors" />
        ) : (
          <div className="w-3.5" />
        )}
        
        <div className="opacity-70 group-hover:opacity-100 transition-opacity">
          {getTypeIcon()}
        </div>
        
        <span className="text-on-surface font-bold text-xs tracking-tight">{label}</span>
        
        {!isObject && (
          <span className={cn(
            "text-xs truncate font-mono opacity-80",
            typeof value === 'string' ? "text-yellow-200" : "text-emerald-400"
          )}>
            {JSON.stringify(value)}
          </span>
        )}
        
        {isObject && !isOpen && (
          <span className="text-[10px] text-primary/40 font-mono font-bold ml-auto bg-primary/5 px-2 py-0.5 rounded-full">
            {isArray ? `ITEMS: ${value.length}` : `KEYS: ${Object.keys(value).length}`}
          </span>
        )}
      </div>

      <AnimatePresence>
        {isOpen && isObject && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-l border-white/5 ml-4 pl-1"
          >
            {Object.entries(value).map(([childKey, childValue]) => (
              <TreeItem 
                key={childKey} 
                label={childKey} 
                value={childValue} 
                depth={depth + 1} 
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const TreeView: React.FC<{ data: any }> = ({ data }) => {
  if (typeof data !== 'object' || data === null) {
    return (
        <div className="h-full flex flex-col items-center justify-center p-12 text-center opacity-30 gap-6">
            <Braces className="w-20 h-20 text-primary" />
            <p className="font-black uppercase tracking-[0.4em] text-[10px]">Invalid Logic Structure</p>
        </div>
    );
  }

  return (
    <div className="p-4 lg:p-12 overflow-y-auto h-full bg-[#030304] no-scrollbar scroll-smooth" id="nexus-logic-tree">
      <div className="mb-8 lg:mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-col">
              <span className="text-[10px] font-black text-primary uppercase tracking-[0.5em] mb-2 lg:mb-1">Logic Mapper</span>
              <h3 className="text-2xl lg:text-3xl font-black nexus-text-gradient italic">QUANTUM TREE</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-2xl text-[9px] font-black uppercase tracking-widest opacity-60">
                Nodes: {Object.keys(data).length}
            </div>
            <div className="hidden xs:block px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-[9px] font-black uppercase tracking-widest text-emerald-400">
                Live Sink
            </div>
          </div>
      </div>
      <div className="space-y-1.5 max-w-5xl">
        {Object.entries(data).map(([key, value]) => (
            <TreeItem key={key} label={key} value={value} depth={0} />
        ))}
      </div>
    </div>
  );
};
