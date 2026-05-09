import React from 'react';
import { 
  Puzzle, 
  Download, 
  Check, 
  Star, 
  ShieldCheck, 
  Zap, 
  Palette, 
  Layout, 
  Bot, 
  Search
} from 'lucide-react';
import { useFileStore } from '../store/useFileStore';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';

export const Marketplace: React.FC = () => {
  const { plugins, togglePlugin, language } = useFileStore();
  const isRTL = language === 'ar';

  const categories = [
    { id: 'all', label: isRTL ? 'الكل' : 'All', icon: <Layout className="w-4 h-4" /> },
    { id: 'themes', label: isRTL ? 'ثيمات' : 'Themes', icon: <Palette className="w-4 h-4" /> },
    { id: 'tools', label: isRTL ? 'أدوات' : 'Tools', icon: <Zap className="w-4 h-4" /> },
    { id: 'ai', label: 'AI', icon: <Bot className="w-4 h-4" /> }
  ];

  return (
    <div className="h-full flex flex-col bg-surface overflow-hidden" id="nexus-marketplace">
      {/* Marketplace Header */}
      <div className="p-6 bg-secondary-container border-b border-surface-variant flex flex-col gap-6">
        <div className="flex items-center justify-between">
            <div className="flex flex-col">
                <h2 className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                    <Puzzle className="text-primary" />
                    {isRTL ? 'المركز التجاري' : 'Nexus Marketplace'}
                </h2>
                <p className="text-[10px] uppercase tracking-[0.3em] text-on-surface-variant font-bold mt-1">
                    Extend your data engineering environment
                </p>
            </div>
            <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input 
                    type="text" 
                    placeholder={isRTL ? 'بحث عن إضافات...' : 'Search extensions...'}
                    className="bg-surface/40 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs outline-none focus:border-primary/50 w-48 transition-all"
                />
            </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {categories.map((cat) => (
                <button 
                    key={cat.id}
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-full text-xs font-bold transition-all border border-transparent hover:border-white/10"
                >
                    {cat.icon}
                    {cat.label}
                </button>
            ))}
        </div>
      </div>

      {/* Recommended Banner */}
      <div className="p-4 lg:p-8 overflow-y-auto flex-1 space-y-8 pb-32">
        <section>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-primary mb-6">{isRTL ? 'إضافات مميزة' : 'Featured Extensions'}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
                {plugins.map((plugin) => (
                    <motion.div 
                        key={plugin.id}
                        whileHover={{ y: -6, scale: 1.02 }}
                        className="bg-white/[0.02] border border-white/5 p-6 rounded-[2.5rem] flex flex-col gap-5 relative overflow-hidden group backdrop-blur-xl"
                    >
                        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                            {plugin.type === 'ai' ? <Bot className="w-16 h-16" /> : <Zap className="w-16 h-16" />}
                        </div>

                        <div className="flex items-center justify-between z-10">
                            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                {plugin.type === 'ai' ? <Bot /> : <Zap />}
                            </div>
                            <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-500 bg-amber-500/10 px-2.5 py-1 rounded-full">
                                <Star className="w-3 h-3" fill="currentColor" />
                                5.0
                            </div>
                        </div>

                        <div className="z-10">
                            <h4 className="font-bold text-on-surface">{plugin.name}</h4>
                            <p className="text-xs text-on-surface-variant line-clamp-2 mt-1 leading-relaxed">{plugin.description}</p>
                        </div>

                        <div className="flex items-center justify-between mt-2 z-10">
                            <div className="flex items-center gap-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-tighter">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                                {plugin.author}
                            </div>
                            <button 
                                onClick={() => togglePlugin(plugin.id)}
                                className={cn(
                                    "px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase transition-all flex items-center gap-2 shadow-lg",
                                    plugin.isEnabled 
                                        ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" 
                                        : "bg-primary text-white shadow-primary/20 hover:brightness-110"
                                )}
                            >
                                {plugin.isEnabled ? <><Check className="w-3 h-3" /> Enabled</> : <><Download className="w-3 h-3" /> Install</>}
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>

        <section>
            <h3 className="text-xs font-bold uppercase tracking-widest text-secondary mb-4">{isRTL ? 'أهم المطورين' : 'Top Contributors'}</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
                {[1,2,3,4,5].map(i => (
                    <div key={i} className="flex-none flex flex-col items-center gap-2">
                        <div className="w-14 h-14 bg-white/5 rounded-full border-2 border-white/5 p-1 ring-2 ring-primary/20">
                            <img 
                                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} 
                                className="w-full h-full rounded-full"
                                alt="Contributor"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <span className="text-[10px] font-bold text-on-surface-variant uppercase">Dev_{i}x</span>
                    </div>
                ))}
            </div>
        </section>
      </div>
    </div>
  );
};
