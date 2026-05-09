import React, { useMemo } from 'react';
import { useFileStore } from '../store/useFileStore';
import { Network, Share2, ZoomIn, ZoomOut, Maximize2, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

interface Node {
  id: string;
  label: string;
  type: string;
  depth: number;
}

interface Edge {
  source: string;
  target: string;
}

export const Visualizer: React.FC = () => {
  const { activeFileId, files, language } = useFileStore();
  const file = files.find(f => f.id === activeFileId);
  const isRTL = language === 'ar';

  const graphData = useMemo(() => {
    if (!file) return { nodes: [], edges: [] };
    
    const nodes: Node[] = [];
    const edges: Edge[] = [];
    let idCounter = 0;

    try {
      const data = JSON.parse(file.content);
      
      const traverse = (obj: any, parentId: string | null = null, name: string = 'root', depth: number = 0) => {
        const id = `node-${idCounter++}`;
        nodes.push({ id, label: name, type: Array.isArray(obj) ? 'array' : typeof obj, depth });
        
        if (parentId) {
          edges.push({ source: parentId, target: id });
        }

        if (typeof obj === 'object' && obj !== null && depth < 4) {
          Object.entries(obj).forEach(([key, value]) => {
            traverse(value, id, key, depth + 1);
          });
        }
      };

      traverse(data);
    } catch (e) {
      return { nodes: [], edges: [] };
    }

    return { nodes, edges };
  }, [file?.content]);

  if (!file || graphData.nodes.length === 0) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-center p-12 opacity-30 gap-4">
        <Network className="w-20 h-20" />
        <p className="font-bold uppercase tracking-widest text-xs">No valid structure to visualize</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#010102] overflow-hidden relative" id="nexus-visualizer">
      {/* Visualization Canvas */}
      <div className="flex-1 relative p-4 lg:p-8">
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <div className="w-[120vw] h-[120vw] border-[0.5px] border-primary/20 rounded-full animate-spin-slow" />
            <div className="absolute w-[90vw] h-[90vw] border-[0.2px] border-secondary/20 rounded-full animate-reverse-spin-slow" />
        </div>

        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6 overflow-y-auto h-full p-2 no-scrollbar scroll-smooth">
            {graphData.nodes.map((node, idx) => (
                <motion.div
                    key={node.id}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.01 }}
                    className={cn(
                        "bg-white/[0.02] border border-white/5 p-5 rounded-[2rem] flex flex-col gap-4 shadow-2xl backdrop-blur-2xl relative group hover:border-primary/40 transition-all",
                        node.depth === 0 && "border-primary/40 bg-primary/5 ring-1 ring-primary/20"
                    )}
                >
                    <div className="flex items-center justify-between">
                        <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold uppercase",
                            node.type === 'object' ? 'bg-primary/20 text-primary' : 
                            node.type === 'array' ? 'bg-secondary/20 text-secondary' : 'bg-white/10 text-on-surface-variant'
                        )}>
                            {node.type[0]}
                        </div>
                        <div className="text-[9px] font-bold uppercase tracking-widest opacity-40">Lv {node.depth}</div>
                    </div>
                    <div>
                        <div className="font-bold text-sm truncate group-hover:text-primary transition-colors">{node.label}</div>
                        <div className="text-[10px] font-mono opacity-40 mt-0.5">{node.id}</div>
                    </div>
                    {node.depth === 0 && (
                        <div className="absolute -top-2 -right-2 bg-primary text-white text-[8px] font-black px-2 py-1 rounded-full animate-pulse uppercase">
                            Root Node
                        </div>
                    )}
                </motion.div>
            ))}
        </div>
      </div>

      {/* Float Tools */}
      <div className="absolute top-6 right-6 flex flex-col gap-3 z-20">
        <ToolBtn icon={<ZoomIn />} />
        <ToolBtn icon={<ZoomOut />} />
        <ToolBtn icon={<Maximize2 />} />
        <div className="h-px bg-white/10" />
        <ToolBtn icon={<RefreshCw />} />
      </div>

      {/* Visualizer Footer */}
      <div className="p-6 bg-secondary-container/60 backdrop-blur-3xl border-t border-white/5 flex items-center justify-between z-20">
        <div className="flex flex-col">
            <h3 className="font-black text-[10px] uppercase tracking-[0.3em] text-primary">Structure Mapping</h3>
            <span className="text-[9px] text-on-surface-variant font-mono mt-1">ENGINE: NEXUS-GRAPHS-V1</span>
        </div>
        <div className="flex gap-4">
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-[9px] font-bold opacity-60">OBJECTS</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary" />
                <span className="text-[9px] font-bold opacity-60">ARRAYS</span>
            </div>
        </div>
      </div>

      <style>{`
        @keyframes spin-slow {
           from { transform: rotate(0deg); }
           to { transform: rotate(360deg); }
        }
        @keyframes reverse-spin-slow {
           from { transform: rotate(360deg); }
           to { transform: rotate(0deg); }
        }
        .animate-spin-slow { animation: spin-slow 20s linear infinite; }
        .animate-reverse-spin-slow { animation: reverse-spin-slow 25s linear infinite; }
      `}</style>
    </div>
  );
};

const ToolBtn = ({ icon }: any) => (
  <button className="p-3 bg-secondary-container/90 backdrop-blur-xl border border-white/10 rounded-2xl text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all shadow-xl active:scale-90">
    {React.cloneElement(icon, { size: 18 })}
  </button>
);
